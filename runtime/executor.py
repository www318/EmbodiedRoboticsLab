"""Robot runtime executor.

Owns the simulation stepping loop, the 100 Hz control tick, safety supervision, event
publication and optional recording. All higher-level components (skills, task engine) interact
with physics exclusively through this class, which guarantees that physics is advanced from a
single thread and that every command passes through the safety supervisor.
"""

from __future__ import annotations

import threading
import time
from collections.abc import Callable
from dataclasses import dataclass, field
from typing import Any

import numpy as np

from robotics.control.joint_controller import JointController
from robotics.core.clock import SimulationClock
from robotics.core.errors import ERLException
from robotics.core.interfaces import CollisionWorld, KinematicsModel
from robotics.core.types import (
    CameraFrame,
    ControlCommand,
    RobotState,
    TaskResult,
    TraceEvent,
    Trajectory,
)
from robotics.planning.collision import CollisionChecker
from robotics.planning.planner import MotionPlanner
from runtime.control_loop import ControlLoop
from runtime.event_bus import EventBus
from runtime.scheduler import MultiRateScheduler
from runtime.supervisor import SafetySupervisor


@dataclass
class RuntimeConfig:
    physics_hz: float = 500.0
    control_hz: float = 100.0
    camera_hz: float = 30.0
    trajectory_settle_time: float = 0.45
    trajectory_tolerance: float = 0.02
    trajectory_settle_tolerance: float = 0.008  # early-exit threshold for the adaptive settle
    trajectory_timeout_margin: float = 1.0
    watchdog_timeout: float = 0.25
    max_joint_velocity: float = 6.0
    record_objects: tuple[str, ...] = ("red_cube", "blue_cube")
    record: bool = True
    realtime: bool = False  # pace physics stepping to wall time (live server / interactive display)


@dataclass
class ExecutionReport:
    success: bool
    status: str  # succeeded | cancelled | timeout | safety_stop | tracking_failed
    message: str = ""
    max_joint_error: float = 0.0
    final_joint_error: float = 0.0
    elapsed: float = 0.0
    tracking_errors: list[float] = field(default_factory=list)


