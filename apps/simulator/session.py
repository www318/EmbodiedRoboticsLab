"""Simulation session: wires simulation, HAL, runtime, perception, skills, task engine and agent."""

from __future__ import annotations

import threading
import uuid
from dataclasses import dataclass, field
from typing import Any

import numpy as np

from intelligence.agent.agent import TaskAgent
from intelligence.agent.parser import RuleBasedTaskParser
from intelligence.recovery.recovery import RecoveryManager
from intelligence.skills.base import SkillContext
from intelligence.skills.builtins import build_default_registry
from intelligence.task_manager.task_engine import TaskEngine, TaskEngineConfig, default_task_definitions
from intelligence.world_model.world_model import WorldModel
from recording.recorder import RunRecorder
from robotics.control.cartesian_controller import CartesianController
from robotics.core.types import TaskRequest, TaskResult
from robotics.perception.oracle import OraclePerception
from robotics.perception.pipeline import PerceptionPipeline
from robotics.planning.collision import CollisionChecker
from robotics.planning.planner import MotionPlanner
from robotics.planning.rrt import PlannerConfig
from runtime.executor import RobotExecutor, RuntimeConfig
from simulation.environments.tabletop import SCENE_CATALOG, TabletopEnvironment
from simulation.mujoco_backend import MuJoCoBackend, MuJoCoCollisionWorld, MuJoCoKinematics
from simulation.mujoco_backend.model import HOME_Q


@dataclass
class SessionConfig:
    scene_path: str | None = None
    randomize: bool = False
    obstacle: bool = True
    perception_mode: str = "vision"  # "vision" (formal) or "oracle" (debug only)
    seed: int | None = None
    camera_id: str = "rgbd"
    record: bool = True
    recordings_dir: str = "recordings"
    runtime: RuntimeConfig = field(default_factory=lambda: RuntimeConfig(record=True))
    planner: PlannerConfig = field(default_factory=lambda: PlannerConfig(seed=1))
    task_timeout: float = 120.0
    max_recoveries: int = 2


def load_session_config(path: str) -> SessionConfig:
    """Load a session config from a YAML file (runtime/planner sections nested)."""
    import yaml

    with open(path, encoding="utf-8") as fh:
        raw = yaml.safe_load(fh) or {}
    raw = dict(raw)
    runtime_cfg = RuntimeConfig(**raw.pop("runtime", {}))
    planner_cfg = PlannerConfig(**raw.pop("planner", {}))
    return SessionConfig(runtime=runtime_cfg, planner=planner_cfg, **raw)


