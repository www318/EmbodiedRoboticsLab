"""Joint-space PD + gravity compensation controller producing torque commands."""

from __future__ import annotations

import numpy as np

from robotics.core.errors import JointLimitError
from robotics.core.interfaces import KinematicsModel
from robotics.core.types import ControlCommand, JointState, RobotState

#: Defaults tuned for the Franka Panda in the 500 Hz MuJoCo tabletop scene.
DEFAULT_KP = np.array([180.0, 180.0, 140.0, 100.0, 60.0, 45.0, 25.0])
DEFAULT_KD = np.array([24.0, 28.0, 22.0, 15.0, 8.0, 6.0, 4.0])


class JointController:
    """tau = Kp (q_des - q) + Kd (dq_des - dq) + g(q) + tau_ff, clipped to torque limits."""

    def __init__(
        self,
        model: KinematicsModel,
        kp: np.ndarray | None = None,
        kd: np.ndarray | None = None,
        *,
        gravity_compensation: bool = True,
        torque_limit: np.ndarray | None = None,
        joint_margin: float = 0.02,
    ) -> None:
        self.model = model
        self.dof = 7
        self.kp = np.asarray(DEFAULT_KP if kp is None else kp, dtype=np.float64).reshape(7)
        self.kd = np.asarray(DEFAULT_KD if kd is None else kd, dtype=np.float64).reshape(7)
        self.gravity_compensation = bool(gravity_compensation)
        limit = getattr(model, "torque_limit", None)
        self.torque_limit = (
            np.asarray(torque_limit if torque_limit is not None else limit, dtype=np.float64).reshape(7)
        )
        self.joint_margin = joint_margin
        self._low = np.asarray(model.joint_low, dtype=np.float64).reshape(7) + joint_margin
        self._high = np.asarray(model.joint_high, dtype=np.float64).reshape(7) - joint_margin
        self._gripper_target = 1.0  # normalised opening
        self.last_error = np.zeros(7)
        self.last_torque = np.zeros(7)
        self.saturated = False

    # ------------------------------------------------------------------ configuration
    def set_gains(self, kp: np.ndarray | None = None, kd: np.ndarray | None = None) -> None:
        if kp is not None:
            self.kp = np.asarray(kp, dtype=np.float64).reshape(7)
        if kd is not None:
            self.kd = np.asarray(kd, dtype=np.float64).reshape(7)

    def set_gripper_target(self, normalized: float) -> None:
        self._gripper_target = float(np.clip(normalized, 0.0, 1.0))

    @property
    def gripper_target(self) -> float:
        return self._gripper_target

    # ------------------------------------------------------------------ control
    def compute(
        self,
        state: RobotState | JointState,
        q_des: np.ndarray,
        qd_des: np.ndarray | None = None,
        *,
        tau_ff: np.ndarray | None = None,
        enforce_limits: bool = True,
    ) -> ControlCommand:
        joints = state.joints if isinstance(state, RobotState) else state
        q = joints.position
        qd = joints.velocity
        q_target = np.asarray(q_des, dtype=np.float64).reshape(7)
        if not np.all(np.isfinite(q_target)):
            raise JointLimitError("desired joint position contains non-finite values", code="NONFINITE_TARGET")
        if enforce_limits:
            clipped = np.clip(q_target, self._low, self._high)
            if np.any(np.abs(clipped - q_target) > 1e-9):
                q_target = clipped  # clamp + expose via `saturated`
                self.saturated = True
            else:
                self.saturated = False
        qd_target = np.zeros(7) if qd_des is None else np.asarray(qd_des, dtype=np.float64).reshape(7)
        error = q_target - q
        error_rate = qd_target - qd
        tau = self.kp * error + self.kd * error_rate
        if self.gravity_compensation:
            tau = tau + np.asarray(self.model.gravity(q), dtype=np.float64).reshape(7)
        if tau_ff is not None:
            tau = tau + np.asarray(tau_ff, dtype=np.float64).reshape(7)
        tau = np.clip(tau, -self.torque_limit, self.torque_limit)
        self.last_error = error
        self.last_torque = tau.copy()
        values = np.concatenate([tau, [self._gripper_target]])
        return ControlCommand(mode="torque", values=values, timestamp=joints.timestamp)

    def hold(self, state: RobotState | JointState) -> ControlCommand:
        joints = state.joints if isinstance(state, RobotState) else state
        return self.compute(state, joints.position.copy())
