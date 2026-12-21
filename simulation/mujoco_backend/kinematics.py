"""MuJoCo-backed kinematics and dynamics provider.

Implements the backend-agnostic ``KinematicsModel`` protocol so algorithm modules
(IK, control, planning) never touch MuJoCo objects directly.
"""

from __future__ import annotations

import threading

import mujoco
import numpy as np

from robotics.core.types import Pose
from robotics.geometry import quaternion as quat
from simulation.mujoco_backend.model import (
    ARM_JOINT_NAMES,
    DEFAULT_SCENE_PATH,
    GRIPPER_OPEN,
    HAND_TO_EE,
    ModelIndex,
    resolve_index,
)


class MuJoCoKinematics:
    def __init__(self, scene_path: str | None = None) -> None:
        self.scene_path = str(scene_path) if scene_path is not None else str(DEFAULT_SCENE_PATH)
        self._model = mujoco.MjModel.from_xml_path(self.scene_path)
        self._data = mujoco.MjData(self._model)
        self._index: ModelIndex = resolve_index(self._model)
        self._lock = threading.RLock()
        self.dof = 7
        self.joint_names = ARM_JOINT_NAMES
        self.joint_low = self._index.arm_joint_low.copy()
        self.joint_high = self._index.arm_joint_high.copy()
        self.torque_limit = self._index.torque_limit.copy()

    # ------------------------------------------------------------------ state setup
    def _set_arm(self, q: np.ndarray, qd: np.ndarray | None = None, qdd: np.ndarray | None = None) -> None:
        q = np.asarray(q, dtype=np.float64).reshape(7)
        m, d, idx = self._model, self._data, self._index
        d.qpos[:] = m.qpos0
        d.qvel[:] = 0.0
        d.qacc[:] = 0.0
        d.qpos[idx.arm_qpos_adr] = q
        d.qpos[idx.finger_qpos_adr] = GRIPPER_OPEN
        if qd is not None:
            d.qvel[idx.arm_dof_adr] = np.asarray(qd, dtype=np.float64).reshape(7)
        if qdd is not None:
            d.qacc[idx.arm_dof_adr] = np.asarray(qdd, dtype=np.float64).reshape(7)

    def _forward_kinematics_only(self) -> None:
        mujoco.mj_kinematics(self._model, self._data)
        mujoco.mj_comPos(self._model, self._data)

    # ------------------------------------------------------------------ kinematics
    def forward(self, q: np.ndarray) -> Pose:
        """End-effector (pinch centre) pose in the robot base frame."""
        with self._lock:
            self._set_arm(q)
            mujoco.mj_kinematics(self._model, self._data)
            bid = self._index.hand_body
            d = self._data
            R = d.xmat[bid].reshape(3, 3)
            p = d.xpos[bid] + R @ np.array([0.0, 0.0, HAND_TO_EE])
            return Pose(position=p.copy(), quaternion=quat.quat_from_matrix(R), frame_id="robot_base", timestamp=0.0)

    def jacobian(self, q: np.ndarray) -> np.ndarray:
        """Geometric Jacobian (6, 7) at the pinch centre, ordered [linear; angular], world-aligned."""
        with self._lock:
            self._set_arm(q)
            self._forward_kinematics_only()
            d, idx = self._data, self._index
            bid = idx.hand_body
            R = d.xmat[bid].reshape(3, 3)
            point = d.xpos[bid] + R @ np.array([0.0, 0.0, HAND_TO_EE])
            jacp = np.zeros((3, self._model.nv))
            jacr = np.zeros((3, self._model.nv))
            mujoco.mj_jac(self._model, d, jacp, jacr, point, bid)
            J = np.vstack([jacp[:, idx.arm_dof_adr], jacr[:, idx.arm_dof_adr]])
            return J

    def body_pose(self, q: np.ndarray, body_name: str) -> Pose:
        with self._lock:
            self._set_arm(q)
            mujoco.mj_kinematics(self._model, self._data)
            bid = mujoco.mj_name2id(self._model, mujoco.mjtObj.mjOBJ_BODY, body_name)
            if bid < 0:
                raise ValueError(f"unknown body '{body_name}'")
            d = self._data
            R = d.xmat[bid].reshape(3, 3)
            return Pose(d.xpos[bid].copy(), quat.quat_from_matrix(R), "robot_base", 0.0)

    # ------------------------------------------------------------------ dynamics
    def mass_matrix(self, q: np.ndarray) -> np.ndarray:
        with self._lock:
            self._set_arm(q)
            mujoco.mj_kinematics(self._model, self._data)
            mujoco.mj_comPos(self._model, self._data)
            mujoco.mj_crb(self._model, self._data)
            mujoco.mj_makeM(self._model, self._data)
            M_full = np.zeros((self._model.nv, self._model.nv))
            mujoco.mj_fullM(self._model, M_full, self._data.qM)
            idx = self._index
            return M_full[np.ix_(idx.arm_dof_adr, idx.arm_dof_adr)]

    def gravity(self, q: np.ndarray) -> np.ndarray:
        """Generalised gravity torque at q (zero velocity)."""
        with self._lock:
            self._set_arm(q)
            mujoco.mj_forward(self._model, self._data)
            return self._data.qfrc_bias[self._index.arm_dof_adr].copy()

    def inverse_dynamics(self, q: np.ndarray, qd: np.ndarray, qdd: np.ndarray) -> np.ndarray:
        """M(q) qdd + C(q, qd) qd + g(q) excluding the gripper/objects."""
        with self._lock:
            self._set_arm(q)
            idx = self._index
            self._data.qvel[idx.arm_dof_adr] = np.asarray(qd, dtype=np.float64).reshape(7)
            self._data.qacc[idx.arm_dof_adr] = np.asarray(qdd, dtype=np.float64).reshape(7)
            mujoco.mj_inverse(self._model, self._data)
            return self._data.qfrc_inverse[idx.arm_dof_adr].copy()
