"""Joint-space interpolation: linear, cubic and quintic polynomials.

All generators return a uniformly sampled ``Trajectory`` (default 100 Hz) with analytic
velocities. Static trajectories (q0 == q1) have zero velocity and duration ``min_duration``.
"""

from __future__ import annotations

import numpy as np

from robotics.core.errors import TrajectoryError
from robotics.core.types import Trajectory


def _validate(q0: np.ndarray, q1: np.ndarray, duration: float) -> tuple[np.ndarray, np.ndarray, float]:
    a = np.asarray(q0, dtype=np.float64).reshape(-1)
    b = np.asarray(q1, dtype=np.float64).reshape(-1)
    if a.shape != b.shape:
        raise TrajectoryError("q0 and q1 must have the same dimension", code="SHAPE_MISMATCH")
    if duration <= 0 or not np.isfinite(duration):
        raise TrajectoryError("duration must be positive and finite", code="BAD_DURATION")
    return a, b, float(duration)


def _sample_times(duration: float, sample_dt: float) -> np.ndarray:
    n = max(2, int(np.ceil(duration / sample_dt)) + 1)
    return np.linspace(0.0, duration, n)


def _constant(a: np.ndarray, duration: float, sample_dt: float) -> Trajectory:
    times = _sample_times(duration, sample_dt)
    n = times.size
    return Trajectory(
        times=times,
        positions=np.tile(a, (n, 1)),
        velocities=np.zeros((n, a.size)),
        accelerations=np.zeros((n, a.size)),
    )


def linear_interpolate(q0: np.ndarray, q1: np.ndarray, duration: float, sample_dt: float = 0.01) -> Trajectory:
    """Constant-velocity segment (discontinuous velocity at start/end)."""
    a, b, T = _validate(q0, q1, duration)
    times = _sample_times(T, sample_dt)
    s = times / T
    positions = a + s[:, None] * (b - a)
    v = (b - a) / T
    velocities = np.tile(v, (times.size, 1))
    return Trajectory(times=times, positions=positions, velocities=velocities,
                      accelerations=np.zeros_like(positions))


def cubic_interpolate(q0: np.ndarray, q1: np.ndarray, duration: float, sample_dt: float = 0.01) -> Trajectory:
    """Cubic Hermite: zero velocity at both ends (non-zero acceleration at ends)."""
    a, b, T = _validate(q0, q1, duration)
    if np.allclose(a, b):
        return _constant(a, T, sample_dt)
    times = _sample_times(T, sample_dt)
    s = times / T
    s2, s3 = s * s, s * s * s
    h = 3 * s2 - 2 * s3
    dh = (6 * s - 6 * s2) / T
    ddh = (6 - 12 * s) / T**2
    delta = b - a
    return Trajectory(
        times=times,
        positions=a + h[:, None] * delta,
        velocities=dh[:, None] * delta,
        accelerations=ddh[:, None] * delta,
    )


def quintic_interpolate(q0: np.ndarray, q1: np.ndarray, duration: float, sample_dt: float = 0.01) -> Trajectory:
    """Quintic polynomial: zero velocity and acceleration at both ends (minimum jerk)."""
    a, b, T = _validate(q0, q1, duration)
    if np.allclose(a, b):
        return _constant(a, T, sample_dt)
    times = _sample_times(T, sample_dt)
    s = times / T
    s2, s3, s4, s5 = s**2, s**3, s**4, s**5
    h = 10 * s3 - 15 * s4 + 6 * s5
    dh = (30 * s2 - 60 * s3 + 30 * s4) / T
    ddh = (60 * s - 180 * s2 + 120 * s3) / T**2
    delta = b - a
    return Trajectory(
        times=times,
        positions=a + h[:, None] * delta,
        velocities=dh[:, None] * delta,
        accelerations=ddh[:, None] * delta,
    )


def min_duration_for_quintic(
    q0: np.ndarray, q1: np.ndarray, max_velocity: np.ndarray, max_acceleration: np.ndarray
) -> float:
    """Minimum duration so a rest-to-rest quintic respects per-joint velocity/acceleration limits.

    Peak derivatives: |dq|_max = 1.875 |delta| / T, |ddq|_max = 5.7735 |delta| / T^2.
    """
    delta = np.abs(np.asarray(q1, dtype=np.float64) - np.asarray(q0, dtype=np.float64)).reshape(-1)
    vmax = np.asarray(max_velocity, dtype=np.float64).reshape(-1)
    amax = np.asarray(max_acceleration, dtype=np.float64).reshape(-1)
    if np.any(vmax <= 0) or np.any(amax <= 0):
        raise TrajectoryError("velocity/acceleration limits must be positive", code="BAD_LIMITS")
    t_v = float(np.max(1.875 * delta / vmax))
    t_a = float(np.max(np.sqrt(5.7735 * delta / amax)))
    return max(t_v, t_a, 1e-3)
