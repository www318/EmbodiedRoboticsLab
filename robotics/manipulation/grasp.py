"""Grasp and place pose planning (3D geometry only; no simulator dependency)."""

from __future__ import annotations

from dataclasses import dataclass

import numpy as np

from robotics.core.types import ObjectState, Pose
from robotics.geometry import quaternion as quat

#: End-effector orientation for a top-down grasp: tool z points down (-world z).
TOP_DOWN_QUAT = np.array([0.0, 1.0, 0.0, 0.0])  # 180 deg about x, wxyz
TOP_DOWN_ROTATION = np.diag([1.0, -1.0, -1.0])

GRIPPER_OPEN = 0.04
GRIPPER_CLOSED = 0.0
#: Gripper opening that corresponds to the fingers just clamped on a 4 cm cube (nominal).
GRIPPER_HOLD = 0.02


@dataclass(frozen=True)
class GraspPlan:
    object_id: str
    pregrasp_pose: Pose
    grasp_pose: Pose
    lift_pose: Pose
    gripper_open: float = GRIPPER_OPEN
    gripper_close: float = GRIPPER_CLOSED
    yaw: float = 0.0


@dataclass(frozen=True)
class PlacePlan:
    destination: str
    preplace_pose: Pose
    place_pose: Pose
    retreat_pose: Pose
    release_opening: float = GRIPPER_OPEN
    target_xy: np.ndarray | None = None


def _top_down_orientation(yaw: float) -> np.ndarray:
    """Top-down grasp quaternion rotated by yaw about the world z axis."""
    if abs(yaw) < 1e-9:
        return TOP_DOWN_QUAT.copy()
    return quat.multiply(quat.from_euler(0.0, 0.0, yaw), TOP_DOWN_QUAT)


def snap_yaw(yaw: float) -> float:
    """Snap a yaw estimate to the nearest multiple of 90 degrees (square-symmetric objects)."""
    quarter = np.pi / 2.0
    snapped = float(np.round(yaw / quarter) * quarter)
    if abs(snapped) > np.pi - 1e-9:
        snapped = 0.0
    return snapped


def plan_top_down_grasp(
    object_state: ObjectState,
    *,
    pregrasp_height: float = 0.14,
    lift_height: float = 0.10,
    grasp_z_offset: float = 0.0,
    snap_orientation: bool = True,
    yaw_offset: float = 0.0,
) -> GraspPlan:
    """Plan a vertical top-down grasp at the object centre.

    ``pregrasp`` is directly above the object at ``pregrasp_height``; the descent is a straight
    vertical line in free space (verified by the caller with collision checking).
    """
    center = np.asarray(object_state.position, dtype=np.float64).reshape(3)
    yaw = 0.0
    if object_state.orientation is not None and snap_orientation:
        roll, pitch, yaw_est = quat.to_euler(object_state.orientation)
        yaw = snap_yaw(yaw_est)
    orientation = _top_down_orientation(yaw + yaw_offset)
    grasp_pos = center + np.array([0.0, 0.0, grasp_z_offset])
    pregrasp_pos = grasp_pos + np.array([0.0, 0.0, pregrasp_height])
    lift_pos = grasp_pos + np.array([0.0, 0.0, pregrasp_height + lift_height])
    return GraspPlan(
        object_id=object_state.object_id,
        pregrasp_pose=Pose(pregrasp_pos, orientation, frame_id="robot_base"),
        grasp_pose=Pose(grasp_pos, orientation, frame_id="robot_base"),
        lift_pose=Pose(lift_pos, orientation, frame_id="robot_base"),
        gripper_open=GRIPPER_OPEN,
        gripper_close=GRIPPER_CLOSED,
        yaw=yaw,
    )


def plan_place(
    destination: str,
    bin_spec: dict,
    *,
    object_half_size: float = 0.02,
    placement_clearance: float = 0.012,
    approach_height: float = 0.14,
    retreat_height: float | None = None,
    orientation: np.ndarray | None = None,
    target_xy_offset: tuple[float, float] = (0.0, 0.0),
) -> PlacePlan:
    """Plan a vertical placement into an open-top bin.

    The held object (half-size ``object_half_size``) is brought so its lowest point is
    ``placement_clearance`` above the bin floor, then released and dropped in.
    """
    center = np.asarray(bin_spec["center"], dtype=np.float64).reshape(3)
    floor_top = float(bin_spec.get("floor_top_z", center[2] + 0.008))
    inner_half = float(bin_spec.get("inner_half", 0.07))
    offset = np.asarray(target_xy_offset, dtype=np.float64).reshape(2)
    if np.any(np.abs(offset) > max(0.0, inner_half - object_half_size - 0.01)):
        raise ValueError("target offset places the object outside the bin")
    xy = center[:2] + offset
    # The object centre hangs slightly below the pinch centre; aim the object centre directly.
    place_z = floor_top + object_half_size + placement_clearance
    orientation_q = TOP_DOWN_QUAT.copy() if orientation is None else np.asarray(orientation, dtype=np.float64)
    preplace_z = place_z + approach_height
    retreat_z = preplace_z + (0.0 if retreat_height is None else retreat_height)
    return PlacePlan(
        destination=destination,
        preplace_pose=Pose(np.array([xy[0], xy[1], preplace_z]), orientation_q, frame_id="robot_base"),
        place_pose=Pose(np.array([xy[0], xy[1], place_z]), orientation_q, frame_id="robot_base"),
        retreat_pose=Pose(np.array([xy[0], xy[1], retreat_z]), orientation_q, frame_id="robot_base"),
        release_opening=GRIPPER_OPEN,
        target_xy=xy.copy(),
    )


def in_bin(position: np.ndarray, bin_spec: dict, *, margin: float = 0.012) -> bool:
    """True if an object centre lies inside the usable interior of a bin."""
    p = np.asarray(position, dtype=np.float64).reshape(3)
    center = np.asarray(bin_spec["center"], dtype=np.float64).reshape(3)
    limit = float(bin_spec.get("inner_half", 0.07)) - margin
    floor = float(bin_spec.get("floor_top_z", center[2] + 0.008))
    wall_top = float(bin_spec.get("wall_top_z", floor + 0.056))
    dz_ok = floor - 0.01 <= p[2] <= wall_top + 0.03
    return bool(abs(p[0] - center[0]) <= limit and abs(p[1] - center[1]) <= limit and dz_ok)
