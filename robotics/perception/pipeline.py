"""Perception pipeline: RGB-D frame -> 3D object detections (vision mode only)."""

from __future__ import annotations

from dataclasses import dataclass, field

import numpy as np

from robotics.core.errors import PerceptionError
from robotics.core.types import CameraFrame, ObjectState
from robotics.perception.detection import ColorBlobDetector, Detection
from robotics.perception.localization import LocalizationResult, ObjectLocalizer


@dataclass
class PerceptionResult:
    objects: list[ObjectState] = field(default_factory=list)
    detections: list[Detection] = field(default_factory=list)
    localizations: list[LocalizationResult] = field(default_factory=list)
    frame_timestamp: float = 0.0
    camera_id: str = ""

    def get(self, object_id: str) -> ObjectState | None:
        for obj in self.objects:
            if obj.object_id == object_id:
                return obj
        return None

    def summary(self) -> list[dict]:
        loc_by_object: dict[str, LocalizationResult] = {loc.object.object_id: loc for loc in self.localizations}
        out: list[dict] = []
        for o in self.objects:
            item: dict = {
                "object_id": o.object_id,
                "color": o.color,
                "position": o.position.round(4).tolist(),
                "confidence": round(o.confidence, 3),
                "source": o.source,
            }
            loc = loc_by_object.get(o.object_id)
            if loc is not None:
                x, y, w, h = loc.bbox
                item["bbox"] = [int(x), int(y), int(w), int(h)]
                if loc.centroid_px is not None:
                    item["centroid_px"] = np.round(loc.centroid_px, 1).tolist()
                item["pixels"] = int(loc.pixel_count)
            out.append(item)
        return out


class PerceptionPipeline:
    """Vision-only perception. It has no access to simulation ground truth by construction."""

    def __init__(
        self,
        detector: ColorBlobDetector | None = None,
        localizer: ObjectLocalizer | None = None,
    ) -> None:
        self.detector = detector or ColorBlobDetector()
        self.localizer = localizer or ObjectLocalizer()

    def process(self, frame: CameraFrame) -> PerceptionResult:
        if frame.rgb is None or frame.depth is None:
            raise PerceptionError("camera frame is missing RGB or depth data", code="INCOMPLETE_FRAME")
        result = PerceptionResult(frame_timestamp=float(frame.timestamp), camera_id=frame.camera_id)
        detections = self.detector.detect(frame.rgb)
        result.detections = detections
        for det in detections:
            loc = self.localizer.localize(det, frame)
            if loc is None:
                continue
            result.localizations.append(loc)
            result.objects.append(loc.object)
        return result
