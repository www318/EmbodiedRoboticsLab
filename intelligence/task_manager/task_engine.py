"""Task definitions and sequential task execution engine (ERL-13)."""

from __future__ import annotations

import threading
import time
import uuid
from dataclasses import dataclass, field
from typing import Any

from intelligence.recovery.recovery import RecoveryManager
from intelligence.skills.base import SkillContext
from intelligence.skills.registry import SkillRegistry
from robotics.core.errors import SkillError
from robotics.core.types import SkillResult, TaskRequest, TaskResult


@dataclass
class TaskStep:
    skill: str
    params: dict[str, Any] = field(default_factory=dict)


@dataclass
class TaskDefinition:
    task_type: str
    steps: list[TaskStep]
    required_parameters: tuple[str, ...] = ()
    description: str = ""
    recoverable: bool = False
    precheck: TaskStep | None = None


PICK_AND_PLACE_STEPS: list[TaskStep] = [
    TaskStep("detect_object", {"object_id": "{object}"}),
    TaskStep("open_gripper", {"opening": 0.04}),
    TaskStep("approach", {"object_id": "{object}"}),
    TaskStep("grasp", {"object_id": "{object}"}),
    TaskStep("verify", {"check": "grasp", "object_id": "{object}"}),
    TaskStep("lift", {}),
    TaskStep("verify", {"check": "grasp", "object_id": "{object}"}),
    TaskStep("transport", {"destination": "{destination}"}),
    TaskStep("place", {"destination": "{destination}"}),
    TaskStep("verify", {"check": "placement", "object_id": "{object}", "destination": "{destination}"}),
]

PickOnlySteps: list[TaskStep] = PICK_AND_PLACE_STEPS[:7]


def default_task_definitions() -> dict[str, TaskDefinition]:
    return {
        "pick_and_place": TaskDefinition(
            task_type="pick_and_place",
            steps=[TaskStep(s.skill, dict(s.params)) for s in PICK_AND_PLACE_STEPS],
            required_parameters=("object", "destination"),
            description="Detect an object, grasp it physically, transport it and place it in a bin.",
            recoverable=True,
            precheck=TaskStep("check_goal", {"object_id": "{object}", "destination": "{destination}"}),
        ),
        "pick": TaskDefinition(
            task_type="pick",
            steps=[TaskStep(s.skill, dict(s.params)) for s in PickOnlySteps],
            required_parameters=("object",),
            description="Detect and physically grasp an object and lift it.",
            recoverable=True,
            precheck=TaskStep("check_goal", {"object_id": "{object}"}),
        ),
        "home": TaskDefinition("home", [TaskStep("home")], description="Return the robot to its home posture."),
        "detect": TaskDefinition(
            "detect",
            [TaskStep("detect_object", {"object_id": "{object}"})],
            required_parameters=("object",),
            description="Observe the scene and report the 3D position of an object.",
        ),
        "move_pose": TaskDefinition(
            "move_pose",
            [TaskStep("move_pose", {"x": "{x}", "y": "{y}", "z": "{z}"})],
            required_parameters=("x", "y", "z"),
            description="Move the end-effector to an absolute Cartesian pose (top-down).",
        ),
        "move_joint": TaskDefinition(
            "move_joint",
            [TaskStep("move_joint", {"q": "{q}"})],
            required_parameters=("q",),
            description="Move to an absolute joint configuration (radians).",
        ),
        "stop": TaskDefinition("stop", [TaskStep("stop")], description="Engage the emergency stop."),
    }


@dataclass
class TaskEngineConfig:
    default_timeout: float = 120.0
    max_recoveries: int = 2


