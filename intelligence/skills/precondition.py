"""Task pre-condition checks (ERL-21).

Before a task plan starts moving the robot it is worth asking whether the goal is already
satisfied (the object already sits in the destination bin) and whether part of the pipeline can
be skipped (the object is already held in the gripper). Both answers come from the same
perception path the task itself uses - camera observations in vision mode, oracle poses in
oracle mode - never from simulation ground truth.
"""

from __future__ import annotations

from typing import Any

import numpy as np

from intelligence.skills.base import BaseSkill, SkillContext
from intelligence.skills.registry import ParamSpec
from robotics.core.types import SkillResult
from robotics.manipulation.grasp import in_bin

OBJECT_CHOICES = ("red_cube", "blue_cube")
BIN_CHOICES = ("right_bin", "left_bin")

#: Pipeline steps that are meaningless when the object is already held by the gripper.
SKIP_WHEN_HELD = ("open_gripper", "detect_object", "approach", "grasp")


class CheckGoalSkill(BaseSkill):
    """Inspect the scene and report whether the task goal is already satisfied."""

    name = "check_goal"
    params = {
        "object_id": ParamSpec(str, required=True, choices=OBJECT_CHOICES),
        "destination": ParamSpec(str, required=False, default=None, choices=BIN_CHOICES),
    }
    description = "Check whether the goal object is already placed (or already held)."

    def run(self, ctx: SkillContext, params: dict) -> SkillResult:
        t0 = self._timer(ctx)
        object_id = params["object_id"]
        destination = params.get("destination")

        observed, mode, confidence = self._observe(ctx, object_id)
        already_satisfied = False
        inside_bin = False
        if destination is not None and observed is not None:
            spec = ctx.catalog.get("bins", {}).get(destination)
            if spec is not None:
                inside_bin = in_bin(observed, spec)
                already_satisfied = inside_bin

        held = self._is_held(ctx, object_id)
        skip_skills: list[str] = list(SKIP_WHEN_HELD) if held else []
        if already_satisfied:
            skip_skills = []

        outputs: dict[str, Any] = {
            "object_id": object_id,
            "destination": destination,
            "already_satisfied": bool(already_satisfied),
            "object_already_held": bool(held),
            "observed_inside_bin": bool(inside_bin),
            "observation_mode": mode,
            "confidence": confidence,
            "observed_position": None if observed is None else observed.round(4).tolist(),
            "skip_skills": skip_skills,
        }
        if already_satisfied:
            return self._ok(ctx, self.name, t0,
                            f"goal already satisfied: {object_id} is inside {destination}", outputs)
        return self._ok(ctx, self.name, t0,
                        f"goal not satisfied for {object_id}"
                        + (" (object already held)" if held else ""), outputs)

    # ------------------------------------------------------------------ helpers
    @staticmethod
    def _observe(ctx: SkillContext, object_id: str) -> tuple[np.ndarray | None, str, float]:
        """Observed object position from the active perception path (no simulation truth)."""
        if ctx.perception_mode == "vision" and ctx.perception is not None:
            try:
                frame = ctx.executor.capture_frame(ctx.camera_id)
                result = ctx.perception.process(frame)
            except Exception:  # pragma: no cover - perception must never break the engine
                result = None
            if result is not None:
                obj = result.get(object_id)
                if obj is None:
                    return None, "vision", 0.0
                return np.asarray(obj.position, dtype=np.float64).reshape(3), "vision", float(obj.confidence)
            return None, "vision", 0.0
        if ctx.perception_mode == "oracle" and ctx.oracle is not None:
            observed = ctx.oracle.observe(object_id)
            if not observed:
                return None, "oracle", 0.0
            return np.asarray(observed[0].position, dtype=np.float64).reshape(3), "oracle", 1.0
        # Fall back to the world-model belief (last observed/planned position).
        belief = ctx.world_model.get_object(object_id)
        if belief is None:
            return None, "world_model", 0.0
        return np.asarray(belief.position, dtype=np.float64).reshape(3), "world_model", float(belief.confidence)

    @staticmethod
    def _is_held(ctx: SkillContext, object_id: str) -> bool:
        """True when the gripper already holds the object."""
        held = ctx.memory.get("held_object") or ctx.world_model.state.robot.holding_object
        if held == object_id:
            return True
        state = ctx.executor.robot_state()
        return bool(state.gripper.is_grasping) and held is None


__all__ = ["CheckGoalSkill", "SKIP_WHEN_HELD"]
