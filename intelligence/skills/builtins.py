"""Default skill set registration."""

from __future__ import annotations

import numpy as np

from intelligence.skills.gripper import CloseGripperSkill, OpenGripperSkill
from intelligence.skills.motion import HomeSkill, MoveJointSkill, MovePoseSkill, StopSkill
from intelligence.skills.perception import DetectObjectSkill
from intelligence.skills.pick_place import (
    ApproachSkill,
    GraspSkill,
    LiftSkill,
    PlaceSkill,
    TransportSkill,
    VerifySkill,
)
from intelligence.skills.precondition import CheckGoalSkill
from intelligence.skills.registry import SkillRegistry


def build_default_registry(home_q: np.ndarray) -> SkillRegistry:
    registry = SkillRegistry()
    for skill in (
        HomeSkill(home_q),
        MoveJointSkill(),
        MovePoseSkill(),
        DetectObjectSkill(),
        OpenGripperSkill(),
        CloseGripperSkill(),
        CheckGoalSkill(),
        ApproachSkill(),
        GraspSkill(),
        LiftSkill(),
        TransportSkill(),
        PlaceSkill(),
        VerifySkill(),
        StopSkill(),
    ):
        registry.register(skill)
    return registry
