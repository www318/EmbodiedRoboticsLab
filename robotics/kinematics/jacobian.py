"""Jacobian helpers: numerical reference Jacobian and singular-value diagnostics."""

from __future__ import annotations

import numpy as np

from robotics.core.interfaces import KinematicsModel
from robotics.core.types import Pose
from robotics.geometry.quaternion import quat_to_matrix
from robotics.geometry.rotation import rotation_error


def numerical_jacobian(model: KinematicsModel, q: np.ndarray, eps: float = 1e-6) -> np.ndarray:
    """Reference geometric Jacobian (6, dof) computed by central differences of FK."""
    q = np.asarray(q, dtype=np.float64).reshape(-1)
    dof = q.shape[0]
    J = np.zeros((6, dof))
    for i in range(dof):
        dq = np.zeros(dof)
        dq[i] = eps
        p_plus = model.forward(q + dq)
        p_minus = model.forward(q - dq)
        J[:3, i] = (p_plus.position - p_minus.position) / (2 * eps)
        R_plus = quat_to_matrix(p_plus.quaternion)
        R_minus = quat_to_matrix(p_minus.quaternion)
        # omega = log(R_plus @ R_minus^T) / (2 eps)
        from robotics.geometry.rotation import so3_log

        J[3:, i] = so3_log(R_plus @ R_minus.T) / (2 * eps)
    return J


def pose_error(target: Pose, current: Pose, orientation_weight: float = 1.0) -> np.ndarray:
    """6-vector error [position (m); orientation (rad)] driving current toward target."""
    pos = target.position - current.position
    rot = rotation_error(quat_to_matrix(target.quaternion), quat_to_matrix(current.quaternion))
    return np.concatenate([pos, orientation_weight * rot])


def jacobian_condition(J: np.ndarray) -> tuple[float, float]:
    """Return (sigma_min, condition_number) of the Jacobian (infinite if singular)."""
    s = np.linalg.svd(J, compute_uv=False)
    smin = float(s.min())
    smax = float(s.max())
    cond = smax / smin if smin > 1e-12 else float("inf")
    return smin, cond


def damping_matrix(J: np.ndarray, lam_min: float = 1e-3, lam_max: float = 0.5, sigma_threshold: float = 0.05) -> float:
    """Adaptive DLS damping: larger lambda near singular configurations (Nakamura/Chiaverini style)."""
    s = np.linalg.svd(J, compute_uv=False)
    smin = float(s.min())
    if smin >= sigma_threshold:
        return lam_min
    ratio = (smin / sigma_threshold) ** 2
    return float(np.sqrt(max(lam_min**2, (1.0 - ratio) * lam_max**2)))
