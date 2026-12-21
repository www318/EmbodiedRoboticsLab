"""Gripper skills: OpenGripper and CloseGripper (metric opening in metres per finger)."""

from __future__ import annotations

from intelligence.skills.base import BaseSkill, SkillContext
from intelligence.skills.registry import ParamSpec
from robotics.core.types import SkillResult


class OpenGripperSkill(BaseSkill):
    name = "open_gripper"
    params = {
        "opening": ParamSpec(float, required=False, default=0.04, min_value=0.0, max_value=0.04),
        "settle_time": ParamSpec(float, required=False, default=0.35, min_value=0.0, max_value=2.0),
    }

    def run(self, ctx: SkillContext, params: dict) -> SkillResult:
        t0 = self._timer(ctx)
        if ctx.require_cancel_check():
            return self._fail(ctx, self.name, t0, "cancelled", "cancelled before starting")
        target = float(params.get("opening", 0.04))
        ctx.executor.set_gripper_opening(target)
        ctx.executor.advance(float(params.get("settle_time", 0.35)))
        # Releasing the gripper invalidates any held-object belief in the world model
        held = ctx.memory.pop("held_object", None) or ctx.world_model.state.robot.holding_object
        if held is not None:
            obj = ctx.world_model.get_object(held)
            if obj is not None and obj.status == "held":
                ctx.world_model.set_object_status(held, "missing", timestamp=ctx.executor.sim_time())
            ctx.world_model.set_robot_belief("idle", None)
        state = ctx.executor.robot_state()
        return self._ok(ctx, self.name, t0, "gripper opened",
                        {"target_opening": target, "opening": state.gripper.opening})


class CloseGripperSkill(BaseSkill):
    name = "close_gripper"
    params = {
        "opening": ParamSpec(float, required=False, default=0.0, min_value=0.0, max_value=0.04),
        "settle_time": ParamSpec(float, required=False, default=0.5, min_value=0.0, max_value=2.0),
    }

    def run(self, ctx: SkillContext, params: dict) -> SkillResult:
        t0 = self._timer(ctx)
        if ctx.require_cancel_check():
            return self._fail(ctx, self.name, t0, "cancelled", "cancelled before starting")
        target = float(params.get("opening", 0.0))
        ctx.executor.set_gripper_opening(target)
        ctx.executor.advance(float(params.get("settle_time", 0.5)))
        state = ctx.executor.robot_state()
        return self._ok(ctx, self.name, t0, "gripper closed",
                        {"target_opening": target, "opening": state.gripper.opening,
                         "is_grasping": bool(state.gripper.is_grasping)})
