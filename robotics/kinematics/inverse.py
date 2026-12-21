"""Damped least-squares inverse kinematics (reference implementation, ERL-06).

    dq = J^T (J J^T + lambda^2 I)^-1 e
"""

from __future__ import annotations

from dataclasses import dataclass

import numpy as np

from robotics.core.errors import IKFailureError
from robotics.core.interfaces import KinematicsModel
from robotics.core.types import Pose
from robotics.geometry.quaternion import quat_to_matrix
from robotics.geometry.rotation import rotation_error
from robotics.kinematics.jacobian import damping_matrix, jacobian_condition


@dataclass
class IKResult:
    q: np.ndarray
    success: bool
    iterations: int
    position_error: float
    orientation_error: float
    sigma_min: float
    condition_number: float
    near_singularity: bool
    message: str = ""


def solve_ik(
    model: KinematicsModel,
    target_pose: Pose,
    initial_q: np.ndarray,
    *,
    max_iterations: int = 200,
    pos_tol: float = 1e-4,
    rot_tol: float = 2e-3,
    orientation_weight: float = 0.6,
    lam_min: float = 1e-3,
    lam_max: float = 0.5,
    max_step: float = 0.25,
    joint_margin: float = 0.02,
    nullspace_rest: bool = True,
    singular_threshold: float = 0.03,
) -> IKResult:
    """Solve IK with one-step-look-ahead adaptive damping and joint-limit clamping."""
    q = np.asarray(initial_q, dtype=np.float64).reshape(-1).copy()
    low = np.asarray(model.joint_low, dtype=np.float64).reshape(-1) + joint_margin
    high = np.asarray(model.joint_high, dtype=np.float64).reshape(-1) - joint_margin
    q = np.clip(q, low, high)
    q_rest = q.copy()
    dof = q.shape[0]

    def pose_error(qq: np.ndarray) -> tuple[np.ndarray, float, float]:
        cur = model.forward(qq)
        ep = target_pose.position - cur.position
        er = rotation_error(quat_to_matrix(target_pose.quaternion), quat_to_matrix(cur.quaternion))
        return np.concatenate([ep, orientation_weight * er]), float(np.linalg.norm(ep)), float(np.linalg.norm(er))

    e, pos_err, rot_err = pose_error(q)
    lam = lam_min
    iterations = 0
    sigma_min, cond = float("nan"), float("nan")

    if pos_err <= pos_tol and rot_err <= rot_tol:
        J = model.jacobian(q)
        sigma_min, cond = jacobian_condition(J)
        return IKResult(q, True, 0, pos_err, rot_err, sigma_min, cond, False, "already converged")

    for iterations in range(1, max_iterations + 1):
        J = model.jacobian(q)
        # Orientation rows are scaled to balance position (m) and orientation (rad) errors
        Jw = np.vstack([J[:3], orientation_weight * J[3:]])
        lam = damping_matrix(Jw, lam_min, lam_max)
        A = Jw @ Jw.T + (lam**2) * np.eye(6)
        try:
            dq_task = Jw.T @ np.linalg.solve(A, e)
        except np.linalg.LinAlgError:
            lam = max(lam * 10.0, 1e-2)
            dq_task = Jw.T @ np.linalg.lstsq(Jw @ Jw.T + (lam**2) * np.eye(6), e, rcond=None)[0]

        if nullspace_rest and dof > 6:
            # Project a gentle pull toward the rest posture into the null space
            J_pinv = Jw.T @ np.linalg.solve(A, np.eye(6))
            N = np.eye(dof) - J_pinv @ Jw
            dq_null = 0.05 * N @ (q_rest - q)
            dq_task = dq_task + dq_null

        # Limit the step size for stability
        max_abs = float(np.max(np.abs(dq_task)))
        if max_abs > max_step:
            dq_task = dq_task * (max_step / max_abs)

        q_candidate = np.clip(q + dq_task, low, high)
        e_candidate, pos_candidate, rot_candidate = pose_error(q_candidate)

        if np.linalg.norm(e_candidate) < np.linalg.norm(e) or lam > 0.05:
            q = q_candidate
            e, pos_err, rot_err = e_candidate, pos_candidate, rot_candidate
        else:
            # Damped step overshoot: shrink the step and retry next iteration
            q = np.clip(q + 0.3 * dq_task, low, high)
            e, pos_err, rot_err = pose_error(q)

        if pos_err <= pos_tol and rot_err <= rot_tol:
            J = model.jacobian(q)
            sigma_min, cond = jacobian_condition(J)
            return IKResult(
                q=q,
                success=True,
                iterations=iterations,
                position_error=pos_err,
                orientation_error=rot_err,
                sigma_min=sigma_min,
                condition_number=cond,
                near_singularity=sigma_min < singular_threshold,
                message="converged",
            )

    J = model.jacobian(q)
    sigma_min, cond = jacobian_condition(J)
    return IKResult(
        q=q,
        success=False,
        iterations=max_iterations,
        position_error=pos_err,
        orientation_error=rot_err,
        sigma_min=sigma_min,
        condition_number=cond,
        near_singularity=sigma_min < singular_threshold,
        message=f"IK did not converge (pos_err={pos_err:.4f} m, rot_err={rot_err:.4f} rad)",
    )


def inverse_kinematics_or_raise(
    model: KinematicsModel,
    target_pose: Pose,
    initial_q: np.ndarray,
    **kwargs,
) -> np.ndarray:
    result = solve_ik(model, target_pose, initial_q, **kwargs)
    if not result.success:
        raise IKFailureError(result.message, code="IK_NO_SOLUTION", details={"pos_err": result.position_error})
    return result.q


def solve_ik_multistart(
    model: KinematicsModel,
    target_pose: Pose,
    seed_q: np.ndarray,
    *,
    num_restarts: int = 6,
    rng: np.random.Generator | None = None,
    **kwargs,
) -> IKResult:
    """Try IK from several restarts biased around ``seed_q`` and return the first/best solution."""
    rng = rng or np.random.default_rng(0)
    best = solve_ik(model, target_pose, seed_q, **kwargs)
    if best.success:
        return best
    low = np.asarray(model.joint_low, dtype=np.float64)
    high = np.asarray(model.joint_high, dtype=np.float64)
    for _ in range(num_restarts):
        init = np.clip(seed_q + rng.normal(0.0, 0.45, size=seed_q.shape), low + 0.05, high - 0.05)
        cand = solve_ik(model, target_pose, init, **kwargs)
        if cand.success:
            return cand
        if cand.position_error < best.position_error:
            best = cand
    return best
