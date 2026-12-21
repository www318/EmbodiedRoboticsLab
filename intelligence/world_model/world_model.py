"""World model: robot's belief about objects, obstacles and robot state."""

from __future__ import annotations

import copy
from collections.abc import Iterable

import numpy as np

from robotics.core.errors import ERLException
from robotics.core.types import ObjectState, ObstacleState, RobotBelief, SceneState


class WorldModelError(ERLException):
    pass


class WorldModel:
    """Maintains ``SceneState`` with object registry, visibility, grasp state and versioning."""

    def __init__(self, scene_id: str = "tabletop", *, catalog: dict | None = None) -> None:
        self.catalog = copy.deepcopy(catalog) if catalog is not None else {}
        self.state = SceneState(scene_id=scene_id)
        self._load_catalog_obstacles()

    def _load_catalog_obstacles(self) -> None:
        for oid, info in self.catalog.get("obstacles", {}).items():
            pos = np.asarray(info["position"], dtype=np.float64).reshape(3)
            half = np.asarray(info["half_extents"], dtype=np.float64).reshape(3)
            self.state.obstacles[oid] = ObstacleState(object_id=oid, position=pos, size=2.0 * half)

    # ------------------------------------------------------------------ lifecycle
    def reset(self) -> None:
        self.state = SceneState(scene_id=self.state.scene_id)
        self._load_catalog_obstacles()
        self.state.version += 1

    # ------------------------------------------------------------------ updates
    def _bump(self, timestamp: float) -> None:
        self.state.version += 1
        self.state.timestamp = float(timestamp)

    def update_from_detections(self, objects: Iterable[ObjectState], *, timestamp: float | None = None,
                               visible_ids: set[str] | None = None) -> None:
        """Merge perception results into the world model and update visibility."""
        objects = list(objects)
        ts = float(timestamp) if timestamp is not None else max((o.timestamp for o in objects), default=self.state.timestamp)
        seen = {o.object_id for o in objects} if visible_ids is None else set(visible_ids)
        for obj in objects:
            existing = self.state.objects.get(obj.object_id)
            if existing is not None and existing.status == "held" and obj.status == "visible":
                # While held, re-detections should not silently clear the held state
                continue
            self.state.objects[obj.object_id] = copy.deepcopy(obj)
        for oid, obj in self.state.objects.items():
            if oid not in seen and obj.status == "visible":
                obj.status = "missing"
                obj.confidence = min(obj.confidence, 0.5)
        self._bump(ts)

    def set_object_status(self, object_id: str, status: str, *, timestamp: float | None = None) -> None:
        obj = self.get_object(object_id)
        if obj is None:
            raise WorldModelError(f"object '{object_id}' is not in the world model", code="UNKNOWN_OBJECT")
        obj.status = status
        if timestamp is not None:
            self.state.timestamp = float(timestamp)
        self._bump(self.state.timestamp)

    def mark_held(self, object_id: str, *, timestamp: float | None = None) -> None:
        obj = self.get_object(object_id)
        if obj is None:
            raise WorldModelError(f"cannot mark unknown object '{object_id}' as held", code="UNKNOWN_OBJECT")
        obj.status = "held"
        self.state.robot.holding_object = object_id
        self.state.robot.status = "holding"
        self._bump(self.state.timestamp if timestamp is None else timestamp)

    def mark_placed(self, object_id: str, position: np.ndarray, *, timestamp: float | None = None) -> None:
        obj = self.get_object(object_id)
        if obj is None:
            raise WorldModelError(f"cannot mark unknown object '{object_id}' as placed", code="UNKNOWN_OBJECT")
        obj.position = np.asarray(position, dtype=np.float64).reshape(3)
        obj.status = "placed"
        obj.source = "belief"
        obj.timestamp = self.state.timestamp if timestamp is None else float(timestamp)
        self.state.robot.holding_object = None
        self.state.robot.status = "idle"
        self._bump(obj.timestamp)

    def set_robot_belief(self, status: str, holding_object: str | None = None) -> None:
        self.state.robot = RobotBelief(status=status, holding_object=holding_object)
        self._bump(self.state.timestamp)

    def add_object(self, obj: ObjectState) -> None:
        self.state.objects[obj.object_id] = copy.deepcopy(obj)
        self._bump(obj.timestamp)

    # ------------------------------------------------------------------ queries
    def get_object(self, object_id: str) -> ObjectState | None:
        return self.state.objects.get(object_id)

    def get_or_raise(self, object_id: str) -> ObjectState:
        obj = self.get_object(object_id)
        if obj is None:
            raise WorldModelError(f"object '{object_id}' is unknown to the world model", code="UNKNOWN_OBJECT")
        return obj

    def find_object(self, query: str | None = None, *, color: str | None = None) -> ObjectState | None:
        if query is not None:
            obj = self.state.objects.get(query)
            if obj is not None:
                return obj
        for obj in self.state.objects.values():
            if query is not None and (obj.object_id == query or obj.color == query or obj.category == query):
                return obj
            if color is not None and obj.color == color:
                return obj
        return None

    def visible_objects(self) -> list[ObjectState]:
        return [o for o in self.state.objects.values() if o.status in ("visible", "placed", "held")]

    def placed_objects(self) -> list[ObjectState]:
        return [o for o in self.state.objects.values() if o.status == "placed"]

    def known_object_ids(self) -> list[str]:
        return list(self.catalog.get("objects", {}).keys()) or list(self.state.objects.keys())

    def snapshot(self) -> SceneState:
        return copy.deepcopy(self.state)

    def to_dict(self) -> dict:
        s = self.state
        return {
            "scene_id": s.scene_id,
            "version": s.version,
            "timestamp": s.timestamp,
            "objects": [
                {
                    "id": o.object_id,
                    "category": o.category,
                    "color": o.color,
                    "position": np.round(o.position, 4).tolist(),
                    "confidence": round(o.confidence, 3),
                    "status": o.status,
                    "source": o.source,
                }
                for o in s.objects.values()
            ],
            "obstacles": [
                {"id": k, "position": np.round(v.position, 3).tolist(), "size": np.round(v.size, 3).tolist()}
                for k, v in s.obstacles.items()
            ],
            "robot": {"status": s.robot.status, "holding_object": s.robot.holding_object},
        }