class SimulationSession:
    def __init__(self, config: SessionConfig | None = None) -> None:
        self.config = config or SessionConfig()
        if self.config.perception_mode not in ("vision", "oracle"):
            raise ValueError("perception_mode must be 'vision' or 'oracle'")

        self.env = TabletopEnvironment(randomize=self.config.randomize, obstacle=self.config.obstacle)
        self.backend = MuJoCoBackend(
            scene_path=self.config.scene_path,
            randomize=self.config.randomize,
            obstacle=self.config.obstacle,
            env=self.env,
        )
        self.kinematics = MuJoCoKinematics(scene_path=self.config.scene_path)
        self.collision_world = MuJoCoCollisionWorld(scene_path=self.config.scene_path)
        self.collision_checker = CollisionChecker(self.collision_world)
        planner_cfg = PlannerConfig(**{**self.config.planner.__dict__})
        self.planner = MotionPlanner(self.collision_checker, self.kinematics.joint_low, self.kinematics.joint_high, planner_cfg)
        self.world_model = WorldModel(scene_id=SCENE_CATALOG["scene_id"], catalog=SCENE_CATALOG)
        self.perception = PerceptionPipeline()
        # Oracle perception is only consulted when perception_mode == "oracle".
        self.oracle = OraclePerception(self.backend)
        self.recorder: RunRecorder | None = None
        self.executor = RobotExecutor(
            self.backend,
            self.kinematics,
            collision_world=self.collision_world,
            collision_checker=self.collision_checker,
            planner=self.planner,
            world_model=self.world_model,
            config=self.config.runtime,
        )
        self.cartesian = CartesianController(self.kinematics)
        self.registry = build_default_registry(HOME_Q)
        self.context = SkillContext(
            executor=self.executor,
            world_model=self.world_model,
            kinematics=self.kinematics,
            planner=self.planner,
            cartesian=self.cartesian,
            perception=self.perception,
            oracle=self.oracle,
            perception_mode=self.config.perception_mode,
            camera_id=self.config.camera_id,
            catalog=SCENE_CATALOG,
            memory={},
            rng=np.random.default_rng(int(self.config.seed if self.config.seed is not None else 0)),
        )
        self.recovery = RecoveryManager(max_recoveries=self.config.max_recoveries)
        self.task_engine = TaskEngine(
            self.registry,
            self.context,
            definitions=default_task_definitions(),
            recovery=self.recovery,
            config=TaskEngineConfig(default_timeout=self.config.task_timeout,
                                    max_recoveries=self.config.max_recoveries),
        )
        self.rule_parser = RuleBasedTaskParser(SCENE_CATALOG)
        self.agent = TaskAgent(
            self.rule_parser,
            world_model=self.world_model,
            catalog=SCENE_CATALOG,
            task_engine=self.task_engine,
        )
        self._started = False
        self.current_run_dir: str | None = None

    # ------------------------------------------------------------------ lifecycle
    def start(self) -> SimulationSession:
        if not self._started:
            self.executor.initialize()
            self._started = True
        return self

    def reset(self, seed: int | None = None) -> None:
        self.start()
        self.executor.reset(seed=seed)
        self.world_model.reset()
        self.context.memory.clear()
        self.context.cancel_event = self.executor.cancel_event

    def close(self) -> None:
        if self._started:
            self.executor.close()
            self._started = False

    def __enter__(self) -> SimulationSession:
        return self.start()

    def __exit__(self, *exc: Any) -> None:
        self.close()

    # ------------------------------------------------------------------ agent configuration
    def set_llm_provider(self, provider: Any) -> None:
        self.agent.llm_provider = provider

    # ------------------------------------------------------------------ running tasks
    def _manifest(self, request: TaskRequest) -> dict[str, Any]:
        return {
            "schema_version": 1,
            "request_id": request.request_id,
            "task_type": request.task_type,
            "perception_mode": self.config.perception_mode,
            "seed": getattr(self.backend, "seed", None),
            "randomize": self.config.randomize,
            "obstacle": self.config.obstacle,
            "scene": self.config.scene_path or "assets/scenes/tabletop.xml",
            "robot_model": "franka_emika_panda (MuJoCo Menagerie, torque variant)",
            "camera": self.config.camera_id,
            "layout": {k: np.asarray(v).round(5).tolist() for k, v in (self.backend.layout.cube_positions.items()
                                                                       if self.backend.layout else [])},
            "runtime": {"physics_hz": self.config.runtime.physics_hz, "control_hz": self.config.runtime.control_hz},
        }

    def run_task(
        self,
        request: TaskRequest,
        *,
        cancel_event: threading.Event | None = None,
        timeout: float | None = None,
        record: bool | None = None,
    ) -> TaskResult:
        self.start()
        request.request_id = request.request_id or f"req-{uuid.uuid4().hex[:8]}"
        self.executor.run_id = request.request_id
        should_record = self.config.record if record is None else bool(record)
        recorder: RunRecorder | None = None
        if should_record:
            recorder = RunRecorder(self.config.recordings_dir)
            recorder.start(
                manifest=self._manifest(request),
                task={
                    "request_id": request.request_id,
                    "task_type": request.task_type,
                    "parameters": request.parameters,
                    "instruction": request.instruction,
                },
            )
            self.recorder = recorder
            self.executor.recorder = recorder
            self.executor.event_bus.subscribe("*", recorder.record_event)
            self.executor.emit("runtime", "run_started", request_id=request.request_id,
                               task_type=request.task_type, perception_mode=self.config.perception_mode)

        result: TaskResult | None = None
        try:
            result = self.task_engine.execute(request, cancel_event=cancel_event, timeout=timeout)
        except Exception as exc:  # pragma: no cover - defensive
            result = TaskResult(
                request_id=request.request_id,
                status="failed",
                success=False,
                message=f"internal error: {exc}",
                failure_reason="internal_error",
            )
        finally:
            if recorder is not None:
                self.executor.event_bus.unsubscribe("*", recorder.record_event)
                self.executor.recorder = None
                self.recorder = None
                finish_metrics = {
                    "result": {
                        "status": result.status if result else "failed",
                        "success": bool(result.success) if result else False,
                        "failure_reason": result.failure_reason if result else "internal_error",
                    },
                    "events": recorder.event_count,
                    "states": recorder.state_count,
                    "actions": recorder.action_count,
                }
                run_dir = recorder.finish(result=result, metrics=finish_metrics)
                if run_dir is not None and result is not None:
                    result.metrics["recording_dir"] = str(run_dir)
                    self.current_run_dir = str(run_dir)
        assert result is not None
        return result

    def run_instruction(
        self,
        instruction: str,
        *,
        cancel_event: threading.Event | None = None,
        timeout: float | None = None,
        record: bool | None = None,
    ) -> TaskResult:
        self.start()
        try:
            request = self.agent.parse_instruction(instruction)
        except Exception as exc:
            message = getattr(exc, "message", str(exc))
            result = TaskResult(
                request_id=f"req-{uuid.uuid4().hex[:8]}",
                status="failed",
                success=False,
                message=message,
                failure_reason="invalid_task",
            )
            self.executor.emit("task", "rejected", reason=message)
            return result
        result = self.run_task(request, cancel_event=cancel_event, timeout=timeout, record=record)
        result.metrics.setdefault("parse_source", self.agent.last_parse_source)
        return result

    def run_pick_and_place(self, object_id: str = "red_cube", destination: str = "right_bin", **kwargs: Any) -> TaskResult:
        request = TaskRequest(
            task_type="pick_and_place",
            parameters={"object": object_id, "destination": destination},
            instruction=f"pick {object_id} and place it in {destination}",
        )
        return self.run_task(request, **kwargs)

    # ------------------------------------------------------------------ inspection helpers
    def oracle_object_positions(self) -> dict[str, np.ndarray]:
        """Ground-truth object positions (for evaluation/reporting only, never for control)."""
        return {name: self.backend.body_position(name) for name in ("red_cube", "blue_cube")}

    def status(self) -> dict[str, Any]:
        state = self.executor.robot_state()
        return {
            "sim_time": self.executor.sim_time(),
            "robot": {
                "q": np.round(state.joints.position, 4).tolist(),
                "ee_position": None if state.end_effector_pose is None else np.round(state.end_effector_pose.position, 4).tolist(),
                "gripper_opening": round(float(state.gripper.opening), 4),
                "is_grasping": bool(state.gripper.is_grasping),
                "estopped": self.executor.supervisor.estopped,
            },
            "world": self.world_model.to_dict(),
        }
