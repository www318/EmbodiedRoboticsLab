"""High-level motion planner combining collision checking, RRT-Connect and IK."""

from __future__ import annotations

import threading

import numpy as np

from robotics.core.errors import PlanningError
from robotics.core.interfaces import KinematicsModel
from robotics.core.types import Pose, Trajectory
from robotics.kinematics.inverse import solve_ik_multistart
from robotics.planning.collision import AllowedCollisionMatrix, CollisionChecker
from robotics.planning.rrt import PlannerConfig, PlanResult, rrt
from robotics.planning.rrt_connect import rrt_connect
from robotics.trajectory.time_parameterization import time_parameterize_path


class MotionPlanner:
    def __init__(
        self,
        checker: CollisionChecker,
        joint_low: np.ndarray,
        joint_high: np.ndarray,
        config: PlannerConfig | None = None,
    ) -> None:
        self.checker = checker
        self.low = np.asarray(joint_low, dtype=np.float64).reshape(-1)
        self.high = np.asarray(joint_high, dtype=np.float64).reshape(-1)
        self.config = config or PlannerConfig()

    # ------------------------------------------------------------------ planning
    def plan(
        self,
        start_q: np.ndarray,
        goal_q: np.ndarray,
        *,
        opening: float | None = None,
        acm: AllowedCollisionMatrix | None = None,
        cancel_event: threading.Event | None = None,
        timeout: float | None = None,
        algorithm: str = "rrt_connect",
        seed: int | None = None,
    ) -> PlanResult:
        start = np.asarray(start_q, dtype=np.float64).reshape(-1)
        goal = np.asarray(goal_q, dtype=np.float64).reshape(-1)
        for name, q in (("start", start), ("goal", goal)):
            if not np.all((q >= self.low) & (q <= self.high)):
                return PlanResult(False, message=f"{name} configuration violates joint limits")
            if not self.checker.is_valid(q, opening, acm):
                bad = self.checker.check_state(q, opening, acm)
                return PlanResult(False, message=f"{name} configuration is in collision: {', '.join(map(str, bad))}")

        cfg = PlannerConfig(**{**self.config.__dict__})
        if timeout is not None:
            cfg.timeout = float(timeout)
        if seed is not None:
            cfg.seed = int(seed)
            cfg.shortcut_iterations = max(10, cfg.shortcut_iterations // 4)

        def state_valid(q: np.ndarray) -> bool:
            return self.checker.is_valid(q, opening, acm)

        def edge_valid(q1: np.ndarray, q2: np.ndarray) -> bool:
            return self.checker.is_edge_valid(q1, q2, opening, acm, resolution=cfg.collision_resolution)

        if np.allclose(start, goal, atol=1e-6):
            return PlanResult(True, path=[start.copy()], iterations=0, time=0.0, message="already at goal", tree_nodes=1)

        if algorithm == "rrt":
            return rrt(start, goal, self.low, self.high, is_state_valid=state_valid, is_edge_valid=edge_valid,
                       config=cfg, cancel_event=cancel_event)
        if algorithm != "rrt_connect":
            raise PlanningError(f"unknown planning algorithm '{algorithm}'", code="UNKNOWN_PLANNER")
        return rrt_connect(start, goal, self.low, self.high, is_state_valid=state_valid, is_edge_valid=edge_valid,
                           config=cfg, cancel_event=cancel_event)

    def plan_with_ik(
        self,
        kinematics: KinematicsModel,
        target_pose: Pose,
        start_q: np.ndarray,
        *,
        opening: float | None = None,
        acm: AllowedCollisionMatrix | None = None,
        restarts: int = 8,
        rng: np.random.Generator | None = None,
        cancel_event: threading.Event | None = None,
        timeout: float | None = None,
        seed: int | None = None,
        validate_goal: bool = True,
    ) -> tuple[PlanResult, np.ndarray | None]:
        """IK + collision-aware search. Tries multiple IK solutions if the first is colliding."""
        rng = rng or np.random.default_rng(0 if seed is None else seed)
        low = np.asarray(kinematics.joint_low, dtype=np.float64)
        high = np.asarray(kinematics.joint_high, dtype=np.float64)
        candidates: list[np.ndarray] = []
        ik = solve_ik_multistart(kinematics, target_pose, start_q, num_restarts=restarts, rng=rng)
        if ik.success:
            candidates.append(ik.q)
        # Additional random restarts searching for a collision-free IK solution
        for _ in range(max(6, restarts)):
            init = np.clip(start_q + rng.normal(0.0, 0.6, size=start_q.shape), low + 0.05, high - 0.05)
            cand = solve_ik_multistart(kinematics, target_pose, init, num_restarts=2, rng=rng)
            if cand.success:
                candidates.append(cand.q)
                break
        if not candidates:
            return PlanResult(False, message=f"IK failed for target pose {np.round(target_pose.position, 3).tolist()}"), None
        last: PlanResult = PlanResult(False, message="no IK candidate")
        for q_goal in candidates:
            if validate_goal and not self.checker.is_valid(q_goal, opening, acm):
                last = PlanResult(False, message="IK solution is in collision")
                continue
            result = self.plan(start_q, q_goal, opening=opening, acm=acm, cancel_event=cancel_event,
                               timeout=timeout, seed=seed)
            if result.success:
                return result, q_goal
            last = result
        return last, None

    @staticmethod
    def to_trajectory(
        path: list[np.ndarray],
        *,
        max_velocity: np.ndarray | None = None,
        max_acceleration: np.ndarray | None = None,
        min_duration: float = 0.0,
        sample_dt: float = 0.01,
    ) -> Trajectory:
        if not path:
            raise PlanningError("cannot build a trajectory from an empty path", code="EMPTY_PATH")
        if len(path) == 1:
            path = [path[0], path[0].copy()]
        v = np.full(7, 0.8) if max_velocity is None else np.asarray(max_velocity, dtype=np.float64)
        a = np.full(7, 3.0) if max_acceleration is None else np.asarray(max_acceleration, dtype=np.float64)
        return time_parameterize_path(np.asarray(path), v, a, sample_dt=sample_dt, min_duration=min_duration)
