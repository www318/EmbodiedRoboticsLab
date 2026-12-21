"""Model metadata, constants and index resolution for the MuJoCo tabletop scene."""

from __future__ import annotations

import os
import sys
from dataclasses import dataclass
from pathlib import Path

import mujoco
import numpy as np


def _find_assets_root() -> Path:
    """Locate the ``assets`` directory for both source-tree and wheel installations.

    Search order: ``ERL_ASSETS_DIR`` env var, the repository/package root next to the code
    (works for source checkouts and for wheels that bundle ``assets`` as a package), the
    interpreter prefix, and finally an upward search from the current working directory.
    """
    candidates: list[Path] = []
    env = os.environ.get("ERL_ASSETS_DIR")
    if env:
        candidates.append(Path(env).expanduser().resolve())
    pkg_root = Path(__file__).resolve().parents[2]
    candidates.append(pkg_root / "assets")
    candidates.append(pkg_root)
    candidates.append(Path(sys.prefix) / "assets")
    for parent in [Path.cwd(), *Path.cwd().parents]:
        candidates.append(parent / "assets")
    for cand in candidates:
        if (cand / "scenes" / "tabletop.xml").exists():
            return cand
    return pkg_root / "assets"


REPO_ROOT = Path(__file__).resolve().parents[2]
ASSETS_ROOT = _find_assets_root()
DEFAULT_SCENE_PATH = ASSETS_ROOT / "scenes" / "tabletop.xml"

ARM_JOINT_NAMES = ("joint1", "joint2", "joint3", "joint4", "joint5", "joint6", "joint7")
FINGER_JOINT_NAMES = ("finger_joint1", "finger_joint2")
FINGER_BODIES = ("left_finger", "right_finger")
GRIPPER_OPEN = 0.04
GRIPPER_MAX_CTRL = 255.0
#: Distance along the hand +z axis from the hand frame origin to the finger pinch centre.
HAND_TO_EE = 0.1029
#: EE tool orientation for a top-down grasp: tool z points down (-world z), fingers close along y.
TOP_DOWN_QUAT = np.array([0.0, 1.0, 0.0, 0.0])  # 180 deg about x (wxyz)

#: Retracted, collision-free home posture (all joints inside limits, tool pointing down).
HOME_Q = np.array([0.0, -0.9, 0.0, -1.9, 0.0, 1.0, -0.785])

SCENE_OBJECTS = ("red_cube", "blue_cube", "obstacle", "right_bin", "left_bin")
CAMERA_IDS = ("rgbd", "overview")

# Tabletop geometry shared with the scene XML and the world model (metres).
TABLE_TOP_Z = 0.40
CUBE_HALF_SIZE = 0.02
BIN_CENTER = {
    "right_bin": np.array([0.55, -0.30, 0.40]),
    "left_bin": np.array([0.55, 0.30, 0.40]),
}
BIN_INNER_HALF = 0.072
BIN_WALL_TOP_Z = 0.40 + 0.064
OBSTACLE_POS = np.array([0.40, -0.02, 0.46])
OBSTACLE_HALF = np.array([0.022, 0.022, 0.06])


@dataclass(frozen=True)
class ModelIndex:
    """Cached ids and index mappings for a compiled tabletop model."""

    arm_qpos_adr: np.ndarray
    arm_dof_adr: np.ndarray
    finger_qpos_adr: np.ndarray
    finger_dof_adr: np.ndarray
    gripper_actuator: int
    arm_actuators: np.ndarray
    arm_joint_low: np.ndarray
    arm_joint_high: np.ndarray
    torque_limit: np.ndarray
    hand_body: int
    finger_geoms: tuple[int, ...]
    arm_geoms: tuple[int, ...]  # geoms belonging to robot bodies other than fingers
    object_geoms: dict[str, tuple[int, ...]]
    free_qpos_adr: dict[str, int]
    camera_ids: dict[str, int]
    robot_base_geom: tuple[int, ...]


def _name(model: mujoco.MjModel, obj: mujoco.mjtObj, idx: int) -> str:
    return mujoco.mj_id2name(model, obj, idx) or ""


