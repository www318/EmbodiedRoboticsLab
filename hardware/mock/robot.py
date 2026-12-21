"""Mock hardware backends for contract testing without a physics engine."""

from __future__ import annotations

import numpy as np

from robotics.core.errors import InterfaceError
from robotics.core.types import (
    CameraFrame,
    CameraIntrinsics,
    ControlCommand,
    GripperState,
    JointState,
    Pose,
    RobotState,
)


class MockRobot:
    """Minimal RobotInterface implementation: holds joints and tracks position/velocity/torque commands."""

    def __init__(self, initial_q: np.ndarray | None = None) -> None:
        self._q = np.zeros(7) if initial_q is None else np.asarray(initial_q, dtype=np.float64).reshape(7).copy()
        self._qd = np.zeros(7)
        self._tau = np.zeros(7)
        self._opening = 0.04
        self._stopped = False
        self._time = 0.0

    def read_state(self) -> RobotState:
        joints = JointState(self._q.copy(), self._qd.copy(), self._tau.copy(), self._time, names=tuple(f"joint{i}" for i in range(1, 8)))
        gripper = GripperState(opening=self._opening, timestamp=self._time)
        return RobotState(timestamp=self._time, joints=joints, gripper=gripper, end_effector_pose=Pose(self._q[:3], [1, 0, 0, 0]))

    def write_command(self, command: ControlCommand) -> None:
        if self._stopped:
            raise InterfaceError("MockRobot is stopped", code="ROBOT_STOPPED")
        values = np.asarray(command.values, dtype=np.float64).reshape(-1)
        if values.shape[0] < 8:
            raise InterfaceError("command needs 7 arm values + gripper opening", code="BAD_COMMAND")
        self._time += 0.01
        if command.mode == "position":
            self._q = values[:7].copy()
            self._qd[:] = 0.0
        elif command.mode == "velocity":
            self._qd = values[:7].copy()
            self._q = self._q + self._qd * 0.01
        elif command.mode == "torque":
            self._tau = values[:7].copy()
        self._opening = float(np.clip(values[7], 0.0, 1.0)) * 0.04

    def stop(self) -> None:
        self._stopped = True
        self._qd[:] = 0.0

    def capabilities(self) -> frozenset[str]:
        return frozenset({"physics", "torque_control", "gripper", "rgbd_camera"})


class MockCamera:
    """Synthetic RGB-D camera with one red square on a grey plane for perception tests."""

    def __init__(self, width: int = 160, height: int = 120, center_px: tuple[int, int] = (80, 60),
                 size_px: int = 10, depth_m: float = 1.0, camera_pose: Pose | None = None) -> None:
        self.width, self.height = width, height
        self.center_px = center_px
        self.size_px = size_px
        self.depth_m = depth_m
        self.camera_id = "mock"
        self._pose = camera_pose or Pose.identity("world")
        self._intrinsics = CameraIntrinsics(width=width, height=height, fx=100.0, fy=100.0, cx=width / 2, cy=height / 2)
        self._time = 0.0

    def capture(self) -> CameraFrame:
        rgb = np.full((self.height, self.width, 3), 90, dtype=np.uint8)
        depth = np.full((self.height, self.width), 1.5, dtype=np.float32)
        cx, cy = self.center_px
        h = self.size_px // 2
        y0, y1 = max(0, cy - h), min(self.height, cy + h)
        x0, x1 = max(0, cx - h), min(self.width, cx + h)
        rgb[y0:y1, x0:x1] = (220, 20, 20)
        depth[y0:y1, x0:x1] = self.depth_m
        self._time += 1 / 30
        return CameraFrame(
            camera_id=self.camera_id,
            timestamp=self._time,
            rgb=rgb,
            depth=depth,
            intrinsics=self._intrinsics,
            camera_pose=self._pose,
        )

    def capabilities(self) -> frozenset[str]:
        return frozenset({"rgbd_camera"})
