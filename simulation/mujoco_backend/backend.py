"""MuJoCo implementation of the simulation backend.

Threading model: the MuJoCo model/data pair (and the offscreen renderer) is owned by a single
engine thread. Other threads interact through ``apply_control`` / snapshot reads which are
guarded by a re-entrant lock, so no thread ever mutates the physics state concurrently.
"""

from __future__ import annotations

import threading
from typing import Any

import mujoco
import numpy as np

from robotics.core.errors import SimulationError
from robotics.core.interfaces import REQUIRED_BACKEND_METHODS, validate_backend
from robotics.core.types import (
    CameraFrame,
    CameraIntrinsics,
    ControlCommand,
    GripperState,
    JointState,
    Pose,
    RobotState,
)
from robotics.geometry import quaternion as quat
from simulation.environments.tabletop import TabletopEnvironment, TabletopLayout
from simulation.mujoco_backend.model import (
    ARM_JOINT_NAMES,
    DEFAULT_SCENE_PATH,
    FINGER_BODIES,
    GRIPPER_MAX_CTRL,
    GRIPPER_OPEN,
    HAND_TO_EE,
    HOME_Q,
    ModelIndex,
    resolve_index,
)


class MuJoCoBackend:
    """Physics + rendering backend for the tabletop manipulation scene."""

    def __init__(
        self,
        scene_path: str | None = None,
        *,
        width: int = 640,
        height: int = 480,
        randomize: bool = False,
        obstacle: bool = True,
        env: TabletopEnvironment | None = None,
    ) -> None:
        self.scene_path = str(scene_path) if scene_path is not None else str(DEFAULT_SCENE_PATH)
        self.width = int(width)
        self.height = int(height)
        self.env = env or TabletopEnvironment(randomize=randomize, obstacle=obstacle)
        self._lock = threading.RLock()
        self.model: mujoco.MjModel | None = None
        self.data: mujoco.MjData | None = None
        self.index: ModelIndex | None = None
        self._renderer: mujoco.Renderer | None = None
        self._command: np.ndarray | None = None  # last applied torque vector (7) + gripper opening
        self._gripper_opening = 1.0  # normalised gripper setpoint [0, 1]
        self._initialized = False
        self._closed = False
        self._timestep = 0.002
        self.layout: TabletopLayout | None = None
        self.seed: int | None = None
        self._step_count = 0

    # ------------------------------------------------------------------ lifecycle
    def initialize(self) -> None:
        with self._lock:
            if self._initialized and not self._closed:
                return
            validate_backend(self, REQUIRED_BACKEND_METHODS)
            try:
                self.model = mujoco.MjModel.from_xml_path(self.scene_path)
            except Exception as exc:  # pragma: no cover - defensive
                raise SimulationError(f"failed to load scene '{self.scene_path}': {exc}") from exc
            self.data = mujoco.MjData(self.model)
            self.index = resolve_index(self.model)
            self._timestep = float(self.model.opt.timestep)
            self.model.vis.global_.offwidth = max(int(self.model.vis.global_.offwidth), self.width)
            self.model.vis.global_.offheight = max(int(self.model.vis.global_.offheight), self.height)
            self._renderer = mujoco.Renderer(self.model, self.height, self.width)
            self._closed = False
            self._initialized = True
            self.reset(seed=None)

    def reset(self, seed: int | None = None) -> None:
        with self._lock:
            self._require_ready()
            assert self.model is not None and self.data is not None and self.index is not None
            model, data, idx = self.model, self.data, self.index
            mujoco.mj_resetData(model, data)
            self._step_count = 0
            self.seed = seed
            # Robot initial posture
            data.qpos[idx.arm_qpos_adr] = HOME_Q
            data.qpos[idx.finger_qpos_adr] = GRIPPER_OPEN
            data.ctrl[idx.arm_actuators] = 0.0
            self._gripper_opening = 1.0
            data.ctrl[idx.gripper_actuator] = GRIPPER_MAX_CTRL
            data.qvel[:] = 0.0

            # Object layout: fixed scene when seed is None and randomize disabled, else sampled
            use_random = self.env.randomize or seed is not None
            self.layout = self.env.sample(seed if use_random else None)
            self._apply_layout(self.layout)
            # Let objects settle under gravity while the arm is held by gravity compensation
            self._command = None
            settle_steps = int(round(0.15 / self._timestep))
            for _ in range(settle_steps):
                self.step()
            # Zero residual velocities (settling is complete) and restart the clock
            data.qvel[:] = 0.0
            data.time = 0.0
            self._step_count = 0
            self._command = None
            mujoco.mj_forward(model, data)

    def close(self) -> None:
        with self._lock:
            if self._renderer is not None:
                self._renderer.close()
                self._renderer = None
            self._closed = True
            self._initialized = False

    # ------------------------------------------------------------------ stepping
    def step(self) -> None:
        with self._lock:
            self._require_ready()
            assert self.model is not None and self.data is not None and self.index is not None
            model, data, idx = self.model, self.data, self.index
            if self._command is None:
                # Hold the arm where it is using gravity compensation only
                mujoco.mj_forward(model, data)
                bias = data.qfrc_bias[idx.arm_dof_adr]
                data.ctrl[idx.arm_actuators] = np.clip(bias, -idx.torque_limit, idx.torque_limit)
                data.ctrl[idx.gripper_actuator] = self._gripper_opening * GRIPPER_MAX_CTRL
            mujoco.mj_step(model, data)
            self._step_count += 1
            if not np.all(np.isfinite(data.qpos[:9])):
                raise SimulationError("simulation diverged (non-finite robot state)", code="SIM_DIVERGED")

    def step_n(self, n: int) -> None:
        for _ in range(int(n)):
            self.step()

    def apply_control(self, command: ControlCommand) -> None:
        with self._lock:
            self._require_ready()
            assert self.data is not None and self.index is not None
            if command.mode != "torque":
                raise SimulationError(
                    f"MuJoCo backend accepts 'torque' commands (7 arm torques + gripper opening), got '{command.mode}'",
                    code="UNSUPPORTED_COMMAND_MODE",
                )
            values = np.asarray(command.values, dtype=np.float64).reshape(-1)
            if values.shape[0] != 8:
                raise SimulationError("torque command must have 8 elements (7 arm + 1 gripper)", code="BAD_COMMAND")
            arm_tau = np.clip(values[:7], -self.index.torque_limit, self.index.torque_limit)
            gripper = float(np.clip(values[7], 0.0, 1.0))
            self._command = np.concatenate([arm_tau, [gripper]])
            self._gripper_opening = gripper
            self.data.ctrl[self.index.arm_actuators] = arm_tau
            self.data.ctrl[self.index.gripper_actuator] = gripper * GRIPPER_MAX_CTRL

    def set_gripper_opening(self, normalized: float) -> None:
        """Set the gripper setpoint (0 = closed, 1 = fully open) independently of the arm command."""
        with self._lock:
            self._require_ready()
            assert self.data is not None and self.index is not None
            g = float(np.clip(normalized, 0.0, 1.0))
            self._gripper_opening = g
            if self._command is not None:
                self._command[7] = g
            self.data.ctrl[self.index.gripper_actuator] = g * GRIPPER_MAX_CTRL

    # ------------------------------------------------------------------ queries
    def get_time(self) -> float:
        with self._lock:
            self._require_ready()
            return float(self.data.time)

    def get_robot_state(self) -> RobotState:
        with self._lock:
            self._require_ready()
            assert self.model is not None and self.data is not None and self.index is not None
            d, idx = self.data, self.index
            q = d.qpos[idx.arm_qpos_adr].copy()
            qd = d.qvel[idx.arm_dof_adr].copy()
            tau = d.actuator_force[idx.arm_actuators].copy()
            opening = float(np.mean(d.qpos[idx.finger_qpos_adr]))
            finger_effort = float(np.sum(np.abs(d.actuator_force[idx.gripper_actuator])))
            joints = JointState(position=q, velocity=qd, effort=tau, timestamp=float(d.time), names=ARM_JOINT_NAMES)
            gripper = GripperState(
                opening=opening,
                max_opening=GRIPPER_OPEN,
                effort=finger_effort,
                is_grasping=self._gripper_in_contact(),
                timestamp=float(d.time),
            )
            return RobotState(
                timestamp=float(d.time),
                joints=joints,
                gripper=gripper,
                end_effector_pose=self.end_effector_pose(),
                base_frame="robot_base",
                mode="running",
            )

    def end_effector_pose(self, data: mujoco.MjData | None = None) -> Pose:
        """Pinch-centre pose of the gripper in the world (== robot base) frame."""
        with self._lock:
            self._require_ready()
            assert self.model is not None and self.index is not None
            d = self.data if data is None else data
            bid = self.index.hand_body
            R = d.xmat[bid].reshape(3, 3)
            p = d.xpos[bid] + R @ np.array([0.0, 0.0, HAND_TO_EE])
            return Pose(position=p.copy(), quaternion=quat.quat_from_matrix(R), frame_id="world",
                        timestamp=float(d.time))

    def body_pose(self, body_name: str) -> Pose:
        """Ground-truth pose of a body in the world frame (for oracle debugging and verification)."""
        with self._lock:
            self._require_ready()
            assert self.model is not None and self.data is not None
            bid = mujoco.mj_name2id(self.model, mujoco.mjtObj.mjOBJ_BODY, body_name)
            if bid < 0:
                raise SimulationError(f"unknown body '{body_name}'", code="UNKNOWN_BODY")
            d = self.data
            return Pose(
                position=d.xpos[bid].copy(),
                quaternion=quat.quat_from_matrix(d.xmat[bid].reshape(3, 3)),
                frame_id="world",
                timestamp=float(d.time),
            )

    def body_position(self, body_name: str) -> np.ndarray:
        return self.body_pose(body_name).position

    def object_pose(self, body_name: str) -> Pose:
        return self.body_pose(body_name)

    def contacts(self) -> list[dict[str, Any]]:
        with self._lock:
            self._require_ready()
            assert self.model is not None and self.data is not None and self.index is not None
            m, d = self.model, self.data
            ncon = int(d.ncon)
            out = []
            if ncon == 0:
                return out
            forces = np.zeros(6)
            for i in range(ncon):
                c = d.contact[i]
                mujoco.mj_contactForce(m, d, i, forces)
                g1, g2 = int(c.geom1), int(c.geom2)
                out.append(
                    {
                        "geom1": mujoco.mj_id2name(m, mujoco.mjtObj.mjOBJ_GEOM, g1) or str(g1),
                        "geom2": mujoco.mj_id2name(m, mujoco.mjtObj.mjOBJ_GEOM, g2) or str(g2),
                        "body1": mujoco.mj_id2name(m, mujoco.mjtObj.mjOBJ_BODY, int(m.geom_bodyid[g1])) or "",
                        "body2": mujoco.mj_id2name(m, mujoco.mjtObj.mjOBJ_BODY, int(m.geom_bodyid[g2])) or "",
                        "force": float(np.linalg.norm(forces[:3])),
                        "normal": forces[:3].copy(),
                    }
                )
            return out

    def finger_contact(self, body_name: str) -> bool:
        """True if either finger is in contact with a geom belonging to ``body_name``."""
        with self._lock:
            self._require_ready()
            assert self.model is not None and self.data is not None
            m, d = self.model, self.data
            finger_bodies = {mujoco.mj_name2id(m, mujoco.mjtObj.mjOBJ_BODY, n) for n in FINGER_BODIES}
            target = mujoco.mj_name2id(m, mujoco.mjtObj.mjOBJ_BODY, body_name)
            if target < 0:
                return False
            for i in range(int(d.ncon)):
                b1 = int(m.geom_bodyid[d.contact[i].geom1])
                b2 = int(m.geom_bodyid[d.contact[i].geom2])
                if (b1 in finger_bodies and b2 == target) or (b2 in finger_bodies and b1 == target):
                    return True
            return False

    def get_qpos(self) -> np.ndarray:
        with self._lock:
            self._require_ready()
            return self.data.qpos.copy()

    def get_qvel(self) -> np.ndarray:
        with self._lock:
            self._require_ready()
            return self.data.qvel.copy()

    @property
    def joint_limits(self) -> tuple[np.ndarray, np.ndarray]:
        self._require_ready()
        assert self.index is not None
        return self.index.arm_joint_low.copy(), self.index.arm_joint_high.copy()

    @property
    def timestep(self) -> float:
        return self._timestep

    # ------------------------------------------------------------------ cameras
    def capture_camera(self, camera_id: str) -> CameraFrame:
        with self._lock:
            self._require_ready()
            assert self.model is not None and self.data is not None and self.index is not None
            if self._renderer is None:
                raise SimulationError("renderer is not available", code="RENDERER_UNAVAILABLE")
            if camera_id not in self.index.camera_ids:
                raise SimulationError(f"unknown camera '{camera_id}'", code="UNKNOWN_CAMERA")
            m, d = self.model, self.data
            cid = self.index.camera_ids[camera_id]
            # RGB
            self._renderer.disable_depth_rendering()
            self._renderer.update_scene(d, camera=camera_id)
            rgb = self._renderer.render().copy()
            # Depth (z-depth in metres along the camera viewing axis)
            self._renderer.enable_depth_rendering()
            self._renderer.update_scene(d, camera=camera_id)
            depth = self._renderer.render().astype(np.float32).copy()
            self._renderer.disable_depth_rendering()

            intrinsics = CameraIntrinsics.from_fov(self.width, self.height, float(m.cam_fovy[cid]))
            cam_pos = d.cam_xpos[cid].copy()
            R_cam = d.cam_xmat[cid].reshape(3, 3).copy()
            # MuJoCo camera looks along -z with +y up; optical frame: +z forward, +x right, +y down.
            R_opt = R_cam @ np.diag([1.0, -1.0, -1.0])
            pose = Pose(
                position=cam_pos,
                quaternion=quat.quat_from_matrix(R_opt),
                frame_id="world",
                timestamp=float(d.time),
            )
            return CameraFrame(
                camera_id=camera_id,
                timestamp=float(d.time),
                rgb=rgb,
                depth=depth,
                intrinsics=intrinsics,
                camera_pose=pose,
                frame_id="camera_optical",
                metadata={"znear": float(m.vis.map.znear), "zfar": float(m.vis.map.zfar)},
            )

    # ------------------------------------------------------------------ helpers
    def _apply_layout(self, layout: TabletopLayout) -> None:
        assert self.model is not None and self.data is not None and self.index is not None
        d, idx = self.data, self.index
        for name, pos in layout.cube_positions.items():
            adr = idx.free_qpos_adr[name]
            d.qpos[adr : adr + 3] = pos
            d.qpos[adr + 3 : adr + 7] = [1.0, 0.0, 0.0, 0.0]
            d.qvel[:] = 0.0
        # Obstacle placement is static geometry: mirror layout in model.body_pos so planning sees it
        self._set_obstacle_enabled(bool(layout.obstacle))

    def _set_obstacle_enabled(self, enabled: bool) -> None:
        assert self.model is not None
        bid = mujoco.mj_name2id(self.model, mujoco.mjtObj.mjOBJ_BODY, "obstacle")
        if bid < 0:
            return
        if enabled:
            self.model.body_pos[bid] = [0.40, -0.02, 0.46]
        else:
            self.model.body_pos[bid] = [0.40, -0.02, -5.0]  # park far below the floor

    def _gripper_in_contact(self) -> bool:
        assert self.model is not None and self.data is not None
        m, d = self.model, self.data
        finger_bodies = {mujoco.mj_name2id(m, mujoco.mjtObj.mjOBJ_BODY, n) for n in FINGER_BODIES}
        for i in range(int(d.ncon)):
            b1 = int(m.geom_bodyid[d.contact[i].geom1])
            b2 = int(m.geom_bodyid[d.contact[i].geom2])
            if (b1 in finger_bodies) != (b2 in finger_bodies):
                other = b2 if b1 in finger_bodies else b1
                other_name = mujoco.mj_id2name(m, mujoco.mjtObj.mjOBJ_BODY, other) or ""
                if other_name not in ("hand", "link7", "link6"):
                    return True
        return False

    def _require_ready(self) -> None:
        if not self._initialized or self._closed or self.model is None or self.data is None:
            raise SimulationError("simulation backend is not initialized", code="NOT_INITIALIZED")

    # Context-manager sugar ---------------------------------------------------------
    def __enter__(self) -> MuJoCoBackend:
        self.initialize()
        return self

    def __exit__(self, *exc: Any) -> None:
        self.close()

    def grasp_contacts(self, target_body: str) -> dict[str, Any]:
        """Per-finger contact report against a target body (for two-finger grasp validation).

        Returns contact flags and summed normal forces for the left/right fingers on ``target_body``,
        plus any unintended non-target bodies contacted by either finger.
        """
        with self._lock:
            self._require_ready()
            assert self.model is not None and self.data is not None
            m, d = self.model, self.data
            left_id = mujoco.mj_name2id(m, mujoco.mjtObj.mjOBJ_BODY, "left_finger")
            right_id = mujoco.mj_name2id(m, mujoco.mjtObj.mjOBJ_BODY, "right_finger")
            target_id = mujoco.mj_name2id(m, mujoco.mjtObj.mjOBJ_BODY, target_body)
            report: dict[str, Any] = {
                "target": target_body,
                "left_contact": False,
                "right_contact": False,
                "left_force": 0.0,
                "right_force": 0.0,
                "left_points": 0,
                "right_points": 0,
                "other_contacts": [],
            }
            if target_id < 0:
                return report
            finger_ids = {left_id, right_id}
            forces = np.zeros(6)
            others: set[str] = set()
            for i in range(int(d.ncon)):
                c = d.contact[i]
                b1 = int(m.geom_bodyid[c.geom1])
                b2 = int(m.geom_bodyid[c.geom2])
                for finger_id, side in ((left_id, "left"), (right_id, "right")):
                    if finger_id not in (b1, b2):
                        continue
                    other = b2 if b1 == finger_id else b1
                    if other == target_id:
                        mujoco.mj_contactForce(m, d, i, forces)
                        report[f"{side}_contact"] = True
                        report[f"{side}_force"] += float(abs(forces[0]))
                        report[f"{side}_points"] += 1
                    elif other not in finger_ids:
                        other_name = mujoco.mj_id2name(m, mujoco.mjtObj.mjOBJ_BODY, other) or ""
                        if other_name not in ("hand",):
                            others.add(other_name)
            report["other_contacts"] = sorted(others)
            return report

    def bodies_in_contact(self, body_a: str, body_b: str) -> bool:
        """True if any geoms of ``body_a`` and ``body_b`` are in contact."""
        with self._lock:
            self._require_ready()
            assert self.model is not None and self.data is not None
            m, d = self.model, self.data
            a = mujoco.mj_name2id(m, mujoco.mjtObj.mjOBJ_BODY, body_a)
            b = mujoco.mj_name2id(m, mujoco.mjtObj.mjOBJ_BODY, body_b)
            if a < 0 or b < 0:
                return False
            for i in range(int(d.ncon)):
                c = d.contact[i]
                b1 = int(m.geom_bodyid[c.geom1])
                b2 = int(m.geom_bodyid[c.geom2])
                if (b1 == a and b2 == b) or (b1 == b and b2 == a):
                    return True
            return False

    def capabilities(self) -> frozenset[str]:
        return frozenset({"physics", "rgbd_camera", "rgb_camera", "gripper", "torque_control", "oracle_pose"})

    # Pose helpers used by tests/demo -------------------------------------------------
    def camera_pose(self, camera_id: str) -> Pose:
        with self._lock:
            self._require_ready()
            assert self.model is not None and self.data is not None and self.index is not None
            cid = self.index.camera_ids[camera_id]
            R_cam = self.data.cam_xmat[cid].reshape(3, 3).copy()
            R_opt = R_cam @ np.diag([1.0, -1.0, -1.0])
            return Pose(self.data.cam_xpos[cid].copy(), quat.quat_from_matrix(R_opt), "world",
                        float(self.data.time))
