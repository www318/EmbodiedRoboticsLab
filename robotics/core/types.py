"""Unified data contracts for Embodied Robotics Lab.

Conventions (ERL-01):
- Length: meter (m), Angle: radian (rad), Time: second (s), Mass: kg, Force: N, Torque: N*m
- Right-handed coordinate frames.
- Quaternions are stored internally as ``wxyz`` (scalar first) and must be normalized.
- ``T_{A,B}`` maps coordinates expressed in frame B into frame A: ``p_A = T_A_B @ p_B``.
- Simulation time and wall-clock time are managed separately (see ``Clock``).
"""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any, Literal

import numpy as np

Array = np.ndarray

CommandMode = Literal["position", "velocity", "torque"]
TaskStatus = Literal["pending", "running", "succeeded", "failed", "cancelled"]


def _vec(value: Any, size: int, name: str) -> np.ndarray:
    arr = np.asarray(value, dtype=np.float64).reshape(-1)
    if arr.shape != (size,):
        raise ValueError(f"{name} must have shape ({size},), got {arr.shape}")
    if not np.all(np.isfinite(arr)):
        raise ValueError(f"{name} contains non-finite values")
    return arr


def _quat(value: Any, name: str = "quaternion") -> np.ndarray:
    arr = _vec(value, 4, name)
    norm = float(np.linalg.norm(arr))
    if norm < 1e-9:
        raise ValueError(f"{name} has near-zero norm")
    return arr / norm


@dataclass
class Pose:
    """Position + orientation (wxyz quaternion) of a frame in a parent frame."""

    position: np.ndarray
    quaternion: np.ndarray
    frame_id: str = "world"
    timestamp: float = 0.0

    def __post_init__(self) -> None:
        self.position = _vec(self.position, 3, "position")
        self.quaternion = _quat(self.quaternion)
        self.timestamp = float(self.timestamp)

    @classmethod
    def identity(cls, frame_id: str = "world") -> Pose:
        return cls(np.zeros(3), np.array([1.0, 0.0, 0.0, 0.0]), frame_id)

    def copy(self) -> Pose:
        return Pose(self.position.copy(), self.quaternion.copy(), self.frame_id, self.timestamp)


@dataclass
class Transform:
    """Rigid transform T_{parent, child} mapping child-frame coordinates to parent frame."""

    parent_frame: str
    child_frame: str
    position: np.ndarray
    quaternion: np.ndarray
    timestamp: float = 0.0

    def __post_init__(self) -> None:
        self.position = _vec(self.position, 3, "position")
        self.quaternion = _quat(self.quaternion)
        self.timestamp = float(self.timestamp)

    def apply(self, point_in_child: Any) -> np.ndarray:
        from robotics.geometry.quaternion import quat_to_matrix

        p = np.asarray(point_in_child, dtype=np.float64)
        if p.shape[-1] != 3:
            raise ValueError("point must have last dimension 3")
        R = quat_to_matrix(self.quaternion)
        return p @ R.T + self.position

    def matrix(self) -> np.ndarray:
        from robotics.geometry.quaternion import quat_to_matrix

        T = np.eye(4)
        T[:3, :3] = quat_to_matrix(self.quaternion)
        T[:3, 3] = self.position
        return T


@dataclass
class JointState:
    """Ordered joint vector with associated velocities and efforts."""

    position: np.ndarray
    velocity: np.ndarray
    effort: np.ndarray
    timestamp: float = 0.0
    names: tuple[str, ...] = ()

    def __post_init__(self) -> None:
        self.position = np.asarray(self.position, dtype=np.float64).reshape(-1)
        self.velocity = np.asarray(self.velocity, dtype=np.float64).reshape(-1)
        self.effort = np.asarray(self.effort, dtype=np.float64).reshape(-1)
        n = self.position.shape[0]
        if self.velocity.shape[0] != n or self.effort.shape[0] != n:
            raise ValueError("position, velocity and effort must share the same length")
        self.timestamp = float(self.timestamp)
        self.names = tuple(self.names)


@dataclass
class GripperState:
    """Gripper opening in meters per finger (0 = closed, 0.04 = fully open)."""

    opening: float
    max_opening: float = 0.04
    effort: float = 0.0
    is_grasping: bool = False
    timestamp: float = 0.0

    @property
    def normalized(self) -> float:
        return float(np.clip(self.opening / self.max_opening, 0.0, 1.0)) if self.max_opening > 0 else 0.0


