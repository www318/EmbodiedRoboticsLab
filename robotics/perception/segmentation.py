"""HSV colour segmentation utilities (OpenCV)."""

from __future__ import annotations

from dataclasses import dataclass

import cv2
import numpy as np

#: HSV thresholds in OpenCV units (H: 0-179, S/V: 0-255).
COLOR_RANGES: dict[str, list[tuple[tuple[int, int, int], tuple[int, int, int]]]] = {
    "red": [((0, 100, 60), (10, 255, 255)), ((170, 100, 60), (179, 255, 255))],
    "green": [((40, 80, 50), (85, 255, 255))],
    "blue": [((100, 110, 40), (130, 255, 255))],
    "yellow": [((20, 110, 80), (35, 255, 255))],
}


@dataclass
class ColorComponent:
    label: int
    area: int
    centroid: np.ndarray  # (x, y) in pixels
    bbox: tuple[int, int, int, int]  # x, y, w, h
    mask: np.ndarray  # uint8 binary mask for this component


def segment_color(rgb: np.ndarray, color: str, *, min_area: int = 40, morph_kernel: int = 3) -> np.ndarray:
    """Return a uint8 binary mask (0/255) of pixels matching a named colour."""
    if color not in COLOR_RANGES:
        raise ValueError(f"unsupported colour '{color}'; available: {sorted(COLOR_RANGES)}")
    hue = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    mask = np.zeros(rgb.shape[:2], dtype=np.uint8)
    for lo, hi in COLOR_RANGES[color]:
        lower = np.array(lo, dtype=np.uint8)
        upper = np.array(hi, dtype=np.uint8)
        mask |= cv2.inRange(hue, lower, upper)
    if morph_kernel > 0:
        kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (morph_kernel, morph_kernel))
        mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, kernel)
        mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, kernel)
    if int(np.count_nonzero(mask)) < min_area:
        return np.zeros_like(mask)
    return mask


def connected_components(mask: np.ndarray, min_area: int = 40) -> list[ColorComponent]:
    """Split a binary mask into connected components (8-connectivity)."""
    num, labels, stats, centroids = cv2.connectedComponentsWithStats(mask, connectivity=8)
    components: list[ColorComponent] = []
    for label in range(1, num):
        area = int(stats[label, cv2.CC_STAT_AREA])
        if area < min_area:
            continue
        x = int(stats[label, cv2.CC_STAT_LEFT])
        y = int(stats[label, cv2.CC_STAT_TOP])
        w = int(stats[label, cv2.CC_STAT_WIDTH])
        h = int(stats[label, cv2.CC_STAT_HEIGHT])
        comp_mask = np.where(labels == label, 255, 0).astype(np.uint8)
        components.append(
            ColorComponent(label=label, area=area, centroid=np.asarray(centroids[label], dtype=np.float64),
                           bbox=(x, y, w, h), mask=comp_mask)
        )
    components.sort(key=lambda c: c.area, reverse=True)
    return components
