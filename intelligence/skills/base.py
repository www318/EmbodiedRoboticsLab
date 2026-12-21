"""Skill framework: shared context and motion helpers used by all concrete skills."""

from __future__ import annotations

import threading
import time
from dataclasses import dataclass, field
from typing import Any

import numpy as np

from intelligence.world_model.world_model import WorldModel
from robotics.control.cartesian_controller import CartesianController
from robotics.core.errors import ERLException
from robotics.core.interfaces import KinematicsModel
from robotics.core.types import Pose, SkillResult
from robotics.manipulation.grasp import (
    GRIPPER_CLOSED,
    GRIPPER_HOLD,
    GRIPPER_OPEN,
    GraspPlan,
    PlacePlan,
)
from robotics.manipulation.grasp_quality import GraspQuality, evaluate_grasp
from robotics.planning.collision import AllowedCollisionMatrix
from robotics.planning.planner import MotionPlanner
from robotics.trajectory.cartesian import cartesian_line_trajectory
from robotics.trajectory.interpolation import min_duration_for_quintic, quintic_interpolate

#: Failure reasons that the task engine may attempt to recover from.
RETRYABLE_REASONS = frozenset(
    {
        "grasp_failed",
        "object_slipped",
        "object_not_found",
        "grasp_pose_in_collision",
        "planning_failed",
        "ik_failed",
        "tracking_failed",
        "grasp_lost",
        "cartesian_deviation",
        "grasp_unstable",
    }
)


@dataclass
class SkillContext:
    executor: Any
    world_model: WorldModel
    kinematics: KinematicsModel
    planner: MotionPlanner
    cartesian: CartesianController
    perception: Any = None
    oracle: Any = None
    perception_mode: str = "vision"
    camera_id: str = "rgbd"
    catalog: dict[str, Any] = field(default_factory=dict)
    cancel_event: threading.Event | None = None
    memory: dict[str, Any] = field(default_factory=dict)
    rng: np.random.Generator = field(default_factory=lambda: np.random.default_rng(0))

    def __post_init__(self) -> None:
        if self.cancel_event is None:
            self.cancel_event = self.executor.cancel_event

    def emit(self, name: str, **data: Any) -> None:
        self.executor.emit("skill", name, **data)

    def require_cancel_check(self) -> bool:
        return bool(self.cancel_event is not None and self.cancel_event.is_set())

    @property
    def checker(self):
        checker = getattr(self.executor, "collision_checker", None)
        if checker is None:
            raise ERLException("executor has no collision checker configured", code="NO_COLLISION_CHECKER")
        return checker


