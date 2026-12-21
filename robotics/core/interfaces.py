"""Abstract interfaces shared by simulation and real-hardware backends.

Algorithms depend on these protocols, never on concrete backend (e.g. MuJoCo) objects.
Use ``capabilities()`` for capability discovery and ``validate_backend`` / ``require_capability``
for contract checking.
"""

from __future__ import annotations

from typing import Any, Protocol, runtime_checkable

from robotics.core.errors import InterfaceError
from robotics.core.types import CameraFrame, ControlCommand, GripperState, RobotState

REQUIRED_ROBOT_METHODS = ("read_state", "write_command", "stop", "capabilities")
REQUIRED_BACKEND_METHODS = (
    "initialize",
    "reset",
    "step",
    "get_robot_state",
    "apply_control",
    "capture_camera",
    "close",
)


@runtime_checkable
class RobotInterface(Protocol):
    """Device-level robot abstraction (joint state in, control command out)."""

    def read_state(self) -> RobotState: ...

    def write_command(self, command: ControlCommand) -> None: ...

    def stop(self) -> None: ...

    def capabilities(self) -> frozenset[str]: ...


@runtime_checkable
class GripperInterface(Protocol):
    def read_state(self) -> GripperState: ...

    def set_opening(self, opening: float) -> None: ...

    def open(self) -> None: ...

    def close(self) -> None: ...


@runtime_checkable
class CameraInterface(Protocol):
    def capture(self) -> CameraFrame: ...


@runtime_checkable
class ActuatorInterface(Protocol):
    def set_command(self, command: ControlCommand) -> None: ...

    def enable(self, enabled: bool) -> None: ...


@runtime_checkable
class SensorInterface(Protocol):
    def read(self) -> dict[str, Any]: ...


@runtime_checkable
class SimulationBackend(Protocol):
    def initialize(self) -> None: ...

    def reset(self, seed: int | None = None) -> None: ...

    def step(self) -> None: ...

    def get_robot_state(self) -> RobotState: ...

    def apply_control(self, command: ControlCommand) -> None: ...

    def capture_camera(self, camera_id: str) -> CameraFrame: ...

    def close(self) -> None: ...


@runtime_checkable
class KinematicsModel(Protocol):
    """Backend-agnostic kinematic/dynamic model of a serial manipulator."""

    dof: int
    joint_low: Any
    joint_high: Any

    def forward(self, q: Any) -> Any:
        """End-effector pose in the robot base frame."""
        ...

    def jacobian(self, q: Any) -> Any:
        """Geometric Jacobian (6, dof), rows ordered [linear; angular]."""
        ...

    def mass_matrix(self, q: Any) -> Any: ...

    def gravity(self, q: Any) -> Any: ...


@runtime_checkable
class CollisionWorld(Protocol):
    """Backend-agnostic collision query used by planning."""

    def colliding_pairs(self, q: Any, gripper_opening: float = 0.04, *, held_body: str | None = None) -> list[tuple[str, str]]:
        """Body-name pairs (sorted) in contact for the robot at configuration q."""
        ...


def validate_backend(obj: Any, required: tuple[str, ...]) -> None:
    missing = [name for name in required if not callable(getattr(obj, name, None))]
    if missing:
        raise InterfaceError(
            f"{type(obj).__name__} does not satisfy interface; missing: {', '.join(missing)}",
            code="INTERFACE_MISMATCH",
        )


def require_capability(obj: Any, capability: str) -> None:
    caps = getattr(obj, "capabilities", lambda: frozenset())()
    if capability not in caps:
        raise InterfaceError(
            f"{type(obj).__name__} lacks capability '{capability}'",
            code="CAPABILITY_MISSING",
            details={"capability": capability, "available": sorted(caps)},
        )