@dataclass
class RobotState:
    """Snapshot of the complete robot state at one instant."""

    timestamp: float
    joints: JointState
    gripper: GripperState
    end_effector_pose: Pose | None = None
    base_frame: str = "robot_base"
    mode: str = "idle"
    emergency_stop: bool = False


@dataclass
class CameraIntrinsics:
    width: int
    height: int
    fx: float
    fy: float
    cx: float
    cy: float

    def matrix(self) -> np.ndarray:
        return np.array(
            [[self.fx, 0.0, self.cx], [0.0, self.fy, self.cy], [0.0, 0.0, 1.0]], dtype=np.float64
        )

    @classmethod
    def from_fov(cls, width: int, height: int, fovy_deg: float) -> CameraIntrinsics:
        fy = 0.5 * height / np.tan(np.deg2rad(fovy_deg) / 2.0)
        # MuJoCo pinhole convention: principal point at the image centre (pixel centres at i + 0.5).
        return cls(width=width, height=height, fx=fy, fy=fy, cx=width / 2.0, cy=height / 2.0)


@dataclass
class CameraFrame:
    """RGB-D frame with intrinsics and the camera pose in the world frame."""

    camera_id: str
    timestamp: float
    rgb: np.ndarray  # (H, W, 3) uint8
    depth: np.ndarray  # (H, W) float32 meters
    intrinsics: CameraIntrinsics
    camera_pose: Pose  # optical frame expressed in the world frame
    frame_id: str = "camera_optical"
    metadata: dict[str, Any] = field(default_factory=dict)


@dataclass
class ObjectState:
    """Belief about one scene object."""

    object_id: str
    category: str
    position: np.ndarray
    orientation: np.ndarray | None = None  # wxyz quaternion, if estimated
    color: str | None = None
    confidence: float = 1.0
    status: str = "visible"  # visible | occluded | missing | held | placed
    size: np.ndarray | None = None  # full extents (m)
    timestamp: float = 0.0
    source: str = "unknown"  # "vision" | "oracle" | "belief"

    def __post_init__(self) -> None:
        self.position = _vec(self.position, 3, "position")
        if self.orientation is not None:
            self.orientation = _quat(self.orientation, "orientation")
        self.confidence = float(np.clip(self.confidence, 0.0, 1.0))
        self.timestamp = float(self.timestamp)


@dataclass
class ObstacleState:
    object_id: str
    position: np.ndarray
    size: np.ndarray  # full extents (m)
    timestamp: float = 0.0


@dataclass
class RobotBelief:
    status: str = "idle"
    holding_object: str | None = None


@dataclass
class SceneState:
    """Robot's belief about the environment (world model snapshot)."""

    scene_id: str
    objects: dict[str, ObjectState] = field(default_factory=dict)
    obstacles: dict[str, ObstacleState] = field(default_factory=dict)
    robot: RobotBelief = field(default_factory=RobotBelief)
    version: int = 0
    timestamp: float = 0.0

    def object_list(self) -> list[ObjectState]:
        return list(self.objects.values())


@dataclass
class TrajectoryPoint:
    time_from_start: float
    position: np.ndarray
    velocity: np.ndarray
    acceleration: np.ndarray | None = None


