"""Trajectory constraint checking and scaling."""

from __future__ import annotations

from dataclasses import dataclass

import numpy as np

from robotics.core.types import Trajectory


@dataclass
class LimitReport:
    ok: bool
    max_violation: float
    worst_joint: int
    worst_time: float

    def as_dict(self) -> dict:
        return {
            "ok": self.ok,
            "max_violation": self.max_violation,
            "worst_joint": self.worst_joint,
            "worst_time": self.worst_time,
        }


def _check(actual: np.ndarray, limit: np.ndarray, times: np.ndarray) -> LimitReport:
    if actual.size == 0:
        return LimitReport(True, 0.0, -1, 0.0)
    ratio = np.abs(actual) / limit.reshape(1, -1)
    idx = np.unravel_index(int(np.argmax(ratio)), ratio.shape)
    violation = float(ratio[idx] - 1.0)
    return LimitReport(ok=violation <= 1e-9, max_violation=max(0.0, violation), worst_joint=int(idx[1]),
                       worst_time=float(times[idx[0]]))


def check_velocity_limits(trajectory: Trajectory, max_velocity: np.ndarray) -> LimitReport:
    return _check(trajectory.velocities, np.asarray(max_velocity, dtype=np.float64), trajectory.times)


def check_acceleration_limits(trajectory: Trajectory, max_acceleration: np.ndarray) -> LimitReport:
    if trajectory.accelerations is None:
        return LimitReport(True, 0.0, -1, 0.0)
    return _check(trajectory.accelerations, np.asarray(max_acceleration, dtype=np.float64), trajectory.times)


def check_position_limits(trajectory: Trajectory, low: np.ndarray, high: np.ndarray) -> bool:
    low = np.asarray(low, dtype=np.float64).reshape(1, -1)
    high = np.asarray(high, dtype=np.float64).reshape(1, -1)
    return bool(np.all(trajectory.positions >= low - 1e-9) and np.all(trajectory.positions <= high + 1e-9))


def scale_time(trajectory: Trajectory, factor: float) -> Trajectory:
    """Stretch (factor > 1) or squeeze a trajectory in time; velocities scale by 1/factor."""
    if factor <= 0:
        raise ValueError("time scale factor must be positive")
    return Trajectory(
        times=trajectory.times * factor,
        positions=trajectory.positions.copy(),
        velocities=trajectory.velocities / factor,
        accelerations=None if trajectory.accelerations is None else trajectory.accelerations / factor**2,
        frame_id=trajectory.frame_id,
        joint_names=trajectory.joint_names,
    )
