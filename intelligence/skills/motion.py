"""Joint-space and Cartesian motion skills: Home, MoveJoint, MovePose, Stop."""

from __future__ import annotations

import numpy as np

from intelligence.skills.base import BaseSkill, SkillContext
from intelligence.skills.registry import ParamSpec
from robotics.core.types import Pose, SkillResult
from robotics.planning.planner import MotionPlanner


class HomeSkill(BaseSkill):
    name = "home"
    params = {
        "speed_scale": ParamSpec(float, required=False, default=1.0, min_value=0.2, max_value=2.0),
    }

    def __init__(self, home_q: np.ndarray) -> None:
        self.home_q = np.asarray(home_q, dtype=np.float64).reshape(7)

    def run(self, ctx: SkillContext, params: dict) -> SkillResult:
        t0 = self._timer(ctx)
        if ctx.require_cancel_check():
            return self._fail(ctx, self.name, t0, "cancelled", "cancelled before starting")
        state = ctx.executor.robot_state()
        start_q = state.joints.position
        seed = int(ctx.rng.integers(0, 2**31 - 1))
        plan = ctx.planner.plan(start_q, self.home_q, opening=0.04, cancel_event=ctx.cancel_event,
                                timeout=3.0, seed=seed)
        ctx.executor.emit("planning", "motion_plan", success=plan.success, time=plan.time, waypoints=len(plan.path),
                 message=plan.message, algorithm="rrt_connect")
        if not plan.success:
            reason = "cancelled" if plan.message == "planning cancelled" else "planning_failed"
            return self._fail(ctx, self.name, t0, reason, plan.message)
        speed = float(params.get("speed_scale", 1.0))
        v = np.full(7, 0.8 * speed)
        a = np.full(7, 3.0 * speed)
        traj = MotionPlanner.to_trajectory(plan.path, max_velocity=v, max_acceleration=a)
        rep = ctx.executor.execute_trajectory(traj, cancel_event=ctx.cancel_event)
        if not rep.success:
            return self._fail(ctx, self.name, t0, self._execution_reason(rep), rep.message)
        return self._ok(ctx, self.name, t0, "returned to home", {"goal": self.home_q.tolist(),
                                                               "final_joint_error": rep.final_joint_error})


class MoveJointSkill(BaseSkill):
    name = "move_joint"
    params = {
        "q": ParamSpec(list, required=True, item_count=7, description="target joint positions (rad)"),
        "speed_scale": ParamSpec(float, required=False, default=1.0, min_value=0.2, max_value=2.0),
    }

    def run(self, ctx: SkillContext, params: dict) -> SkillResult:
        t0 = self._timer(ctx)
        if ctx.require_cancel_check():
            return self._fail(ctx, self.name, t0, "cancelled", "cancelled before starting")
        q_goal = np.asarray(params["q"], dtype=np.float64).reshape(7)
        low = np.asarray(ctx.kinematics.joint_low, dtype=np.float64)
        high = np.asarray(ctx.kinematics.joint_high, dtype=np.float64)
        if np.any(q_goal < low) or np.any(q_goal > high):
            return self._fail(ctx, self.name, t0, "invalid_joint_target",
                              f"target {q_goal.round(3).tolist()} violates joint limits")
        start_q = ctx.executor.robot_state().joints.position
        seed = int(ctx.rng.integers(0, 2**31 - 1))
        plan = ctx.planner.plan(start_q, q_goal, opening=0.04, cancel_event=ctx.cancel_event,
                                timeout=3.0, seed=seed)
        ctx.executor.emit("planning", "motion_plan", success=plan.success, time=plan.time, waypoints=len(plan.path),
                 message=plan.message, algorithm="rrt_connect")
        if not plan.success:
            reason = "cancelled" if plan.message == "planning cancelled" else "planning_failed"
            return self._fail(ctx, self.name, t0, reason, plan.message)
        speed = float(params.get("speed_scale", 1.0))
        traj = MotionPlanner.to_trajectory(plan.path, max_velocity=np.full(7, 0.8 * speed),
                                           max_acceleration=np.full(7, 3.0 * speed))
        rep = ctx.executor.execute_trajectory(traj, cancel_event=ctx.cancel_event)
        if not rep.success:
            return self._fail(ctx, self.name, t0, self._execution_reason(rep), rep.message)
        return self._ok(ctx, self.name, t0, "moved to joint target",
                        {"goal": q_goal.tolist(), "final_joint_error": rep.final_joint_error})


class MovePoseSkill(BaseSkill):
    name = "move_pose"
    params = {
        "x": ParamSpec(float, required=True, min_value=0.1, max_value=0.85),
        "y": ParamSpec(float, required=True, min_value=-0.55, max_value=0.55),
        "z": ParamSpec(float, required=True, min_value=0.40, max_value=0.9),
        "top_down": ParamSpec(bool, required=False, default=True),
        "quat": ParamSpec(list, required=False, default=None, item_count=4),
    }

    def run(self, ctx: SkillContext, params: dict) -> SkillResult:
        from robotics.manipulation.grasp import TOP_DOWN_QUAT

        t0 = self._timer(ctx)
        if ctx.require_cancel_check():
            return self._fail(ctx, self.name, t0, "cancelled", "cancelled before starting")
        if params.get("quat") is not None:
            quat_ = np.asarray(params["quat"], dtype=np.float64)
            norm = float(np.linalg.norm(quat_))
            if norm < 1e-9:
                return self._fail(ctx, self.name, t0, "invalid_pose", "quaternion has zero norm")
            quat_ = quat_ / norm
        elif params.get("top_down", True):
            quat_ = TOP_DOWN_QUAT.copy()
        else:
            quat_ = ctx.executor.robot_state().end_effector_pose.quaternion
        target = Pose(np.array([params["x"], params["y"], params["z"]]), quat_, frame_id="robot_base")
        ok, reason, info = self.plan_and_move(ctx, target, opening=0.04, acm=None, min_duration=0.6,
                                              planning_timeout=3.0)
        if not ok:
            return self._fail(ctx, self.name, t0, reason, info.get("planning_message", reason),
                              {"planning": info})
        return self._ok(ctx, self.name, t0, "reached pose", {"target": target.position.tolist(), **info})


class StopSkill(BaseSkill):
    name = "stop"
    params = {
        "reason": ParamSpec(str, required=False, default="skill_stop"),
    }

    def run(self, ctx: SkillContext, params: dict) -> SkillResult:
        t0 = self._timer(ctx)
        ctx.executor.emergency_stop(params.get("reason", "skill_stop"))
        return self._ok(ctx, self.name, t0, "emergency stop engaged", {"reason": ctx.executor.supervisor.stop_reason})