class BaseSkill:
    name: str = "base"
    params: dict[str, Any] = {}
    description: str = ""

    def run(self, ctx: SkillContext, params: dict[str, Any]) -> SkillResult:  # pragma: no cover - abstract
        raise NotImplementedError

    # ------------------------------------------------------------------ helpers
    @staticmethod
    def _timer(ctx: SkillContext) -> float:
        return float(ctx.executor.sim_time())

    @staticmethod
    def _finish(ctx: SkillContext, name: str, success: bool, t0: float, *, message: str = "",
                failure_reason: str | None = None, outputs: dict[str, Any] | None = None) -> SkillResult:
        result = SkillResult(
            skill=name,
            success=success,
            message=message,
            failure_reason=None if success else (failure_reason or "failed"),
            outputs=outputs or {},
            duration=float(ctx.executor.sim_time()) - t0,
        )
        ctx.emit(name, success=success, message=message, failure_reason=result.failure_reason,
                 duration=result.duration)
        return result

    @staticmethod
    def _fail(ctx: SkillContext, name: str, t0: float, reason: str, message: str = "",
              outputs: dict[str, Any] | None = None) -> SkillResult:
        return BaseSkill._finish(ctx, name, False, t0, message=message or reason,
                                 failure_reason=reason, outputs=outputs)

    @staticmethod
    def _ok(ctx: SkillContext, name: str, t0: float, message: str = "",
            outputs: dict[str, Any] | None = None) -> SkillResult:
        return BaseSkill._finish(ctx, name, True, t0, message=message, outputs=outputs)

    @staticmethod
    def _execution_reason(rep: Any) -> str:
        if rep.status == "cancelled":
            return "cancelled"
        if rep.status == "safety_stop":
            return "safety_stop"
        if rep.status == "timeout":
            return "timeout"
        if rep.status == "tracking_failed":
            return "tracking_failed"
        return "failed"

    @staticmethod
    def plan_and_move(
        ctx: SkillContext,
        target_pose: Pose,
        *,
        opening: float | None = 0.04,
        acm: AllowedCollisionMatrix | None = None,
        min_duration: float = 0.0,
        planning_timeout: float = 3.0,
        max_velocity: float = 0.8,
        max_acceleration: float = 3.0,
        slew_threshold: float = 1.6,
        restarts: int = 8,
    ) -> tuple[bool, str, dict[str, Any]]:
        """Plan a collision-free joint path to a pose and execute it. Returns (ok, reason, info)."""
        state = ctx.executor.robot_state()
        start_q = state.joints.position
        plan_t0 = time.perf_counter()
        seed = int(ctx.rng.integers(0, 2**31 - 1))
        plan, q_goal = ctx.planner.plan_with_ik(
            ctx.kinematics,
            target_pose,
            start_q,
            opening=opening,
            acm=acm,
            restarts=restarts,
            rng=ctx.rng,
            cancel_event=ctx.cancel_event,
            timeout=planning_timeout,
            seed=seed,
        )
        plan_wall = time.perf_counter() - plan_t0
        info: dict[str, Any] = {
            "planning_success": plan.success,
            "planning_time": plan.time,
            "planning_wall_time": plan_wall,
            "planning_iterations": plan.iterations,
            "waypoints": len(plan.path),
            "planning_message": plan.message,
        }
        ctx.executor.emit("planning", "motion_plan", success=plan.success, time=plan.time, wall_time=plan_wall,
                 waypoints=len(plan.path), message=plan.message, algorithm="rrt_connect")
        if not plan.success:
            reason = "cancelled" if plan.message == "planning cancelled" else "planning_failed"
            return False, reason, info
        if not plan.path:
            return False, "planning_failed", info

        # Scale velocity if the path is long to keep motion smooth
        path_len = float(max(np.max(np.abs(plan.path[-1] - plan.path[0])), 0.0))
        v = min(max_velocity, max(0.35, slew_threshold / max(path_len, 0.2) * 0.6))
        v_arr = np.full(7, v)
        a_arr = np.full(7, max_acceleration)
        trajectory = MotionPlanner.to_trajectory(
            plan.path, max_velocity=v_arr, max_acceleration=a_arr, min_duration=min_duration
        )
        info["trajectory_duration"] = trajectory.duration
        rep = ctx.executor.execute_trajectory(trajectory, cancel_event=ctx.cancel_event)
        info.update(
            {
                "trajectory_status": rep.status,
                "max_joint_error": rep.max_joint_error,
                "final_joint_error": rep.final_joint_error,
                "trajectory_duration": rep.elapsed,
            }
        )
        if not rep.success:
            return False, BaseSkill._execution_reason(rep), info
        return True, "", info

    @staticmethod
    def cartesian_move(
        ctx: SkillContext,
        target_pose: Pose,
        *,
        opening: float = 0.04,
        acm: AllowedCollisionMatrix | None = None,
        min_duration: float = 0.7,
        max_velocity: float = 0.45,
        max_acceleration: float = 2.0,
        max_line_deviation: float = 0.002,
        waypoint_spacing: float = 0.006,
        check_collision: bool = True,
    ) -> tuple[bool, str, dict[str, Any]]:
        """Move the end-effector along a straight Cartesian segment (ERL-22).

        The segment is discretised into IK waypoints, interpolated with cubic Hermite splines
        over the path parameter and time-parameterised with a quintic rest-to-rest profile.
        The perpendicular deviation of the executed forward-kinematics path is measured and
        rejected when it exceeds ``max_line_deviation`` (2 mm by default).
        """
        current_q = ctx.executor.robot_state().joints.position
        start_pose = ctx.kinematics.forward(current_q)
        plan, trajectory = cartesian_line_trajectory(
            ctx.kinematics,
            target_pose,
            current_q,
            start_pose=start_pose,
            min_duration=min_duration,
            max_speed=max_velocity,
            max_acceleration=max_acceleration,
            max_line_deviation=max_line_deviation,
            waypoint_spacing=waypoint_spacing,
        )
        info: dict[str, Any] = {
            "motion_mode": "cartesian",
            "cartesian_success": bool(plan.success),
            "cartesian_message": plan.message,
            "cartesian_path_length": round(float(plan.path_length), 5),
            "cartesian_max_line_deviation": round(float(plan.max_line_deviation), 6),
            "cartesian_waypoints": int(plan.q_waypoints.shape[0]),
            "cartesian_ik_position_error": round(float(plan.max_ik_position_error), 6),
            "cartesian_ik_orientation_error": round(float(plan.max_ik_orientation_error), 6),
            "max_line_deviation_limit": float(max_line_deviation),
        }
        if not plan.success or trajectory is None:
            reason = "cartesian_deviation" if "deviation" in plan.message else "ik_failed"
            info["cartesian_failure_reason"] = reason
            return False, reason, info

        if check_collision:
            colliding: list[str] = []
            # The first waypoint is the configuration the arm is already in; only the new
            # configurations along the segment are validated (same semantics as the joint-space
            # edge check, which never tests its start point).
            for q in plan.q_waypoints[1:]:
                if not ctx.checker.is_valid(q, opening, acm):
                    colliding = [str(c) for c in ctx.checker.check_state(q, opening, acm)]
                    break
            if colliding:
                info["collision"] = colliding
                info["edge_valid"] = False
                return False, "grasp_pose_in_collision", info
        info["edge_valid"] = True

        rep = ctx.executor.execute_trajectory(trajectory, cancel_event=ctx.cancel_event)
        info.update(
            {
                "trajectory_status": rep.status,
                "max_joint_error": rep.max_joint_error,
                "final_joint_error": rep.final_joint_error,
                "trajectory_duration": rep.elapsed,
                "cartesian_max_line_deviation": round(float(plan.max_line_deviation), 6),
            }
        )
        if not rep.success:
            return False, BaseSkill._execution_reason(rep), info
        return True, "", info

    @staticmethod
    def descend_to_pose(
        ctx: SkillContext,
        target_pose: Pose,
        *,
        opening: float = 0.04,
        acm: AllowedCollisionMatrix | None = None,
        min_duration: float = 0.7,
        max_velocity: float = 0.45,
        max_acceleration: float = 2.0,
        max_line_deviation: float = 0.002,
        allow_joint_fallback: bool = True,
    ) -> tuple[bool, str, dict[str, Any]]:
        """Descend to a pose along a straight Cartesian line, with a joint-space fallback.

        The primary path is a strict straight-line Cartesian descent (perpendicular deviation
        <= ``max_line_deviation``). If the straight line cannot be solved the motion falls back
        to a collision-checked joint-space move, and the fallback is reported explicitly in the
        returned info (``motion_mode = "joint_fallback"``) so it is never silently hidden.
        """
        ok, reason, info = BaseSkill.cartesian_move(
            ctx,
            target_pose,
            opening=opening,
            acm=acm,
            min_duration=min_duration,
            max_velocity=max_velocity,
            max_acceleration=max_acceleration,
            max_line_deviation=max_line_deviation,
        )
        if ok:
            return True, "", info
        if reason == "grasp_pose_in_collision" or not allow_joint_fallback:
            return False, reason, info

        # Fallback: single IK solve + collision-validated quintic joint move.
        info["cartesian_fallback_reason"] = reason
        current_q = ctx.executor.robot_state().joints.position
        ik_res = ctx.cartesian.solve(target_pose, current_q)
        info.update(
            {
                "fallback_ik_success": bool(ik_res.success),
                "fallback_ik_iterations": int(ik_res.iterations),
                "fallback_ik_position_error": round(float(ik_res.position_error), 6),
            }
        )
        if not ik_res.success:
            return False, "ik_failed", info
        q_goal = ik_res.q
        if not ctx.checker.is_edge_valid(current_q, q_goal, opening, acm, resolution=0.02):
            info["collision"] = [str(c) for c in ctx.checker.check_state(q_goal, opening, acm)]
            info["edge_valid"] = False
            return False, "grasp_pose_in_collision", info
        info["edge_valid"] = True
        v = np.full(7, max_velocity)
        a = np.full(7, max_acceleration)
        duration = max(min_duration_for_quintic(current_q, q_goal, v, a), min_duration)
        trajectory = quintic_interpolate(current_q, q_goal, duration)
        rep = ctx.executor.execute_trajectory(trajectory, cancel_event=ctx.cancel_event)
        info.update(
            {
                "motion_mode": "joint_fallback",
                "trajectory_status": rep.status,
                "max_joint_error": rep.max_joint_error,
                "final_joint_error": rep.final_joint_error,
                "trajectory_duration": rep.elapsed,
            }
        )
        if not rep.success:
            return False, BaseSkill._execution_reason(rep), info
        return True, "", info

    # ------------------------------------------------------------------ grasp feedback
    @staticmethod
    def grasp_contacts(ctx: SkillContext, target_body: str) -> dict[str, Any]:
        """Per-finger contact report for ``target_body`` (empty when the backend cannot report)."""
        backend = getattr(ctx.executor, "backend", None)
        reporter = getattr(backend, "grasp_contacts", None)
        if callable(reporter):
            try:
                return dict(reporter(target_body))
            except Exception:  # pragma: no cover - defensive, feedback must never break a skill
                return {}
        return {}

    @staticmethod
    def assess_grasp(
        ctx: SkillContext,
        target_body: str,
        *,
        opening: float | None = None,
        contact_duration: float = 0.0,
        min_contact_duration: float = 0.0,
        opening_range: tuple[float, float] = (0.006, 0.037),
    ) -> GraspQuality:
        """Evaluate a two-finger grasp from the physics contact report (ERL-20)."""
        if opening is None:
            opening = float(ctx.executor.robot_state().gripper.opening)
        contacts = BaseSkill.grasp_contacts(ctx, target_body)
        if not contacts:
            # No contact backend: fall back to the gripper state signal only.
            state = ctx.executor.robot_state()
            contacts = {
                "target": target_body,
                "left_contact": bool(state.gripper.is_grasping),
                "right_contact": bool(state.gripper.is_grasping),
                "left_force": 1.0 if state.gripper.is_grasping else 0.0,
                "right_force": 1.0 if state.gripper.is_grasping else 0.0,
                "other_contacts": [],
            }
        return evaluate_grasp(
            contacts,
            float(opening),
            target_body=target_body,
            opening_range=opening_range,
            contact_duration=contact_duration,
            min_contact_duration=min_contact_duration,
        )

    @staticmethod
    def held_object_id(ctx: SkillContext) -> str | None:
        oid = ctx.memory.get("held_object")
        if oid is not None:
            return oid
        return ctx.world_model.state.robot.holding_object

    @staticmethod
    def transport_acm(held_object_id: str) -> AllowedCollisionMatrix:
        acm = AllowedCollisionMatrix.transport(held_object_id)
        acm.allow("left_finger", "right_finger")
        return acm

    @staticmethod
    def poses_to_dict(plan: GraspPlan | PlacePlan) -> dict[str, Any]:
        if isinstance(plan, GraspPlan):
            return {
                "pregrasp_position": plan.pregrasp_pose.position.round(4).tolist(),
                "grasp_position": plan.grasp_pose.position.round(4).tolist(),
                "lift_position": plan.lift_pose.position.round(4).tolist(),
                "yaw": float(plan.yaw),
            }
        return {
            "preplace_position": plan.preplace_pose.position.round(4).tolist(),
            "place_position": plan.place_pose.position.round(4).tolist(),
            "retreat_position": plan.retreat_pose.position.round(4).tolist(),
        }


__all__ = [
    "BaseSkill",
    "SkillContext",
    "RETRYABLE_REASONS",
    "GRIPPER_OPEN",
    "GRIPPER_HOLD",
    "GRIPPER_CLOSED",
]
