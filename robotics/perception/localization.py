"""3D localisation and pose estimation of detected objects from RGB-D frames."""

from __future__ import annotations

from dataclasses import dataclass

import numpy as np

from robotics.core.types import CameraFrame, ObjectState
from robotics.geometry import quaternion as quat
from robotics.perception.camera import frame_to_world_points
from robotics.perception.detection import Detection

DEFAULT_COLOR_TO_OBJECT = {"red": "red_cube", "blue": "blue_cube"}


@dataclass
class LocalizationResult:
    object: ObjectState
    top_center: np.ndarray
    pixel_count: int
    valid_depth_ratio: float
    bbox: tuple[int, int, int, int]
    residual: float = 0.0
    centroid_px: np.ndarray | None = None


class ObjectLocalizer:
    """Estimates the 3D centre and yaw of a cube-like object from its colour-masked depth pixels.

    For a cube resting on a known table height, the visible top face is isolated from the
    point cloud (points within ``top_band`` of the highest points). The top-face centroid gives
    the object centre in x/y and the surface height gives z = top_z - size/2.
    """

    def __init__(
        self,
        *,
        cube_size: float = 0.04,
        top_band: float = 0.008,
        depth_min: float = 0.15,
        depth_max: float = 3.0,
        min_pixels: int = 25,
        color_to_object: dict[str, str] | None = None,
        category: str = "cube",
    ) -> None:
        self.cube_size = float(cube_size)
        self.top_band = float(top_band)
        self.depth_min = float(depth_min)
        self.depth_max = float(depth_max)
        self.min_pixels = int(min_pixels)
        self.color_to_object = dict(color_to_object or DEFAULT_COLOR_TO_OBJECT)
        self.category = category

    def localize(self, detection: Detection, frame: CameraFrame) -> LocalizationResult | None:
        mask = detection.mask
        vs, us = np.nonzero(mask)
        if vs.size < self.min_pixels:
            return None
        depths = frame.depth[vs, us].astype(np.float64)
        valid = np.isfinite(depths) & (depths > self.depth_min) & (depths < self.depth_max)
        valid_ratio = float(np.count_nonzero(valid)) / float(depths.size)
        if np.count_nonzero(valid) < self.min_pixels or valid_ratio < 0.5:
            return None

        pixels = np.stack([us[valid], vs[valid]], axis=1).astype(np.float64)
        points = frame_to_world_points(frame, pixels)  # (N, 3) world coordinates
        top_z = float(np.percentile(points[:, 2], 95.0))
        top_mask = points[:, 2] >= top_z - self.top_band
        top_points = points[top_mask]
        if top_points.shape[0] < 8:
            top_points = points
        center_xy = top_points[:, :2].mean(axis=0)
        center = np.array([center_xy[0], center_xy[1], top_z - self.cube_size / 2.0])

        # Orientation: principal axis of the top face in the XY plane (mod 90 deg for a square)
        xy = top_points[:, :2] - center_xy
        if xy.shape[0] >= 10:
            cov = np.cov(xy.T)
            eigvals, eigvecs = np.linalg.eigh(cov)
            axis = eigvecs[:, int(np.argmax(eigvals))]
            yaw = float(np.arctan2(axis[1], axis[0]))
        else:
            yaw = 0.0
        orientation = quat.from_euler(0.0, 0.0, yaw)

        # Residual: spread of top-face points around their centroid (should be ~ cube half size)
        spread = float(np.sqrt(np.mean(np.sum(xy**2, axis=1)))) if xy.size else 0.0
        residual = abs(spread - self.cube_size / np.sqrt(6.0))
        confidence = float(
            np.clip(0.5 * valid_ratio + 0.35 * min(1.0, top_points.shape[0] / 150.0) + 0.15 * (1.0 - min(1.0, residual / 0.05)), 0.0, 1.0)
        )
        object_id = self.color_to_object.get(detection.color, detection.color)
        state = ObjectState(
            object_id=object_id,
            category=self.category,
            position=center,
            orientation=orientation,
            color=detection.color,
            confidence=confidence,
            status="visible",
            size=np.array([self.cube_size, self.cube_size, self.cube_size]),
            timestamp=frame.timestamp,
            source="vision",
        )
        return LocalizationResult(
            object=state,
            top_center=np.array([center_xy[0], center_xy[1], top_z]),
            pixel_count=int(np.count_nonzero(valid)),
            valid_depth_ratio=valid_ratio,
            bbox=detection.bbox,
            residual=residual,
            centroid_px=np.asarray(detection.centroid_px, dtype=np.float64).copy(),
        )
