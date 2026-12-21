"""Rigid-body transformations SE(3) built on rotation matrices."""

from __future__ import annotations

from dataclasses import dataclass

import numpy as np

from robotics.core.types import Pose, Transform
from robotics.geometry import quaternion as quat
from robotics.geometry.rotation import skew, so3_exp, so3_log


@dataclass
class SE3:
    """Rigid transform p_A = R @ p_B + t."""

    rotation: np.ndarray
    translation: np.ndarray

    def __post_init__(self) -> None:
        self.rotation = np.asarray(self.rotation, dtype=np.float64).reshape(3, 3)
        self.translation = np.asarray(self.translation, dtype=np.float64).reshape(3)

    @classmethod
    def identity(cls) -> SE3:
        return cls(np.eye(3), np.zeros(3))

    @classmethod
    def from_pose(cls, pose: Pose) -> SE3:
        return cls(quat.quat_to_matrix(pose.quaternion), pose.position)

    @classmethod
    def from_transform(cls, transform: Transform) -> SE3:
        return cls(quat.quat_to_matrix(transform.quaternion), transform.position)

    @classmethod
    def from_matrix(cls, T: np.ndarray) -> SE3:
        T = np.asarray(T, dtype=np.float64)
        if T.shape != (4, 4):
            raise ValueError("SE3 matrix must be 4x4")
        return cls(T[:3, :3], T[:3, 3])

    def matrix(self) -> np.ndarray:
        T = np.eye(4)
        T[:3, :3] = self.rotation
        T[:3, 3] = self.translation
        return T

    def to_pose(self, frame_id: str = "world", timestamp: float = 0.0) -> Pose:
        return Pose(self.translation.copy(), quat.quat_from_matrix(self.rotation), frame_id, timestamp)

    def to_transform(
        self, parent_frame: str, child_frame: str, timestamp: float = 0.0
    ) -> Transform:
        return Transform(
            parent_frame=parent_frame,
            child_frame=child_frame,
            position=self.translation.copy(),
            quaternion=quat.quat_from_matrix(self.rotation),
            timestamp=timestamp,
        )

    def compose(self, other: SE3) -> SE3:
        """T_AB * T_BC = T_AC."""
        return SE3(self.rotation @ other.rotation, self.rotation @ other.translation + self.translation)

    def __matmul__(self, other: SE3) -> SE3:
        return self.compose(other)

    def inverse(self) -> SE3:
        R_t = self.rotation.T
        return SE3(R_t, -R_t @ self.translation)

    def apply(self, points: np.ndarray) -> np.ndarray:
        p = np.asarray(points, dtype=np.float64)
        if p.shape[-1] != 3:
            raise ValueError("points must have last dimension 3")
        return p @ self.rotation.T + self.translation

    def adjoint(self) -> np.ndarray:
        """6x6 adjoint matrix for twists ordered [omega, v]."""
        A = np.zeros((6, 6))
        A[:3, :3] = self.rotation
        A[3:, 3:] = self.rotation
        A[3:, :3] = skew(self.translation) @ self.rotation
        return A

    @staticmethod
    def exp(twist: np.ndarray) -> SE3:
        """Exponential map se(3) -> SE(3) for twist [omega, v] (v is not normalised by angle)."""
        twist = np.asarray(twist, dtype=np.float64).reshape(6)
        omega, v = twist[:3], twist[3:]
        theta = float(np.linalg.norm(omega))
        R = so3_exp(omega)
        if theta < 1e-9:
            return SE3(R, v.copy())
        V = (
            np.eye(3)
            + ((1.0 - np.cos(theta)) / theta**2) * skew(omega)
            + ((theta - np.sin(theta)) / theta**3) * (skew(omega) @ skew(omega))
        )
        return SE3(R, V @ v)

    def log(self) -> np.ndarray:
        omega = so3_log(self.rotation)
        theta = float(np.linalg.norm(omega))
        if theta < 1e-9:
            return np.concatenate([omega, self.translation])
        V_inv = (
            np.eye(3)
            - 0.5 * skew(omega)
            + (1.0 / theta**2 - (1.0 + np.cos(theta)) / (2.0 * theta * np.sin(theta)))
            * (skew(omega) @ skew(omega))
        )
        return np.concatenate([omega, V_inv @ self.translation])
