"""Oracle perception (DEBUG ONLY): reads ground-truth object poses from the simulation.

This module is deliberately isolated from ``robotics.perception.pipeline``. The formal
vision-mode task never imports or calls it. It exists solely to separate algorithm bugs from
perception bugs during development.
"""

from __future__ import annotations

import numpy as np

from robotics.core.types import ObjectState, Pose

ORACLE_OBJECTS = {
    "red_cube": {"category": "cube", "color": "red"},
    "blue_cube": {"category": "cube", "color": "blue"},
}


class OraclePerception:
    source = "oracle"

    def __init__(self, backend, objects: dict[str, dict] | None = None, size: float = 0.04) -> None:
        self.backend = backend
        self.objects = objects or ORACLE_OBJECTS
        self.size = float(size)

    def observe(self, object_id: str | None = None) -> list[ObjectState]:
        out: list[ObjectState] = []
        names = [object_id] if object_id is not None else list(self.objects)
        for name in names:
            meta = self.objects.get(name)
            if meta is None:
                continue
            pose: Pose = self.backend.object_pose(name)
            out.append(
                ObjectState(
                    object_id=name,
                    category=meta.get("category", "cube"),
                    position=pose.position.copy(),
                    orientation=pose.quaternion.copy(),
                    color=meta.get("color"),
                    confidence=1.0,
                    status="visible",
                    size=np.array([self.size, self.size, self.size]),
                    timestamp=pose.timestamp,
                    source="oracle",
                )
            )
        return out
