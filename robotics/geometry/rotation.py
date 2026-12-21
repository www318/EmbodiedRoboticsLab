"""SO(3) rotation utilities (NumPy reference implementation).

All matrices are 3x3 proper rotations; angles are radians.
"""

from __future__ import annotations

import numpy as np


def skew(v: np.ndarray) -> np.ndarray:
    x, y, z = np.asarray(v, dtype=np.float64).reshape(3)
    return np.array([[0.0, -z, y], [z, 0.0, -x], [-y, x, 0.0]])


def so3_exp(omega: np.ndarray) -> np.ndarray:
    """Rodrigues' formula: exponential map so(3) -> SO(3)."""
    w = np.asarray(omega, dtype=np.float64).reshape(3)
    theta = float(np.linalg.norm(w))
    K = skew(w)
    if theta < 1e-9:
        return np.eye(3) + K + 0.5 * K @ K
    return np.eye(3) + (np.sin(theta) / theta) * K + ((1.0 - np.cos(theta)) / (theta**2)) * (K @ K)


def so3_log(R: np.ndarray) -> np.ndarray:
    """Logarithm map SO(3) -> so(3) returning the rotation vector."""
    R = np.asarray(R, dtype=np.float64)
    cos_theta = np.clip((np.trace(R) - 1.0) / 2.0, -1.0, 1.0)
    theta = float(np.arccos(cos_theta))
    if theta < 1e-9:
        return np.array([R[2, 1] - R[1, 2], R[0, 2] - R[2, 0], R[1, 0] - R[0, 1]]) * 0.5
    if np.pi - theta < 1e-6:
        # Near pi: extract axis from the symmetric part
        A = (R + np.eye(3)) / 2.0
        axis = np.sqrt(np.maximum(np.diag(A), 0.0))
        k = int(np.argmax(axis))
        if axis[k] > 1e-9:
            axis = A[:, k] / axis[k]
        axis /= np.linalg.norm(axis)
        return axis * theta
    return (theta / (2.0 * np.sin(theta))) * np.array(
        [R[2, 1] - R[1, 2], R[0, 2] - R[2, 0], R[1, 0] - R[0, 1]]
    )


def rotation_error(R_target: np.ndarray, R_current: np.ndarray) -> np.ndarray:
    """Orientation error vector (in the base frame) that rotates current toward target."""
    return so3_log(np.asarray(R_target, dtype=np.float64) @ np.asarray(R_current, dtype=np.float64).T)


def rot_x(angle: float) -> np.ndarray:
    c, s = np.cos(angle), np.sin(angle)
    return np.array([[1.0, 0.0, 0.0], [0.0, c, -s], [0.0, s, c]])


def rot_y(angle: float) -> np.ndarray:
    c, s = np.cos(angle), np.sin(angle)
    return np.array([[c, 0.0, s], [0.0, 1.0, 0.0], [-s, 0.0, c]])


def rot_z(angle: float) -> np.ndarray:
    c, s = np.cos(angle), np.sin(angle)
    return np.array([[c, -s, 0.0], [s, c, 0.0], [0.0, 0.0, 1.0]])


def euler_to_matrix(roll: float, pitch: float, yaw: float) -> np.ndarray:
    """Intrinsic XYZ (equivalently extrinsic xyz) Euler angles to rotation matrix."""
    return rot_z(yaw) @ rot_y(pitch) @ rot_x(roll)


def matrix_to_euler(R: np.ndarray) -> tuple[float, float, float]:
    """Inverse of ``euler_to_matrix`` returning (roll, pitch, yaw)."""
    R = np.asarray(R, dtype=np.float64)
    sy = -R[2, 0]
    if sy > 1.0 - 1e-12:
        return float(np.arctan2(R[0, 1], R[0, 2])), float(np.pi / 2), 0.0
    if sy < -1.0 + 1e-12:
        return float(-np.arctan2(R[0, 1], R[0, 2])), float(-np.pi / 2), 0.0
    roll = float(np.arctan2(R[2, 1], R[2, 2]))
    pitch = float(np.arctan2(sy, np.sqrt(max(0.0, R[0, 0] ** 2 + R[1, 0] ** 2))))
    yaw = float(np.arctan2(R[1, 0], R[0, 0]))
    return roll, pitch, yaw


def axis_angle_to_matrix(axis: np.ndarray, angle: float) -> np.ndarray:
    a = np.asarray(axis, dtype=np.float64)
    n = np.linalg.norm(a)
    if n < 1e-12:
        return np.eye(3)
    return so3_exp(a / n * angle)


def normalize_angle(angle: float) -> float:
    return float((angle + np.pi) % (2.0 * np.pi) - np.pi)
