"""MuJoCo-backed collision queries for motion planning.

Collision checks run on a private ``MjModel``/``MjData`` pair (never the live simulation state)
using only kinematics + collision detection for speed. Environment objects are mirrored from a
``TabletopLayout`` via ``set_layout``.
"""

from __future__ import annotations

import threading

import mujoco
import numpy as np

from robotics.core.errors import SimulationError
from simulation.environments.tabletop import TabletopEnvironment, TabletopLayout
from simulation.mujoco_backend.model import (
    DEFAULT_SCENE_PATH,
    GRIPPER_OPEN,
    HAND_TO_EE,
    ModelIndex,
    resolve_index,
)


class MuJoCoCollisionWorld:
    """Implements the ``CollisionWorld`` protocol: ``colliding_pairs(q, opening)``."""

    dof = 7

    def __init__(self, scene_path: str | None = None, layout: TabletopLayout | None = None) -> None:
        self.scene_path = str(scene_path) if scene_path is not None else str(DEFAULT_SCENE_PATH)
        self._model = mujoco.MjModel.from_xml_path(self.scene_path)
        self._data = mujoco.MjData(self._model)
        self._index: ModelIndex = resolve_index(self._model)
        self._lock = threading.RLock()
        self._layout = layout or TabletopEnvironment().default_layout()
        self.robot_bodies: frozenset[str] = frozenset(
            ["link0", "link1", "link2", "link3", "link4", "link5", "link6", "link7", "hand",
             "left_finger", "right_finger"]
        )
        self.revision = 0
        self.set_layout(self._layout)

    def set_layout(self, layout: TabletopLayout) -> None:
        with self._lock:
            self._layout = layout
            m, d, idx = self._model, self._data, self._index
            for name, adr in idx.free_qpos_adr.items():
                pos = layout.cube_positions.get(name)
                if pos is None:
                    pos = TabletopEnvironment().default_layout().cube_positions[name]
                d.qpos[adr : adr + 3] = pos
                d.qpos[adr + 3 : adr + 7] = [1.0, 0.0, 0.0, 0.0]
            bid = mujoco.mj_name2id(m, mujoco.mjtObj.mjOBJ_BODY, "obstacle")
            if bid >= 0:
                m.body_pos[bid] = [0.40, -0.02, 0.46] if layout.obstacle else [0.40, -0.02, -5.0]
            self._base_finger_qpos = d.qpos.copy()
            self.revision += 1

    def set_cube_position(self, name: str, position: np.ndarray) -> None:
        """Move a (free) cube in the planning world, e.g. after it was placed or held."""
        with self._lock:
            adr = self._index.free_qpos_adr.get(name)
            if adr is None:
                raise SimulationError(f"unknown free-joint object '{name}'", code="UNKNOWN_OBJECT")
            self.revision += 1
            self._base_finger_qpos[adr : adr + 3] = np.asarray(position, dtype=np.float64).reshape(3)

    def colliding_pairs(self, q: np.ndarray, gripper_opening: float = GRIPPER_OPEN,
                        *, held_body: str | None = None) -> list[tuple[str, str]]:
        """Raw contacts involving the robot or its payload (body name pairs) at arm config q and gripper opening."""
        with self._lock:
            m, d, idx = self._model, self._data, self._index
            d.qpos[:] = self._base_finger_qpos
            d.qpos[idx.arm_qpos_adr] = np.asarray(q, dtype=np.float64).reshape(7)
            d.qpos[idx.finger_qpos_adr] = float(np.clip(gripper_opening, 0.0, 0.04))
            d.qvel[:] = 0.0
            if held_body is not None:
                adr = idx.free_qpos_adr.get(held_body)
                if adr is None:
                    raise SimulationError(f"Unknown payload {held_body}", code="UNKNOWN_OBJECT")
                # The top-down grasp centres the symmetric cube at the pinch point.
                # Only the private planning data moves, never the physical free joint.
                mujoco.mj_kinematics(m, d)
                hand = idx.hand_body
                axis = d.xmat[hand].reshape(3, 3)[:, 2]
                d.qpos[adr:adr + 3] = d.xpos[hand] + HAND_TO_EE * axis
                d.qpos[adr + 3:adr + 7] = d.xquat[hand]
            # Refresh geom transforms and broad-phase data before reading contacts.
            mujoco.mj_fwdPosition(m, d)
            pairs: set[tuple[str, str]] = set()
            for i in range(int(d.ncon)):
                c = d.contact[i]
                b1 = mujoco.mj_id2name(m, mujoco.mjtObj.mjOBJ_BODY, int(m.geom_bodyid[c.geom1])) or ""
                b2 = mujoco.mj_id2name(m, mujoco.mjtObj.mjOBJ_BODY, int(m.geom_bodyid[c.geom2])) or ""
                if b1 in self.robot_bodies or b2 in self.robot_bodies or held_body in (b1, b2):
                    pair = (b1, b2) if b1 <= b2 else (b2, b1)
                    pairs.add(pair)
            return sorted(pairs)

    def robot_clearance_ok(self, q: np.ndarray, opening: float = GRIPPER_OPEN) -> bool:
        with self._lock:
            return len(self.colliding_pairs(q, opening)) == 0