def resolve_index(model: mujoco.MjModel) -> ModelIndex:
    arm_qpos, arm_dof, finger_qpos, finger_dof = [], [], [], []
    for name in ARM_JOINT_NAMES:
        jid = mujoco.mj_name2id(model, mujoco.mjtObj.mjOBJ_JOINT, name)
        if jid < 0:
            raise ValueError(f"scene is missing robot joint '{name}'")
        arm_qpos.append(int(model.jnt_qposadr[jid]))
        arm_dof.append(int(model.jnt_dofadr[jid]))
    for name in FINGER_JOINT_NAMES:
        jid = mujoco.mj_name2id(model, mujoco.mjtObj.mjOBJ_JOINT, name)
        finger_qpos.append(int(model.jnt_qposadr[jid]))
        finger_dof.append(int(model.jnt_dofadr[jid]))

    arm_actuators = np.array(
        [mujoco.mj_name2id(model, mujoco.mjtObj.mjOBJ_ACTUATOR, f"actuator{i}") for i in range(1, 8)]
    )
    gripper_actuator = mujoco.mj_name2id(model, mujoco.mjtObj.mjOBJ_ACTUATOR, "actuator8")
    if gripper_actuator < 0 or np.any(arm_actuators < 0):
        raise ValueError("scene is missing Panda actuators")

    low = np.array([model.jnt_range[mujoco.mj_name2id(model, mujoco.mjtObj.mjOBJ_JOINT, n)][0] for n in ARM_JOINT_NAMES])
    high = np.array([model.jnt_range[mujoco.mj_name2id(model, mujoco.mjtObj.mjOBJ_JOINT, n)][1] for n in ARM_JOINT_NAMES])
    torque_limit = np.array([model.actuator_ctrlrange[a][1] for a in arm_actuators])

    hand_body = mujoco.mj_name2id(model, mujoco.mjtObj.mjOBJ_BODY, "hand")
    finger_bodies = {mujoco.mj_name2id(model, mujoco.mjtObj.mjOBJ_BODY, n) for n in FINGER_BODIES}
    robot_bodies = set()
    for b in range(model.nbody):
        name = _name(model, mujoco.mjtObj.mjOBJ_BODY, b)
        if name.startswith("link") or name in ("hand", *FINGER_BODIES):
            robot_bodies.add(b)

    arm_geoms, finger_geoms = [], []
    for g in range(model.ngeom):
        body = int(model.geom_bodyid[g])
        if body in finger_bodies and model.geom_contype[g] != 0:
            finger_geoms.append(g)
        elif body in robot_bodies and body not in finger_bodies and model.geom_contype[g] != 0:
            arm_geoms.append(g)

    object_geoms: dict[str, tuple[int, ...]] = {}
    for name in SCENE_OBJECTS:
        bid = mujoco.mj_name2id(model, mujoco.mjtObj.mjOBJ_BODY, name)
        if bid < 0:
            continue
        object_geoms[name] = tuple(int(g) for g in range(model.ngeom) if int(model.geom_bodyid[g]) == bid)

    free_qpos_adr: dict[str, int] = {}
    for name in ("red_cube", "blue_cube"):
        jid = mujoco.mj_name2id(model, mujoco.mjtObj.mjOBJ_JOINT, f"{name}_free")
        if jid >= 0:
            free_qpos_adr[name] = int(model.jnt_qposadr[jid])

    camera_ids = {
        name: int(mujoco.mj_name2id(model, mujoco.mjtObj.mjOBJ_CAMERA, name)) for name in CAMERA_IDS
    }

    return ModelIndex(
        arm_qpos_adr=np.array(arm_qpos),
        arm_dof_adr=np.array(arm_dof),
        finger_qpos_adr=np.array(finger_qpos),
        finger_dof_adr=np.array(finger_dof),
        gripper_actuator=int(gripper_actuator),
        arm_actuators=arm_actuators,
        arm_joint_low=low,
        arm_joint_high=high,
        torque_limit=torque_limit,
        hand_body=int(hand_body),
        finger_geoms=tuple(finger_geoms),
        arm_geoms=tuple(arm_geoms),
        object_geoms=object_geoms,
        free_qpos_adr=free_qpos_adr,
        camera_ids=camera_ids,
        robot_base_geom=(),
    )
