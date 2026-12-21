"""HAL adapters exposing the MuJoCo simulation backend through device interfaces."""

from __future__ import annotations

import numpy as np

from robotics.core.errors import InterfaceError
from robotics.core.interfaces import REQUIRED_ROBOT_METHODS, validate_backend
from robotics.core.types import CameraFrame, ControlCommand, GripperState, RobotState
from simulation.mujoco_backend.backend import MuJoCoBackend
from simulation.mujoco_backend.kinematics import MuJoCoKinematics


class MuJoCoRobot:
    """RobotInterface over a MuJoCo backend.

    The simulated Panda is torque-controlled: ``write_command`` accepts ``mode='torque'`` commands
    with 7 arm torques (N*m) and the gripper opening in [0, 1]. Position/velocity modes must be
    closed by the runtime's joint controller before reaching this layer.
    """

    def __init__(self, backend: MuJoCoBackend, kinematics: MuJoCoKinematics | None = None) -> None:
        self.backend = backend
        self._kinematics = kinematics
        self._stopped = False

    def read_state(self) -> RobotState:
        return self.backend.get_robot_state()

    def write_command(self, command: ControlCommand) -> None:
        if self._stopped:
            raise InterfaceError("robot is stopped; clear the stop before sending commands", code="ROBOT_STOPPED")
        if command.mode != "torque":
            raise InterfaceError(
                "MuJoCoRobot accepts torque commands only; close a joint controller first",
                code="UNSUPPORTED_COMMAND_MODE",
            )
        self.backend.apply_control(command)

    def stop(self) -> None:
        """Brake the arm: hold gravity with heavy joint damping; block further commands."""
        self._stopped = True
        state = self.backend.get_robot_state()
        q = state.joints.position
        qd = state.joints.velocity
        if self._kinematics is not None:
            tau = self._kinematics.gravity(q) - 5.0 * qd
            tau = np.clip(tau, -self.backend.index.torque_limit, self.backend.index.torque_limit)
        else:
            tau = np.zeros(7)
        values = np.concatenate([tau, [self.backend._gripper_opening]])
        self.backend.apply_control(ControlCommand("torque", values, state.timestamp))

    def clear_stop(self) -> None:
        self._stopped = False

    @property
    def is_stopped(self) -> bool:
        return self._stopped

    def capabilities(self) -> frozenset[str]:
        return self.backend.capabilities()


class MuJoCoGripper:
    """GripperInterface: opening is in metres per finger (0 .. 0.04)."""

    def __init__(self, backend: MuJoCoBackend) -> None:
        self.backend = backend

    def read_state(self) -> GripperState:
        return self.backend.get_robot_state().gripper

    def set_opening(self, opening: float) -> None:
        if opening < -1e-6 or opening > 0.04 + 1e-6:
            raise InterfaceError(f"gripper opening must be within [0, 0.04] m, got {opening}", code="BAD_GRIPPER")
        self.backend.set_gripper_opening(float(np.clip(opening / 0.04, 0.0, 1.0)))

    def open(self) -> None:
        self.backend.set_gripper_opening(1.0)

    def close(self) -> None:
        self.backend.set_gripper_opening(0.0)

    def capabilities(self) -> frozenset[str]:
        return frozenset({"gripper"})


class MuJoCoCamera:
    """CameraInterface for a named MuJoCo camera (e.g. ``rgbd``)."""

    def __init__(self, backend: MuJoCoBackend, camera_id: str = "rgbd") -> None:
        self.backend = backend
        self.camera_id = camera_id

    def capture(self) -> CameraFrame:
        return self.backend.capture_camera(self.camera_id)

    def capabilities(self) -> frozenset[str]:
        return frozenset({"rgbd_camera"})


def check_robot_contract(robot: MuJoCoRobot) -> None:
    """ERL-03-08 capability discovery and interface validation."""
    validate_backend(robot, REQUIRED_ROBOT_METHODS)
    caps = robot.capabilities()
    required = {"physics", "torque_control", "gripper", "rgbd_camera"}
    missing = required - set(caps)
    if missing:
        raise InterfaceError(f"robot backend lacks capabilities: {sorted(missing)}", code="CAPABILITY_MISSING")
