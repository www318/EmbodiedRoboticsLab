"""Cartesian target helpers built on the IK solver."""

from __future__ import annotations

import numpy as np

from robotics.core.errors import IKFailureError
from robotics.core.interfaces import KinematicsModel
from robotics.core.types import Pose
from robotics.kinematics.inverse import IKResult, solve_ik, solve_ik_multistart


class CartesianController:
    """Converts end-effector pose targets into joint setpoints via damped-least-squares IK."""

    def __init__(self, model: KinematicsModel, *, max_iterations: int = 200, pos_tol: float = 2e-4,
                 rot_tol: float = 5e-3) -> None:
        self.model = model
        self.max_iterations = max_iterations
        self.pos_tol = pos_tol
        self.rot_tol = rot_tol

    def solve(self, target_pose: Pose, current_q: np.ndarray, *, restarts: int = 0,
              rng: np.random.Generator | None = None) -> IKResult:
        kwargs = {
            "max_iterations": self.max_iterations,
            "pos_tol": self.pos_tol,
            "rot_tol": self.rot_tol,
        }
        if restarts > 0:
            return solve_ik_multistart(self.model, target_pose, current_q, num_restarts=restarts, rng=rng, **kwargs)
        return solve_ik(self.model, target_pose, current_q, **kwargs)

    def solve_or_raise(self, target_pose: Pose, current_q: np.ndarray, *, restarts: int = 6,
                       rng: np.random.Generator | None = None) -> np.ndarray:
        result = self.solve(target_pose, current_q, restarts=restarts, rng=rng)
        if not result.success:
            raise IKFailureError(
                f"cannot reach target pose {np.round(target_pose.position, 3).tolist()}: {result.message}",
                code="IK_NO_SOLUTION",
                details={"position_error": result.position_error, "orientation_error": result.orientation_error},
            )
        return result.q
