"""Perception skill: DetectObject (vision mode by default, oracle only when explicitly enabled)."""

from __future__ import annotations

import numpy as np

from intelligence.skills.base import BaseSkill, SkillContext
from intelligence.skills.registry import ParamSpec
from robotics.core.types import ObjectState, SkillResult


class DetectObjectSkill(BaseSkill):
    name = "detect_object"
    params = {
        "object_id": ParamSpec(str, required=False, default=None),
        "color": ParamSpec(str, required=False, default=None, choices=("red", "blue", "green", "yellow")),
    }

    def run(self, ctx: SkillContext, params: dict) -> SkillResult:
        t0 = self._timer(ctx)
        object_id = params.get("object_id")
        color = params.get("color")
        if object_id is None and color is None:
            return self._fail(ctx, self.name, t0, "invalid_parameters",
                              "detect_object requires either object_id or color")
        catalog_objects = ctx.catalog.get("objects", {})
        if object_id is not None and catalog_objects and object_id not in catalog_objects:
            return self._fail(ctx, self.name, t0, "invalid_parameters",
                              f"unknown object_id '{object_id}'; known: {sorted(catalog_objects)}")
        if ctx.require_cancel_check():
            return self._fail(ctx, self.name, t0, "cancelled", "cancelled before starting")

        mode = ctx.perception_mode
        objects: list[ObjectState] = []
        extra = {}
        if mode == "vision":
            frame = ctx.executor.capture_frame(ctx.camera_id)
            result = ctx.perception.process(frame)
            objects = list(result.objects)
            ctx.world_model.update_from_detections(objects, timestamp=frame.timestamp)
            extra = {
                "frame_timestamp": float(frame.timestamp),
                "detections": result.summary(),
            }
            ctx.executor.emit("perception", "detect", mode="vision", frame_timestamp=float(frame.timestamp),
                              objects=result.summary())
        elif mode == "oracle":
            if ctx.oracle is None:
                return self._fail(ctx, self.name, t0, "oracle_unavailable",
                                  "oracle perception mode is enabled but no oracle is configured")
            objects = ctx.oracle.observe(object_id)
            ctx.world_model.update_from_detections(objects, visible_ids={o.object_id for o in objects})
            extra = {"detections": [{"object_id": o.object_id, "position": o.position.round(4).tolist(),
                                     "source": o.source} for o in objects]}
            ctx.executor.emit("perception", "detect", mode="oracle",
                              objects=[o.object_id for o in objects])
        else:
            return self._fail(ctx, self.name, t0, "invalid_perception_mode",
                              f"perception mode '{mode}' is not supported")

        target: ObjectState | None = None
        for obj in objects:
            if object_id is not None and obj.object_id == object_id:
                target = obj
                break
            if object_id is None and color is not None and obj.color == color:
                target = obj
                break
        if target is None:
            seen = [o.object_id for o in objects]
            return self._fail(ctx, self.name, t0, "object_not_found",
                              f"target object {object_id or color!r} not found; detected: {seen}",
                              {"source": mode, **extra})
        outputs = {
            "object_id": target.object_id,
            "position": target.position.round(5).tolist(),
            "orientation": None if target.orientation is None else target.orientation.round(5).tolist(),
            "confidence": float(target.confidence),
            "source": target.source,
            "color": target.color,
            **extra,
        }
        ctx.memory.setdefault("last_detection", {})[target.object_id] = outputs
        return self._ok(ctx, self.name, t0,
                        f"found {target.object_id} at {np.round(target.position, 3).tolist()}", outputs)
