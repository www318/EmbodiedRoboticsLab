"""Pinhole camera geometry for RGB-D frames.

Optical frame convention: +x right (image column), +y down (image row), +z forward.
"""

from __future__ import annotations

import numpy as np

from robotics.core.types import CameraFrame, CameraIntrinsics, Pose


def project(point_optical: np.ndarray, intrinsics: CameraIntrinsics) -> np.ndarray:
    """Project a 3D point in the optical frame to pixel coordinates (u, v)."""
    p = np.asarray(point_optical, dtype=np.float64).reshape(-1, 3)
    z = p[:, 2]
    if np.any(z <= 1e-9):
        raise ValueError("cannot project points with non-positive depth")
    u = intrinsics.fx * p[:, 0] / z + intrinsics.cx
    v = intrinsics.fy * p[:, 1] / z + intrinsics.cy
    return np.stack([u, v], axis=1)


def unproject(pixels: np.ndarray, depths: np.ndarray, intrinsics: CameraIntrinsics) -> np.ndarray:
    """Back-project pixels (N,2) with depths (N,) to optical-frame points (N,3)."""
    px = np.asarray(pixels, dtype=np.float64).reshape(-1, 2)
    d = np.asarray(depths, dtype=np.float64).reshape(-1)
    x = (px[:, 0] - intrinsics.cx) / intrinsics.fx * d
    y = (px[:, 1] - intrinsics.cy) / intrinsics.fy * d
    return np.stack([x, y, d], axis=1)


def optical_to_world(points_optical: np.ndarray, camera_pose: Pose) -> np.ndarray:
    """Transform optical-frame points into the world frame using the camera pose (world, optical)."""
    from robotics.geometry.quaternion import quat_to_matrix

    R = quat_to_matrix(camera_pose.quaternion)
    p = np.asarray(points_optical, dtype=np.float64).reshape(-1, 3)
    return np.einsum("ij,kj->ki", R, p) + camera_pose.position


def world_to_optical(points_world: np.ndarray, camera_pose: Pose) -> np.ndarray:
    from robotics.geometry.quaternion import quat_to_matrix

    R = quat_to_matrix(camera_pose.quaternion)
    p = np.asarray(points_world, dtype=np.float64).reshape(-1, 3)
    return np.einsum("ji,kj->ki", R, p - camera_pose.position)


def frame_to_world_points(frame: CameraFrame, pixels: np.ndarray) -> np.ndarray:
    """Back-project selected pixels of a CameraFrame into the world frame."""
    px = np.asarray(pixels, dtype=np.float64).reshape(-1, 2)
    ui = np.clip(np.round(px[:, 0]).astype(int), 0, frame.intrinsics.width - 1)
    vi = np.clip(np.round(px[:, 1]).astype(int), 0, frame.intrinsics.height - 1)
    depths = frame.depth[vi, ui].astype(np.float64)
    pts_opt = unproject(np.stack([ui, vi], axis=1).astype(np.float64), depths, frame.intrinsics)
    return optical_to_world(pts_opt, frame.camera_pose)


def pixel_to_world(u: int, v: int, frame: CameraFrame) -> np.ndarray:
    """Deproject one pixel (u, v) of a CameraFrame to a 3D point in the world frame."""
    return frame_to_world_points(frame, np.array([[u, v]], dtype=np.float64))[0]
