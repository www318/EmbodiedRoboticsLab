"""Colour-blob object detection on RGB images."""

from __future__ import annotations

from dataclasses import dataclass, field

import numpy as np

from robotics.perception.segmentation import COLOR_RANGES, connected_components, segment_color


@dataclass
class Detection:
    color: str
    centroid_px: np.ndarray  # (u, v)
    bbox: tuple[int, int, int, int]  # x, y, w, h
    area: int
    mask: np.ndarray = field(repr=False)
    score: float = 1.0

    def to_dict(self) -> dict:
        return {
            "color": self.color,
            "centroid_px": self.centroid_px.tolist(),
            "bbox": list(self.bbox),
            "area": int(self.area),
            "score": float(self.score),
        }


class ColorBlobDetector:
    """Detects coloured objects by HSV thresholding + connected components."""

    def __init__(
        self,
        colors: tuple[str, ...] = ("red", "blue"),
        *,
        min_area: int = 60,
        max_components_per_color: int = 3,
        min_mask_side: int = 4,
    ) -> None:
        self.colors = tuple(c for c in colors if c in COLOR_RANGES)
        self.min_area = int(min_area)
        self.max_components_per_color = int(max_components_per_color)
        self.min_mask_side = int(min_mask_side)

    def detect(self, rgb: np.ndarray) -> list[Detection]:
        if rgb.ndim != 3 or rgb.shape[2] != 3:
            raise ValueError("expected RGB image with shape (H, W, 3)")
        detections: list[Detection] = []
        image_area = float(rgb.shape[0] * rgb.shape[1])
        for color in self.colors:
            try:
                mask = segment_color(rgb, color, min_area=self.min_area)
            except ValueError:
                continue
            if not mask.any():
                continue
            for comp in connected_components(mask, min_area=self.min_area)[: self.max_components_per_color]:
                x, y, w, h = comp.bbox
                if w < self.min_mask_side or h < self.min_mask_side:
                    continue
                score = float(min(1.0, comp.area / 400.0))
                detections.append(
                    Detection(
                        color=color,
                        centroid_px=comp.centroid,
                        bbox=comp.bbox,
                        area=comp.area,
                        mask=comp.mask,
                        score=score,
                    )
                )
        detections.sort(key=lambda d: d.area, reverse=True)
        # Guard against pathological masks covering almost the whole image
        return [d for d in detections if d.area <= 0.5 * image_area]
