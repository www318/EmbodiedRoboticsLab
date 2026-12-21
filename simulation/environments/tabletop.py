"""Tabletop scene layout: fixed and seeded-random object placement."""

from __future__ import annotations

from dataclasses import dataclass, field

import numpy as np

from simulation.mujoco_backend.model import (
    BIN_CENTER,
    BIN_INNER_HALF,
    BIN_WALL_TOP_Z,
    OBSTACLE_HALF,
    OBSTACLE_POS,
    TABLE_TOP_Z,
)

#: Cubes are spawned with their bottom this far above the table, then allowed to settle.
CUBE_SPAWN_CLEARANCE = 0.002
CUBE_HALF = 0.02
#: Sampled cube centres stay inside this tabletop region (clear of both bins and the obstacle).
# Verified reachable + collision-free grasp envelope of the Panda in this scene.
SAMPLE_X_RANGE = (0.50, 0.62)
SAMPLE_Y_RANGE = (-0.18, 0.18)
MIN_CUBE_SEPARATION = 0.09
#: Top surface of the bin floor (bin body origin at z=0.40 + 0.008 floor thickness).
BIN_FLOOR_TOP_Z = 0.408

#: Static scene description shared with the world model / skills (metres, robot base frame).
BIN_SPECS: dict[str, dict] = {
    "right_bin": {
        "center": BIN_CENTER["right_bin"].copy(),
        "inner_half": BIN_INNER_HALF,
        "floor_top_z": BIN_FLOOR_TOP_Z,
        "wall_top_z": BIN_WALL_TOP_Z,
    },
    "left_bin": {
        "center": BIN_CENTER["left_bin"].copy(),
        "inner_half": BIN_INNER_HALF,
        "floor_top_z": BIN_FLOOR_TOP_Z,
        "wall_top_z": BIN_WALL_TOP_Z,
    },
}

SCENE_CATALOG: dict = {
    "scene_id": "tabletop",
    "table_top_z": TABLE_TOP_Z,
    "cube_size": 2 * CUBE_HALF,
    "objects": {
        "red_cube": {"category": "cube", "color": "red"},
        "blue_cube": {"category": "cube", "color": "blue"},
    },
    "bins": BIN_SPECS,
    "obstacles": {
        "obstacle": {"position": OBSTACLE_POS.copy(), "half_extents": OBSTACLE_HALF.copy()},
    },
}


@dataclass
class TabletopLayout:
    cube_positions: dict[str, np.ndarray] = field(default_factory=dict)
    obstacle: bool = True
    right_bin_pos: np.ndarray = field(default_factory=lambda: BIN_CENTER["right_bin"].copy())
    left_bin_pos: np.ndarray = field(default_factory=lambda: BIN_CENTER["left_bin"].copy())


class TabletopEnvironment:
    """Generates object layouts for the tabletop scene.

    ``seed=None`` returns the fixed canonical layout; an integer seed samples two cubes in
    the workspace with a minimum separation.
    """

    def __init__(self, randomize: bool = False, obstacle: bool = True) -> None:
        self.randomize = bool(randomize)
        self.obstacle = bool(obstacle)

    def default_layout(self) -> TabletopLayout:
        z = TABLE_TOP_Z + CUBE_HALF + CUBE_SPAWN_CLEARANCE
        return TabletopLayout(
            cube_positions={
                "red_cube": np.array([0.50, 0.08, z]),
                "blue_cube": np.array([0.46, -0.10, z]),
            },
            obstacle=self.obstacle,
        )

    def sample(self, seed: int | None = None) -> TabletopLayout:
        if seed is None or not (self.randomize or seed is not None):
            return self.default_layout()
        rng = np.random.default_rng(int(seed))
        z = TABLE_TOP_Z + CUBE_HALF + CUBE_SPAWN_CLEARANCE
        positions: dict[str, np.ndarray] = {}
        for name in ("red_cube", "blue_cube"):
            for _ in range(1000):
                x = float(rng.uniform(*SAMPLE_X_RANGE))
                y = float(rng.uniform(*SAMPLE_Y_RANGE))
                cand = np.array([x, y, z])
                if all(np.linalg.norm(cand[:2] - other[:2]) >= MIN_CUBE_SEPARATION for other in positions.values()):
                    positions[name] = cand
                    break
            else:  # pragma: no cover - practically unreachable
                raise RuntimeError("failed to sample non-overlapping cube layout")
        return TabletopLayout(cube_positions=positions, obstacle=self.obstacle)
