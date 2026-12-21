"""Collision checking and Allowed Collision Matrix (ACM) for motion planning."""

from __future__ import annotations

from collections.abc import Iterable
from dataclasses import dataclass, field

import numpy as np

from robotics.core.interfaces import CollisionWorld
from robotics.core.types import Pose


@dataclass(frozen=True)
class CollisionInfo:
    body_a: str
    body_b: str

    def __str__(self) -> str:
        return f"{self.body_a}<->{self.body_b}"


@dataclass
class AllowedCollisionMatrix:
    """Explicitly allows certain body pairs to touch (expected contacts).

    Used for grasping: fingers must be allowed to contact the target object while closing,
    and the held object is allowed to contact the fingers during transport.
    """

    pairs: set[frozenset[str]] = field(default_factory=set)

    held_body: str | None = None

    def allow(self, a: str, b: str) -> AllowedCollisionMatrix:
        if a == b:
            return self
        self.pairs.add(frozenset((a, b)))
        return self

    def allow_groups(self, group_a: Iterable[str], group_b: Iterable[str]) -> AllowedCollisionMatrix:
        for a in group_a:
            for b in group_b:
                self.allow(a, b)
        return self

    def is_allowed(self, a: str, b: str) -> bool:
        return frozenset((a, b)) in self.pairs

    def filter(self, pairs: Iterable[tuple[str, str]]) -> list[CollisionInfo]:
        return [CollisionInfo(a, b) for a, b in pairs if not self.is_allowed(a, b)]

    def copy(self) -> AllowedCollisionMatrix:
        return AllowedCollisionMatrix(set(self.pairs), self.held_body)

    @classmethod
    def grasping(cls, target_body: str, held_body: str | None = None) -> AllowedCollisionMatrix:
        """ACM for a grasp motion: fingers may touch the target (and held) object."""
        acm = cls()
        fingers = ("left_finger", "right_finger")
        acm.allow_groups(fingers, [target_body])
        acm.allow_groups(fingers, fingers)
        if held_body is not None:
            acm.allow_groups(fingers, [held_body])
            acm.allow("hand", held_body)
        return acm

    @classmethod
    def transport(cls, held_body: str) -> AllowedCollisionMatrix:
        """ACM while holding an object: it may touch both fingers.

        The payload may also rest on the table while it is being lifted (the grasp starts with
        the object standing on the table surface), otherwise the lift would be rejected by a
        contact that is inherent to the pick itself.
        """
        acm = cls(held_body=held_body)
        acm.allow_groups(("left_finger", "right_finger"), [held_body])
        acm.allow(held_body, "table")
        return acm


class CollisionChecker:
    """Wraps a ``CollisionWorld`` with ACM filtering, state and edge validity checks."""

    def __init__(self, world: CollisionWorld, default_opening: float = 0.04) -> None:
        self.world = world
        self.default_opening = float(default_opening)
        self._cache: dict[tuple, bool] = {}

    def check_state(
        self,
        q: np.ndarray,
        opening: float | None = None,
        acm: AllowedCollisionMatrix | None = None,
    ) -> list[CollisionInfo]:
        q = np.asarray(q, dtype=np.float64).reshape(-1)
        op = self.default_opening if opening is None else float(opening)
        if acm and acm.held_body:
            raw = self.world.colliding_pairs(q, op, held_body=acm.held_body)
        else:
            raw = self.world.colliding_pairs(q, op)
        if acm is None:
            return [CollisionInfo(a, b) for a, b in raw]
        return acm.filter(raw)

    def is_valid(
        self,
        q: np.ndarray,
        opening: float | None = None,
        acm: AllowedCollisionMatrix | None = None,
    ) -> bool:
        q = np.asarray(q, dtype=np.float64).reshape(-1)
        op = self.default_opening if opening is None else float(opening)
        key = (q.tobytes(), op, frozenset(acm.pairs) if acm else frozenset(),
               acm.held_body if acm else None, getattr(self.world, "revision", 0))
        cached = self._cache.get(key)
        if cached is not None:
            return cached
        valid = len(self.check_state(q, op, acm)) == 0
        if len(self._cache) > 200_000:
            self._cache.clear()
        self._cache[key] = valid
        return valid

    def is_edge_valid(
        self,
        q1: np.ndarray,
        q2: np.ndarray,
        opening: float | None = None,
        acm: AllowedCollisionMatrix | None = None,
        resolution: float = 0.05,
    ) -> bool:
        """Validate the straight joint-space segment q1->q2 at ``resolution`` rad increments."""
        q1 = np.asarray(q1, dtype=np.float64).reshape(-1)
        q2 = np.asarray(q2, dtype=np.float64).reshape(-1)
        dist = float(np.max(np.abs(q2 - q1)))
        if acm and acm.held_body:
            resolution = min(resolution, 0.01)
        n = max(1, int(np.ceil(dist / resolution)))
        for i in range(1, n + 1):
            if not self.is_valid(q1 + (q2 - q1) * (i / n), opening, acm):
                return False
        return True


def pose_distance(a: Pose, b: Pose) -> tuple[float, float]:
    """Return (position error in m, orientation error in rad)."""
    from robotics.geometry.quaternion import quat_to_matrix
    from robotics.geometry.rotation import rotation_error

    pos_err = float(np.linalg.norm(a.position - b.position))
    rot_err = float(np.linalg.norm(rotation_error(quat_to_matrix(a.quaternion), quat_to_matrix(b.quaternion))))
    return pos_err, rot_err
