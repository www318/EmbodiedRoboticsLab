"""MuJoCo implementation exports (lazy to avoid import cycles with environments)."""

from __future__ import annotations

from typing import Any

__all__ = ["MuJoCoBackend", "MuJoCoCollisionWorld", "MuJoCoKinematics"]


def __getattr__(name: str) -> Any:
    if name == "MuJoCoBackend":
        from simulation.mujoco_backend.backend import MuJoCoBackend

        return MuJoCoBackend
    if name == "MuJoCoCollisionWorld":
        from simulation.mujoco_backend.collision_world import MuJoCoCollisionWorld

        return MuJoCoCollisionWorld
    if name == "MuJoCoKinematics":
        from simulation.mujoco_backend.kinematics import MuJoCoKinematics

        return MuJoCoKinematics
    raise AttributeError(f"module {__name__!r} has no attribute {name!r}")