@dataclass
class Trajectory:
    """Time-parameterised joint-space (or Cartesian) trajectory."""

    times: np.ndarray  # (N,)
    positions: np.ndarray  # (N, D)
    velocities: np.ndarray  # (N, D)
    accelerations: np.ndarray | None = None  # (N, D)
    frame_id: str = "joints"
    joint_names: tuple[str, ...] = ()

    def __post_init__(self) -> None:
        self.times = np.asarray(self.times, dtype=np.float64).reshape(-1)
        self.positions = np.asarray(self.positions, dtype=np.float64)
        self.velocities = np.asarray(self.velocities, dtype=np.float64)
        if self.accelerations is not None:
            self.accelerations = np.asarray(self.accelerations, dtype=np.float64)
        if self.positions.ndim != 2 or self.times.shape[0] != self.positions.shape[0]:
            raise ValueError("times must match positions rows")
        if self.velocities.shape != self.positions.shape:
            raise ValueError("velocities must have the same shape as positions")

    @property
    def duration(self) -> float:
        return float(self.times[-1]) if self.times.size else 0.0

    def sample(self, t: float) -> tuple[np.ndarray, np.ndarray]:
        """Sample position and velocity at absolute time t (clamped outside range)."""
        if self.times.size == 0:
            raise ValueError("empty trajectory")
        t = float(np.clip(t, self.times[0], self.times[-1]))
        idx = int(np.searchsorted(self.times, t, side="right") - 1)
        idx = min(max(idx, 0), self.times.shape[0] - 1)
        if idx == self.times.shape[0] - 1:
            idx -= 1
        t0, t1 = self.times[idx], self.times[idx + 1]
        dt = t1 - t0
        if dt <= 1e-12:
            return self.positions[idx].copy(), self.velocities[idx].copy()
        s = (t - t0) / dt
        # Cubic Hermite interpolation using endpoint positions/velocities
        p0, p1 = self.positions[idx], self.positions[idx + 1]
        v0, v1 = self.velocities[idx] * dt, self.velocities[idx + 1] * dt
        s2, s3 = s * s, s * s * s
        h00 = 2 * s3 - 3 * s2 + 1
        h10 = s3 - 2 * s2 + s
        h01 = -2 * s3 + 3 * s2
        h11 = s3 - s2
        pos = h00 * p0 + h10 * v0 + h01 * p1 + h11 * v1
        dh00 = 6 * s2 - 6 * s
        dh10 = 3 * s2 - 4 * s + 1
        dh01 = -6 * s2 + 6 * s
        dh11 = 3 * s2 - 2 * s
        vel = (dh00 * p0 + dh10 * v0 + dh01 * p1 + dh11 * v1) / dt
        return pos, vel


@dataclass
class ControlCommand:
    """Command sent to the robot actuators.

    ``mode='position'`` or ``'velocity'``: per-joint reference for arm joints (rad / rad/s)
    and for the gripper the last element is the normalised opening in [0, 1].
    ``mode='torque'``: per-joint torque reference (N*m) for arm joints (gripper element ignored).
    """

    mode: CommandMode
    values: np.ndarray
    timestamp: float = 0.0

    def __post_init__(self) -> None:
        if self.mode not in ("position", "velocity", "torque"):
            raise ValueError(f"unsupported command mode: {self.mode}")
        self.values = np.asarray(self.values, dtype=np.float64).reshape(-1)
        if _has_nan(self.values):
            raise ValueError("control command contains NaN")
        self.timestamp = float(self.timestamp)


@dataclass
class TaskRequest:
    task_type: str
    parameters: dict[str, Any] = field(default_factory=dict)
    instruction: str = ""
    request_id: str = ""
    timestamp: float = 0.0


@dataclass
class TaskResult:
    request_id: str
    status: TaskStatus
    success: bool
    message: str = ""
    failure_reason: str | None = None
    steps: list[dict[str, Any]] = field(default_factory=list)
    metrics: dict[str, Any] = field(default_factory=dict)
    started_at: float = 0.0
    finished_at: float = 0.0

    @property
    def duration(self) -> float:
        return max(0.0, self.finished_at - self.started_at)


@dataclass
class TraceEvent:
    timestamp: float
    wall_time: float
    kind: str
    name: str
    run_id: str = ""
    data: dict[str, Any] = field(default_factory=dict)
    event_id: int = 0

    def to_dict(self) -> dict[str, Any]:
        return {
            "event_id": self.event_id,
            "timestamp": float(self.timestamp),
            "wall_time": float(self.wall_time),
            "kind": self.kind,
            "name": self.name,
            "run_id": self.run_id,
            "data": _jsonable(self.data),
        }


@dataclass
class SkillResult:
    skill: str
    success: bool
    message: str = ""
    failure_reason: str | None = None
    outputs: dict[str, Any] = field(default_factory=dict)
    duration: float = 0.0


def _has_nan(arr: np.ndarray) -> bool:
    return bool(np.any(np.isnan(arr)))


def _jsonable(value: Any) -> Any:
    if isinstance(value, np.ndarray):
        return value.tolist()
    if isinstance(value, (np.floating, np.integer)):
        return value.item()
    if isinstance(value, dict):
        return {str(k): _jsonable(v) for k, v in value.items()}
    if isinstance(value, (list, tuple)):
        return [_jsonable(v) for v in value]
    if isinstance(value, (str, int, float, bool)) or value is None:
        return value
    return str(value)
