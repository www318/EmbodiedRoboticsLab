"""Quaternion utilities using the project-wide ``wxyz`` convention."""

from __future__ import annotations

import numpy as np

from robotics.geometry.rotation import axis_angle_to_matrix, matrix_to_euler, rot_x, rot_y, rot_z


def normalize(q: np.ndarray) -> np.ndarray:
    q = np.asarray(q, dtype=np.float64).reshape(4)
    n = float(np.linalg.norm(q))
    if n < 1e-12:
        raise ValueError("cannot normalize zero quaternion")
    return q / n


def unit_wxyz() -> np.ndarray:
    return np.array([1.0, 0.0, 0.0, 0.0])


def conjugate(q: np.ndarray) -> np.ndarray:
    w, x, y, z = normalize(q)
    return np.array([w, -x, -y, -z])


def inverse(q: np.ndarray) -> np.ndarray:
    return conjugate(q)


def multiply(q1: np.ndarray, q2: np.ndarray) -> np.ndarray:
    """Hamilton product q1 * q2 (apply q2 first, then q1)."""
    w1, x1, y1, z1 = np.asarray(q1, dtype=np.float64).reshape(4)
    w2, x2, y2, z2 = np.asarray(q2, dtype=np.float64).reshape(4)
    return normalize(
        np.array(
            [
                w1 * w2 - x1 * x2 - y1 * y2 - z1 * z2,
                w1 * x2 + x1 * w2 + y1 * z2 - z1 * y2,
                w1 * y2 - x1 * z2 + y1 * w2 + z1 * x2,
                w1 * z2 + x1 * y2 - y1 * x2 + z1 * w2,
            ]
        )
    )


def quat_rotate(q: np.ndarray, v: np.ndarray) -> np.ndarray:
    R = quat_to_matrix(q)
    v = np.asarray(v, dtype=np.float64)
    if v.shape[-1] != 3:
        raise ValueError("vector must have last dimension 3")
    return v @ R.T


def quat_to_matrix(q: np.ndarray) -> np.ndarray:
    w, x, y, z = normalize(q)
    return np.array(
        [
            [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
            [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
            [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)],
        ]
    )


def quat_from_matrix(R: np.ndarray) -> np.ndarray:
    """Convert rotation matrix to unit quaternion (wxyz), numerically stable."""
    R = np.asarray(R, dtype=np.float64)
    tr = float(np.trace(R))
    if tr > 0.0:
        s = np.sqrt(tr + 1.0) * 2.0
        w = 0.25 * s
        x = (R[2, 1] - R[1, 2]) / s
        y = (R[0, 2] - R[2, 0]) / s
        z = (R[1, 0] - R[0, 1]) / s
    elif R[0, 0] > R[1, 1] and R[0, 0] > R[2, 2]:
        s = np.sqrt(1.0 + R[0, 0] - R[1, 1] - R[2, 2]) * 2.0
        w = (R[2, 1] - R[1, 2]) / s
        x = 0.25 * s
        y = (R[0, 1] + R[1, 0]) / s
        z = (R[0, 2] + R[2, 0]) / s
    elif R[1, 1] > R[2, 2]:
        s = np.sqrt(1.0 + R[1, 1] - R[0, 0] - R[2, 2]) * 2.0
        w = (R[0, 2] - R[2, 0]) / s
        x = (R[0, 1] + R[1, 0]) / s
        y = 0.25 * s
        z = (R[1, 2] + R[2, 1]) / s
    else:
        s = np.sqrt(1.0 + R[2, 2] - R[0, 0] - R[1, 1]) * 2.0
        w = (R[1, 0] - R[0, 1]) / s
        x = (R[0, 2] + R[2, 0]) / s
        y = (R[1, 2] + R[2, 1]) / s
        z = 0.25 * s
    q = normalize(np.array([w, x, y, z]))
    if q[0] < 0:
        q = -q
    return q


def from_axis_angle(axis: np.ndarray, angle: float) -> np.ndarray:
    return quat_from_matrix(axis_angle_to_matrix(axis, angle))


def from_euler(roll: float, pitch: float, yaw: float) -> np.ndarray:
    return quat_from_matrix(rot_z(yaw) @ rot_y(pitch) @ rot_x(roll))


def from_rpy(roll: float, pitch: float, yaw: float) -> np.ndarray:
    return from_euler(roll, pitch, yaw)


def to_euler(q: np.ndarray) -> tuple[float, float, float]:
    return matrix_to_euler(quat_to_matrix(q))


def slerp(q0: np.ndarray, q1: np.ndarray, t: float) -> np.ndarray:
    q0 = normalize(q0)
    q1 = normalize(q1)
    dot = float(np.dot(q0, q1))
    if dot < 0.0:
        q1 = -q1
        dot = -dot
    dot = min(dot, 1.0)
    if dot > 0.9995:
        return normalize(q0 + t * (q1 - q0))
    theta0 = np.arccos(dot)
    theta = theta0 * t
    s0 = np.sin(theta0 - theta) / np.sin(theta0)
    s1 = np.sin(theta) / np.sin(theta0)
    return normalize(s0 * q0 + s1 * q1)


def angular_distance(q0: np.ndarray, q1: np.ndarray) -> float:
    d = abs(float(np.dot(normalize(q0), normalize(q1))))
    return float(2.0 * np.arccos(min(d, 1.0)))
