"""Grasp quality evaluation based on two-finger contact feedback (ERL-20 / ERL-26).

A grasp is only considered stable when both fingers contact the expected target object with
sufficient force, the gripper opening is physically plausible for the object, and no unintended
bodies (table, bin walls, the other cube) are being touched by the fingers.
"""

from __future__ import annotations

from dataclasses import dataclass, field

#: Default plausible finger opening range for a 4 cm cube (metres per finger).
DEFAULT_OPENING_RANGE = (0.006, 0.037)
#: Minimum summed normal contact force per finger (N).
DEFAULT_MIN_FORCE = 0.05


@dataclass
class GraspQuality:
    stable: bool
    target: str
    reasons: list[str] = field(default_factory=list)
    left_contact: bool = False
    right_contact: bool = False
    left_force: float = 0.0
    right_force: float = 0.0
    other_contacts: list[str] = field(default_factory=list)
    opening: float = 0.0
    contact_duration: float = 0.0
    min_force: float = DEFAULT_MIN_FORCE

    @property
    def both_fingers(self) -> bool:
        return self.left_contact and self.right_contact

    def as_dict(self) -> dict:
        return {
            "stable": self.stable,
            "target": self.target,
            "reasons": list(self.reasons),
            "left_contact": self.left_contact,
            "right_contact": self.right_contact,
            "left_force": round(self.left_force, 4),
            "right_force": round(self.right_force, 4),
            "other_contacts": list(self.other_contacts),
            "opening": round(self.opening, 5),
            "contact_duration": round(self.contact_duration, 3),
        }


def evaluate_grasp(
    contacts: dict,
    opening: float,
    *,
    target_body: str,
    opening_range: tuple[float, float] = DEFAULT_OPENING_RANGE,
    min_force: float = DEFAULT_MIN_FORCE,
    contact_duration: float = 0.0,
    min_contact_duration: float = 0.0,
) -> GraspQuality:
    """Evaluate a grasp from a ``backend.grasp_contacts(target)`` report and gripper opening."""
    reasons: list[str] = []
    target = contacts.get("target", "")
    if target != target_body:
        reasons.append("target_mismatch")
    left_contact = bool(contacts.get("left_contact", False))
    right_contact = bool(contacts.get("right_contact", False))
    left_force = float(contacts.get("left_force", 0.0))
    right_force = float(contacts.get("right_force", 0.0))
    other_contacts = list(contacts.get("other_contacts", []) or [])

    if not left_contact:
        reasons.append("left_finger_no_contact")
    elif left_force < min_force:
        reasons.append("left_finger_low_force")
    if not right_contact:
        reasons.append("right_finger_no_contact")
    elif right_force < min_force:
        reasons.append("right_finger_low_force")

    lo, hi = opening_range
    if opening < lo or opening > hi:
        reasons.append("gripper_opening_out_of_range")
    if other_contacts:
        reasons.append("unintended_contacts")
    if min_contact_duration > 0 and contact_duration < min_contact_duration:
        reasons.append("contact_not_sustained")

    return GraspQuality(
        stable=not reasons,
        target=target_body,
        reasons=reasons,
        left_contact=left_contact,
        right_contact=right_contact,
        left_force=left_force,
        right_force=right_force,
        other_contacts=other_contacts,
        opening=float(opening),
        contact_duration=float(contact_duration),
        min_force=min_force,
    )