class RobotExecutor:
    def __init__(
        self,
        backend: Any,
        kinematics: KinematicsModel,
        *,
        joint_controller: JointController | None = None,
        collision_world: CollisionWorld | None = None,
        collision_checker: CollisionChecker | None = None,
        planner: MotionPlanner | None = None,
        world_model: Any = None,
        event_bus: EventBus | None = None,
        recorder: Any = None,
        run_id: str = "",
        config: RuntimeConfig | None = None,
    ) -> None:
        self.backend = backend
        self.kinematics = kinematics
        self.config = config or RuntimeConfig()
        self.run_id = run_id
        self.clock = SimulationClock()
        self.event_bus = event_bus or EventBus()
        self.world_model = world_model
        self.recorder = recorder
        if recorder is not None:
            self.event_bus.subscribe("*", recorder.record_event)
        self.collision_world = collision_world
        self.collision_checker = collision_checker or (CollisionChecker(collision_world) if collision_world else None)
        self.planner = planner
        self.controller = joint_controller or JointController(kinematics)
        self.control_loop = ControlLoop(self.controller)
        self.supervisor = SafetySupervisor(
            kinematics.joint_low,
            kinematics.joint_high,
            torque_limit=getattr(kinematics, "torque_limit", np.full(7, 87.0)),
            max_velocity=self.config.max_joint_velocity,
            watchdog_timeout=self.config.watchdog_timeout,
        )
        self.supervisor.on_trip(self._on_safety_trip)
        self.finished_callbacks: list[Callable[[TaskResult], None]] = []

        self._physics_dt = 1.0 / float(self.config.physics_hz)
        self._control_every = max(1, int(round((1.0 / self.config.control_hz) / self._physics_dt)))
        self._step_count = 0
        self._cancel_event = threading.Event()
        self._initialized = False
        self._paused = False
        self.realtime = bool(self.config.realtime)
        self._realtime_last = time.perf_counter()
        self.scheduler = MultiRateScheduler()
        self._scheduler_wired = False
        self._loop_durations: list[float] = []
        #: Optional callbacks executed on the physics thread after every step (e.g. live frame capture).
        self.step_hooks: list[Callable[[], None]] = []

    # ------------------------------------------------------------------ lifecycle
    def initialize(self) -> None:
        if self._initialized:
            return
        backend_initialized = bool(getattr(self.backend, "_initialized", False))
        if not backend_initialized:
            self.backend.initialize()
        self._initialized = True
        self.clock.reset()
        self.reset(seed=None)
        self._emit("runtime", "started", config=self._config_dict())

    def _config_dict(self) -> dict[str, Any]:
        return {
            "physics_hz": self.config.physics_hz,
            "control_hz": self.config.control_hz,
            "camera_hz": self.config.camera_hz,
            "timestep": self._physics_dt,
        }

    def reset(self, seed: int | None = None) -> None:
        self.backend.reset(seed=seed)
        self.clock.reset()
        self._step_count = 0
        self._cancel_event.clear()
        # A scene reset must preserve both pause and emergency-stop state.
        self.control_loop.hold()
        if self.collision_world is not None and hasattr(self.collision_world, "set_layout"):
            layout = getattr(self.backend, "layout", None)
            if layout is not None:
                self.collision_world.set_layout(layout)
        self._emit(
            "runtime",
            "reset",
            seed=seed,
            layout={k: np.asarray(v).tolist() for k, v in getattr(getattr(self.backend, "layout", None), "cube_positions", {}).items()},
        )

    def close(self) -> None:
        try:
            self.backend.close()
        finally:
            self._initialized = False

    def request_cancel(self) -> None:
        self._cancel_event.set()
        self._emit("runtime", "cancel_requested")

    def clear_cancel(self) -> None:
        self._cancel_event.clear()

    @property
    def cancel_event(self) -> threading.Event:
        return self._cancel_event

    @property
    def paused(self) -> bool:
        return self._paused

    def set_paused(self, paused: bool) -> None:
        """Thread-safe pause flag (checked by the real-time stepping loop)."""
        self._paused = bool(paused)
        self._realtime_last = time.perf_counter()

    def set_realtime(self, enabled: bool) -> None:
        self.realtime = bool(enabled)
        self._realtime_last = time.perf_counter()

    def pause(self) -> None:
        self.set_paused(True)
        self._emit("runtime", "paused")

    def resume(self) -> None:
        if self.supervisor.estopped:
            return
        self.set_paused(False)
        self._emit("runtime", "resumed")

    # ------------------------------------------------------------------ events
    def _emit(self, kind: str, name: str, **data: Any) -> TraceEvent:
        event = TraceEvent(
            timestamp=self.clock.now(),
            wall_time=time.time(),
            kind=kind,
            name=name,
            run_id=self.run_id,
            data=data,
        )
        return self.event_bus.publish(event)

    def emit(self, kind: str, name: str, **data: Any) -> TraceEvent:
        return self._emit(kind, name, **data)

    def _on_safety_trip(self, reason: str, details: dict) -> None:
        self._emit("safety", "stop", reason=reason, details=details)

    # ------------------------------------------------------------------ stepping
    def sim_time(self) -> float:
        return self.clock.now()

    def robot_state(self) -> RobotState:
        return self.backend.get_robot_state()

    def _brake_command(self, state: RobotState) -> ControlCommand:
        q = state.joints.position
        qd = state.joints.velocity
        tau = np.asarray(self.kinematics.gravity(q), dtype=np.float64) - 6.0 * qd
        limit = getattr(self.kinematics, "torque_limit", np.full(7, 87.0))
        tau = np.clip(tau, -limit, limit)
        values = np.concatenate([tau, [self.controller.gripper_target]])
        return ControlCommand("torque", values, state.timestamp)

    def _control_tick(self) -> None:
        state = self.backend.get_robot_state()
        now = self.clock.now()
        self._publish_state_hooks(state, now)
        if self.supervisor.estopped:
            self.backend.apply_control(self._brake_command(state))
            self._record_tick(state)
            return
        status = self.supervisor.check_watchdog(now)
        if not status.ok:
            self.backend.apply_control(self._brake_command(state))
            self.control_loop.hold()
            self._record_tick(state)
            return
        command = self.control_loop.compute(state, now)
        status = self.supervisor.validate(command, state)
        if status.ok:
            self.backend.apply_control(command)
        else:
            self.backend.apply_control(self._brake_command(state))
            self.control_loop.hold()
        self._record_tick(state, command if status.ok else None)

    def _publish_state_hooks(self, state: RobotState, now: float) -> None:
        # Extension point for future web streaming / observers (kept lightweight)
        self._latest_state = state

    def _record_tick(self, state: RobotState, command: ControlCommand | None = None) -> None:
        if self.recorder is None:
            return
        try:
            objects = {}
            for name in self.config.record_objects:
                try:
                    objects[name] = self.backend.body_position(name)
                except ERLException:
                    pass
            self.recorder.record_state(state, objects)
            if command is not None:
                self.recorder.record_action(command, self.clock.now())
        except Exception:  # pragma: no cover - recording must never break control
            pass

    def step_physics(self, n: int = 1) -> None:
        for _ in range(int(n)):
            if self.realtime:
                while self._paused and not self._cancel_event.is_set() and not self.supervisor.estopped:
                    time.sleep(0.01)
                    self._realtime_last = time.perf_counter()
                if self._paused:  # pause was aborted by cancel / e-stop
                    self._paused = False
                wait = self._physics_dt - (time.perf_counter() - self._realtime_last)
                if wait > 0:
                    time.sleep(wait)
                self._realtime_last = time.perf_counter()
            if self._step_count % self._control_every == 0:
                self._control_tick()
            self.backend.step()
            self.clock.advance(self._physics_dt)
            self._step_count += 1
            for hook in self.step_hooks:
                hook()

    def advance(self, duration: float) -> None:
        """Advance simulation by ``duration`` seconds (or until an e-stop trips)."""
        steps = int(round(float(duration) / self._physics_dt))
        for _ in range(steps):
            if self.supervisor.estopped:
                break
            self.step_physics(1)

    def run_until(
        self,
        predicate: Callable[[RobotState, float], bool],
        timeout: float,
        *,
        cancel_event: threading.Event | None = None,
        check_every: int = 1,
    ) -> tuple[bool, str]:
        """Step until ``predicate(state, sim_time)`` holds. Returns (ok, status)."""
        event = cancel_event if cancel_event is not None else self._cancel_event
        deadline = self.clock.now() + float(timeout)
        counter = 0
        while True:
            if self.supervisor.estopped:
                return False, "safety_stop"
            if event.is_set():
                return False, "cancelled"
            state = self.backend.get_robot_state()
            if counter % max(1, check_every) == 0 and predicate(state, self.clock.now()):
                return True, "succeeded"
            if self.clock.now() >= deadline:
                return False, "timeout"
            self.step_physics(1)
            counter += 1

    # ------------------------------------------------------------------ trajectory execution
    def execute_trajectory(
        self,
        trajectory: Trajectory,
        *,
        timeout: float | None = None,
        cancel_event: threading.Event | None = None,
        tolerance: float | None = None,
        settle_time: float | None = None,
        cancel_check_every: int = 10,
    ) -> ExecutionReport:
        """Track a joint trajectory at control rate, then settle and report the final error."""
        event = cancel_event if cancel_event is not None else self._cancel_event
        tol = self.config.trajectory_tolerance if tolerance is None else float(tolerance)
        settle = self.config.trajectory_settle_time if settle_time is None else float(settle_time)
        if self.supervisor.estopped:
            return ExecutionReport(False, "safety_stop", f"safety stop latched: {self.supervisor.stop_reason}")
        start = self.clock.now()
        duration = trajectory.duration
        margin = self.config.trajectory_timeout_margin if timeout is None else float(timeout)
        deadline = start + duration + max(0.0, margin)
        self.control_loop.track(trajectory, start)
        self._emit("control", "trajectory_started", duration=duration, samples=int(trajectory.times.shape[0]))
        errors: list[float] = []
        max_error = 0.0
        status = "succeeded"
        message = ""
        step = 0
        q_final = trajectory.positions[-1].copy()
        while True:
            if self.supervisor.estopped:
                status, message = "safety_stop", f"safety stop latched: {self.supervisor.stop_reason}"
                break
            if step % max(1, cancel_check_every) == 0 and event.is_set():
                status, message = "cancelled", "trajectory cancelled by request"
                break
            if self.clock.now() > deadline:
                status, message = "timeout", f"trajectory execution exceeded deadline ({duration + margin:.2f} s)"
                break
            self.step_physics(1)
            step += 1
            if self._step_count % self._control_every == 0:
                state = self.backend.get_robot_state()
                elapsed = self.clock.now() - start
                if elapsed <= duration:
                    q_ref, _ = trajectory.sample(elapsed)
                else:
                    q_ref = q_final
                err = float(np.max(np.abs(state.joints.position - q_ref)))
                errors.append(err)
                max_error = max(max_error, err)
            if self.clock.now() >= start + duration:
                break

        if status == "succeeded":
            # Let the arm settle at the final pose before measuring the error. The settle is
            # adaptive: it ends as soon as the arm is close enough instead of always burning
            # the full settle window (ERL-23: fewer unnecessary stops).
            settle_end = self.clock.now() + settle
            settle_tol = min(self.config.trajectory_settle_tolerance, 0.5 * tol)
            while self.clock.now() < settle_end:
                if self.supervisor.estopped:
                    status = "safety_stop"
                    message = f"safety stop latched: {self.supervisor.stop_reason}"
                    break
                if event.is_set():
                    status = "cancelled"
                    message = "cancelled during settle"
                    break
                self.step_physics(1)
                settled_state = self.backend.get_robot_state()
                if float(np.max(np.abs(settled_state.joints.position - q_final))) <= settle_tol:
                    break
        self.control_loop.hold()
        state = self.backend.get_robot_state()
        final_error = float(np.max(np.abs(state.joints.position - q_final)))
        if status == "succeeded" and final_error > tol:
            status = "tracking_failed"
            message = f"final joint error {final_error:.4f} rad exceeds tolerance {tol:.4f} rad"
        elapsed = self.clock.now() - start
        self._loop_durations.append(elapsed)
        self._emit(
            "control",
            "trajectory_finished",
            status=status,
            success=status == "succeeded",
            max_joint_error=max_error,
            final_joint_error=final_error,
            elapsed=elapsed,
        )
        return ExecutionReport(
            success=status == "succeeded",
            status=status,
            message=message,
            max_joint_error=max_error,
            final_joint_error=final_error,
            elapsed=elapsed,
            tracking_errors=errors,
        )

    # ------------------------------------------------------------------ hardware helpers
    def capture_frame(self, camera_id: str = "rgbd") -> CameraFrame:
        return self.backend.capture_camera(camera_id)

    def set_gripper_opening(self, opening: float) -> None:
        """Command the gripper to a metric opening (metres per finger, 0 .. 0.04)."""
        normalized = float(np.clip(opening / 0.04, 0.0, 1.0))
        self.controller.set_gripper_target(normalized)
        self.backend.set_gripper_opening(normalized)
        self._emit("gripper", "command", opening=float(opening))

    def open_gripper(self) -> None:
        self.set_gripper_opening(0.04)

    def close_gripper(self) -> None:
        self.set_gripper_opening(0.0)

    def wait_gripper(self, predicate: Callable[[Any], bool], timeout: float = 1.5) -> bool:
        ok, _ = self.run_until(lambda s, _t: predicate(s.gripper), timeout)
        return ok

    def emergency_stop(self, reason: str = "emergency_stop") -> None:
        self.supervisor.emergency_stop(self.clock.now(), reason=reason)
        self.control_loop.hold()

    def clear_stop(self) -> None:
        self.pause()
        self.control_loop.hold()
        self.supervisor.reset_stop()

    # ------------------------------------------------------------------ diagnostics
    def state_history_summary(self) -> dict[str, Any]:
        return {
            "sim_time": self.clock.now(),
            "physics_steps": self._step_count,
            "control_ticks": self.control_loop.compute_count,
            "safety_stops": self.supervisor.stop_count,
        }

    def build_manifest(self) -> dict[str, Any]:
        return {
            "run_id": self.run_id,
            "sim_time": self.clock.now(),
            "physics_hz": self.config.physics_hz,
            "control_hz": self.config.control_hz,
            "seed": getattr(self.backend, "seed", None),
            "robot_model": "franka_emika_panda (MuJoCo Menagerie, torque variant)",
            "scene": getattr(self.backend, "scene_path", ""),
        }