class TaskEngine:
    def __init__(
        self,
        registry: SkillRegistry,
        context: SkillContext,
        *,
        definitions: dict[str, TaskDefinition] | None = None,
        recovery: RecoveryManager | None = None,
        config: TaskEngineConfig | None = None,
    ) -> None:
        self.registry = registry
        self.context = context
        self.definitions = definitions or default_task_definitions()
        self.config = config or TaskEngineConfig()
        self.recovery = recovery or RecoveryManager(max_recoveries=self.config.max_recoveries)

    # ------------------------------------------------------------------ helpers
    def task_types(self) -> list[str]:
        return sorted(self.definitions)

    @staticmethod
    def _substitute(value: Any, parameters: dict[str, Any]) -> Any:
        if isinstance(value, str):
            stripped = value
            if stripped.startswith("{") and stripped.endswith("}") and stripped.count("{") == 1:
                key = stripped[1:-1]
                if key in parameters:
                    return parameters[key]
            return value
        if isinstance(value, dict):
            return {k: TaskEngine._substitute(v, parameters) for k, v in value.items()}
        if isinstance(value, list):
            return [TaskEngine._substitute(v, parameters) for v in value]
        return value

    def _emit(self, name: str, **data: Any) -> None:
        self.context.executor.emit("task", name, **data)

    def _result(self, request_id: str, status: str, failure_reason: str | None, message: str,
                steps: list[dict], metrics: dict, started_at: float, wall_start: float) -> TaskResult:
        success = status == "succeeded"
        now_sim = float(self.context.executor.sim_time())
        result = TaskResult(
            request_id=request_id,
            status=status,  # type: ignore[arg-type]
            success=success,
            message=message,
            failure_reason=None if success else failure_reason,
            steps=steps,
            metrics={
                **metrics,
                "wall_duration": time.perf_counter() - wall_start,
            },
            started_at=started_at,
            finished_at=now_sim,
        )
        self._emit("finished", request_id=request_id, status=status, success=success,
                   failure_reason=result.failure_reason, message=message,
                   sim_duration=result.duration, recoveries=metrics.get("recoveries", 0),
                   steps_executed=metrics.get("steps_executed", len(steps)))
        return result

    def _run_step(self, skill_name: str, params: dict[str, Any], steps_log: list[dict], *,
                  recovery: bool = False) -> SkillResult:
        skill = self.registry.get(skill_name)
        t_sim = float(self.context.executor.sim_time())
        t_wall = time.perf_counter()
        self._emit("step_started", skill=skill_name, params=params, recovery=recovery)
        try:
            result = skill.run(self.context, params)
        except SkillError as exc:
            result = SkillResult(skill_name, False, exc.message, exc.code)
        except Exception as exc:  # defensive: a broken skill must not kill the engine
            result = SkillResult(skill_name, False, f"unexpected error: {exc}", "internal_error")
        wall = time.perf_counter() - t_wall
        steps_log.append(
            {
                "index": len(steps_log),
                "skill": skill_name,
                "params": params,
                "recovery": recovery,
                "success": result.success,
                "message": result.message,
                "failure_reason": result.failure_reason,
                "sim_duration": float(self.context.executor.sim_time()) - t_sim,
                "wall_duration": wall,
                "outputs": result.outputs,
            }
        )
        self._emit("step_finished", skill=skill_name, success=result.success,
                   failure_reason=result.failure_reason, message=result.message,
                   sim_duration=float(self.context.executor.sim_time()) - t_sim)
        return result

    # ------------------------------------------------------------------ execution
    def execute(
        self,
        request: TaskRequest,
        *,
        cancel_event: threading.Event | None = None,
        timeout: float | None = None,
    ) -> TaskResult:
        executor = self.context.executor
        request_id = request.request_id or f"task-{uuid.uuid4().hex[:8]}"
        started_at = float(executor.sim_time())
        wall_start = time.perf_counter()
        event = cancel_event if cancel_event is not None else executor.cancel_event
        self.context.cancel_event = event
        steps_log: list[dict] = []
        self._emit("started", request_id=request_id, task_type=request.task_type,
                   parameters={k: v for k, v in request.parameters.items()})

        definition = self.definitions.get(request.task_type)
        if definition is None:
            msg = f"unknown task type '{request.task_type}'; available: {self.task_types()}"
            self._emit("rejected", request_id=request_id, reason=msg)
            return self._result(request_id, "failed", "unknown_task", msg, steps_log, {}, started_at, wall_start)

        missing = [p for p in definition.required_parameters if p not in request.parameters]
        if missing:
            msg = f"task '{request.task_type}' is missing required parameters: {missing}"
            self._emit("rejected", request_id=request_id, reason=msg)
            return self._result(request_id, "failed", "invalid_parameters", msg, steps_log, {}, started_at, wall_start)

        # Validate the whole plan up-front: unknown skills/params are rejected before any motion
        plan: list[tuple[str, dict[str, Any]]] = []
        try:
            for step in definition.steps:
                params = self._substitute(step.params, request.parameters)
                plan.append((step.skill, self.registry.validate_params(step.skill, params)))
        except SkillError as exc:
            self._emit("rejected", request_id=request_id, reason=exc.message)
            return self._result(request_id, "failed", "invalid_parameters", exc.message, steps_log, {}, started_at, wall_start)

        timeout_s = self.config.default_timeout if timeout is None else float(timeout)
        deadline = started_at + timeout_s
        recoveries = 0
        step_index = 0
        status = "failed"
        failure_reason: str | None = None
        message = ""
        target_object = request.parameters.get("object")
        approach_index = next((i for i, (skill, _p) in enumerate(plan) if skill == "approach"), None)

        # ---------------------------------------------------------------- pre-condition check (ERL-21)
        already_satisfied = False
        if definition.precheck is not None:
            try:
                pre_params = self.registry.validate_params(
                    definition.precheck.skill,
                    self._substitute(definition.precheck.params, request.parameters),
                )
            except SkillError as exc:
                self._emit("precheck", request_id=request_id, success=False, reason=exc.message)
            else:
                pre_result = self._run_step(definition.precheck.skill, pre_params, steps_log)
                outputs = pre_result.outputs or {}
                already_satisfied = bool(outputs.get("already_satisfied", False))
                skip_skills = [s for s in outputs.get("skip_skills", []) if isinstance(s, str)]
                self._emit(
                    "precheck",
                    request_id=request_id,
                    success=pre_result.success,
                    already_satisfied=already_satisfied,
                    skip_skills=skip_skills,
                    object_already_held=bool(outputs.get("object_already_held", False)),
                    observation_mode=outputs.get("observation_mode"),
                )
                if already_satisfied:
                    metrics = {
                        "sim_duration": float(executor.sim_time()) - started_at,
                        "recoveries": 0,
                        "steps_executed": len(steps_log),
                        "already_satisfied": True,
                        "skipped_steps": [],
                    }
                    return self._result(
                        request_id, "succeeded", None,
                        f"task '{request.task_type}' skipped: goal already satisfied",
                        steps_log, metrics, started_at, wall_start,
                    )
                if skip_skills:
                    before = len(plan)
                    plan = [(skill, p) for skill, p in plan if skill not in skip_skills]
                    approach_index = next((i for i, (skill, _p) in enumerate(plan) if skill == "approach"), None)
                    self._emit("plan_filtered", skipped=skip_skills, removed=before - len(plan))

        while step_index < len(plan):
            # An emergency stop is a safety event and always takes precedence over a plain
            # cancellation request (the server cancels the task when the E-STOP is latched).
            if executor.supervisor.estopped:
                status, failure_reason = "failed", "safety_stop"
                message = f"safety stop latched: {executor.supervisor.stop_reason}"
                break
            if event.is_set():
                status, failure_reason, message = "cancelled", "cancelled", "task cancelled by request"
                break
            if float(executor.sim_time()) > deadline:
                status, failure_reason, message = "failed", "timeout", f"task exceeded timeout ({timeout_s:.1f} s)"
                break
            skill_name, params = plan[step_index]
            result = self._run_step(skill_name, params, steps_log)

            if result.success:
                step_index += 1
                continue

            if result.failure_reason == "cancelled":
                status, failure_reason, message = "cancelled", "cancelled", result.message
                break
            if result.failure_reason == "safety_stop":
                status, failure_reason, message = "failed", "safety_stop", result.message
                break

            if definition.recoverable and approach_index is not None and target_object is not None:
                decision = self.recovery.decide(skill_name, result.failure_reason, recoveries, str(target_object))
                if decision.action == "recover":
                    recoveries += 1
                    self._emit("recovery", attempt=recoveries, failed_skill=skill_name,
                               failure_reason=result.failure_reason, steps=[s for s, _ in decision.steps])
                    recovery_ok = True
                    for rec_skill, rec_params in decision.steps:
                        try:
                            rec_params = self.registry.validate_params(rec_skill, rec_params)
                        except SkillError as exc:
                            recovery_ok = False
                            message = f"recovery parameter error: {exc.message}"
                            break
                        rec_result = self._run_step(rec_skill, rec_params, steps_log, recovery=True)
                        if not rec_result.success:
                            recovery_ok = False
                            message = f"recovery step '{rec_skill}' failed: {rec_result.message}"
                            break
                    if recovery_ok:
                        # Restart the pipeline from approach (grasp/verify/lift/transport/place re-run).
                        step_index = max(approach_index, 0)
                        continue
                    if message:
                        status, failure_reason = "failed", "recovery_failed"
                        break

            status, failure_reason, message = "failed", result.failure_reason or "failed", result.message
            break
        else:
            status = "succeeded"
            message = f"task '{request.task_type}' completed"

        if status == "failed" and failure_reason is None:
            failure_reason = "failed"
        metrics = {
            "sim_duration": float(executor.sim_time()) - started_at,
            "recoveries": recoveries,
            "steps_executed": len(steps_log),
            "already_satisfied": bool(already_satisfied),
        }
        return self._result(request_id, status, failure_reason, message, steps_log, metrics, started_at, wall_start)


__all__ = [
    "TaskDefinition",
    "TaskEngine",
    "TaskEngineConfig",
    "TaskStep",
    "default_task_definitions",
]
