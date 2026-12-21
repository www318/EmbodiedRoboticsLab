"""Time parameterisation of geometric joint-space paths.

A path is a sequence of joint waypoints. It is turned into a trajectory by mapping arc length
to a trapezoidal (or triangular) velocity profile respecting scalar limits derived from
per-joint velocity/acceleration bounds.
"""

from __future__ import annotations

import numpy as np

from robotics.core.errors import TrajectoryError
from robotics.core.types import Trajectory


def path_arc_length(waypoints: np.ndarray) -> tuple[np.ndarray, float]:
    pts = np.asarray(waypoints, dtype=np.float64)
    if pts.ndim != 2 or pts.shape[0] < 2:
        raise TrajectoryError("path needs at least two waypoints", code="BAD_PATH")
    seg = np.linalg.norm(np.diff(pts, axis=0), axis=1)
    cum = np.concatenate([[0.0], np.cumsum(seg)])
    return cum, float(cum[-1])


def _direction_limits(tangent: np.ndarray, max_velocity: np.ndarray, max_acceleration: np.ndarray) -> tuple[float, float]:
    v_lim = np.inf
    a_lim = np.inf
    for t, vm, am in zip(tangent, max_velocity, max_acceleration, strict=True):
        if abs(t) > 1e-9:
            v_lim = min(v_lim, float(vm / abs(t)))
            a_lim = min(a_lim, float(am / abs(t)))
    return v_lim, a_lim


def time_parameterize_path(
    waypoints: np.ndarray,
    max_velocity: np.ndarray,
    max_acceleration: np.ndarray,
    *,
    sample_dt: float = 0.01,
    min_duration: float = 0.0,
) -> Trajectory:
    """Fit a rest-to-rest trapezoidal profile along a polyline of joint waypoints."""
    pts = np.asarray(waypoints, dtype=np.float64)
    cum, total = path_arc_length(pts)
    dof = pts.shape[1]
    v_lim = np.asarray(max_velocity, dtype=np.float64).reshape(dof)
    a_lim = np.asarray(max_acceleration, dtype=np.float64).reshape(dof)
    if total < 1e-9:
        t = np.linspace(0.0, max(min_duration, 0.05), 2)
        return Trajectory(times=t, positions=np.tile(pts[0], (2, 1)), velocities=np.zeros((2, dof)),
                          accelerations=np.zeros((2, dof)))

    # Path-wide conservative limits (tightest over all segment directions)
    v_max, a_max = np.inf, np.inf
    for i in range(pts.shape[0] - 1):
        d = pts[i + 1] - pts[i]
        seg_len = float(np.linalg.norm(d))
        if seg_len < 1e-12:
            continue
        tangent = d / seg_len
        v_dir, a_dir = _direction_limits(tangent, v_lim, a_lim)
        v_max = min(v_max, v_dir)
        a_max = min(a_max, a_dir)
    if not np.isfinite(v_max) or not np.isfinite(a_max):
        v_max, a_max = 1.0, 2.0

    # Trapezoidal / triangular profile timing
    t_acc = v_max / a_max
    d_acc = 0.5 * a_max * t_acc**2
    if total >= 2 * d_acc:
        t_total = total / v_max + t_acc
        t_flat_end = t_acc + (total - 2 * d_acc) / v_max
        v_peak = v_max
    else:
        t_total = 2.0 * np.sqrt(total / a_max)
        t_acc = t_total / 2.0
        t_flat_end = t_acc
        v_peak = a_max * t_acc
    t_total = max(t_total, min_duration, 1e-3)
    if min_duration > t_total:
        # Stretch in time and rescale peak accordingly (keeps limits satisfied)
        scale = t_total / min_duration
        t_acc *= scale
        t_flat_end *= scale
        v_peak *= scale

    def s_profile(t: float) -> tuple[float, float, float]:
        if t <= t_acc:
            return 0.5 * a_max * t * t, a_max * t, a_max
        if t <= t_flat_end:
            done = 0.5 * a_max * t_acc**2
            return done + v_peak * (t - t_acc), v_peak, 0.0
        if t < t_total:
            remaining = t_total - t
            done = total - 0.5 * a_max * remaining**2
            return done, a_max * remaining, -a_max
        return total, 0.0, 0.0

    n = max(2, int(np.ceil(t_total / sample_dt)) + 1)
    times = np.linspace(0.0, t_total, n)
    positions = np.zeros((n, dof))
    velocities = np.zeros((n, dof))
    accelerations = np.zeros((n, dof))
    for k, t in enumerate(times):
        s, sdot, sddot = s_profile(float(t))
        s = float(np.clip(s, 0.0, total))
        # Locate the segment containing s
        seg_idx = int(np.searchsorted(cum, s, side="right") - 1)
        seg_idx = min(max(seg_idx, 0), pts.shape[0] - 2)
        seg_len = cum[seg_idx + 1] - cum[seg_idx]
        if seg_len < 1e-12:
            positions[k] = pts[seg_idx + 1]
            continue
        fraction = (s - cum[seg_idx]) / seg_len
        fraction = float(np.clip(fraction, 0.0, 1.0))
        tangent = (pts[seg_idx + 1] - pts[seg_idx]) / seg_len
        positions[k] = pts[seg_idx] + fraction * (pts[seg_idx + 1] - pts[seg_idx])
        velocities[k] = tangent * sdot
        accelerations[k] = tangent * sddot

    return Trajectory(times=times, positions=positions, velocities=velocities, accelerations=accelerations)
