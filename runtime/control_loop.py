"""100 Hz control loop: trajectory tracking, holding and command generation."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass

import numpy as np

from robotics.control.joint_controller import JointController
from robotics.core.types import ControlCommand, RobotState, Trajectory


@dataclass
class TrackingStatus:
    active: bool = False
    done: bool = False
    elapsed: float = 0.0
    duration: float = 0.0
    progress: float = 0.0


class ControlLoop:
    """Generates torque commands from the active joint controller.

    Modes: ``hold`` (regulate current pose) and ``track`` (follow a ``Trajectory``).
    """

    def __init__(self, controller: JointController) -> None:
        self.controller = controller
        self._trajectory: Trajectory | None = None
        self._start_time = 0.0
        self._done = False
        self._mode = "hold"
        self._last_q_des: np.ndarray | None = None
        self.compute_count = 0
        self.command_hook: Callable[[ControlCommand], None] | None = None

    @property
    def mode(self) -> str:
        return self._mode

    @property
    def active_trajectory(self) -> Trajectory | None:
        return self._trajectory

    def track(self, trajectory: Trajectory, now: float) -> None:
        if trajectory.positions.shape[0] < 1:
            raise ValueError("trajectory has no samples")
        self._trajectory = trajectory
        self._start_time = float(now)
        self._done = False
        self._mode = "track"
        self._last_q_des = None

    def hold(self) -> None:
        self._trajectory = None
        self._done = False
        self._mode = "hold"
        self._last_q_des = None

    def cancel(self) -> None:
        self.hold()

    def status(self, now: float) -> TrackingStatus:
        if self._mode != "track" or self._trajectory is None:
            return TrackingStatus(active=False, done=True, elapsed=0.0, duration=0.0, progress=1.0)
        elapsed = float(now) - self._start_time
        duration = self._trajectory.duration
        progress = 1.0 if duration <= 0 else float(np.clip(elapsed / duration, 0.0, 1.0))
        return TrackingStatus(True, elapsed >= duration, max(0.0, elapsed), duration, progress)

    def compute(self, state: RobotState, now: float) -> ControlCommand:
        """Compute the torque command for the current state and simulation time."""
        self.compute_count += 1
        if self._trajectory is not None:
            traj = self._trajectory
            elapsed = float(now) - self._start_time
            if elapsed >= traj.duration:
                if not self._done:
                    self._done = True
                q_des = traj.positions[-1].copy()
                qd_des = np.zeros_like(q_des)
            else:
                q_des, qd_des = traj.sample(max(0.0, elapsed))
            self._last_q_des = q_des
            command = self.controller.compute(state, q_des, qd_des)
        else:
            self._last_q_des = state.joints.position.copy()
            command = self.controller.hold(state)
        command.timestamp = float(now)
        if self.command_hook is not None:
            self.command_hook(command)
        return command
