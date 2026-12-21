import numpy as np
import pytest

from robotics.core.errors import TrajectoryError
from robotics.core.types import Trajectory
from robotics.trajectory.interpolation import (
    cubic_interpolate,
    linear_interpolate,
    min_duration_for_quintic,
    quintic_interpolate,
)
from robotics.trajectory.limits import (
    check_acceleration_limits,
    check_position_limits,
    check_velocity_limits,
    scale_time,
)
from robotics.trajectory.time_parameterization import path_arc_length, time_parameterize_path

Q0 = np.array([0.0, -1.0, 0.0, -2.0, 0.0, 1.5, -0.785])
Q1 = Q0 + np.array([0.4, 0.2, -0.3, 0.25, 0.1, -0.2, 0.3])


def test_linear_interpolation():
    traj = linear_interpolate(Q0, Q1, 2.0, sample_dt=0.05)
    assert traj.duration == pytest.approx(2.0)
    assert np.allclose(traj.positions[0], Q0)
    assert np.allclose(traj.positions[-1], Q1)
    assert np.allclose(traj.velocities, (Q1 - Q0) / 2.0, atol=1e-9)
    mid, vel = traj.sample(1.0)
    assert np.allclose(mid, 0.5 * (Q0 + Q1), atol=1e-9)
    assert np.allclose(vel, (Q1 - Q0) / 2.0, atol=1e-9)


def test_cubic_interpolation_boundary_conditions():
    traj = cubic_interpolate(Q0, Q1, 2.0)
    assert np.allclose(traj.positions[0], Q0) and np.allclose(traj.positions[-1], Q1)
    assert np.allclose(traj.velocities[0], 0.0, atol=1e-9)
    assert np.allclose(traj.velocities[-1], 0.0, atol=1e-9)
    assert np.allclose(traj.accelerations[0], 6.0 * (Q1 - Q0) / 4.0, atol=1e-9)
    # numeric derivative matches analytic velocity
    t = 0.7
    dt = 1e-6
    p1, _ = traj.sample(t - dt)
    p2, _ = traj.sample(t + dt)
    _, v = traj.sample(t)
    assert np.allclose((p2 - p1) / (2 * dt), v, atol=1e-4)
    _, v_knot = traj.sample(0.7)
    assert np.allclose(v_knot, v, atol=1e-6)


def test_quintic_interpolation_boundary_conditions():
    traj = quintic_interpolate(Q0, Q1, 2.0)
    assert np.allclose(traj.positions[0], Q0) and np.allclose(traj.positions[-1], Q1)
    assert np.allclose(traj.velocities[0], 0.0, atol=1e-9)
    assert np.allclose(traj.velocities[-1], 0.0, atol=1e-9)
    assert np.allclose(traj.accelerations[0], 0.0, atol=1e-9)
    assert np.allclose(traj.accelerations[-1], 0.0, atol=1e-9)
    peak_v = np.max(np.abs(traj.velocities), axis=0)
    assert np.allclose(peak_v, 1.875 * np.abs(Q1 - Q0) / 2.0, rtol=1e-2)
    peak_a = np.max(np.abs(traj.accelerations), axis=0)
    assert np.allclose(peak_a, 5.7735 * np.abs(Q1 - Q0) / 4.0, rtol=2e-2)


def test_static_and_invalid_trajectories():
    traj = quintic_interpolate(Q0, Q0, 1.0)
    assert np.allclose(traj.positions, Q0)
    assert np.allclose(traj.velocities, 0.0)
    with pytest.raises(TrajectoryError):
        quintic_interpolate(Q0, Q1, 0.0)
    with pytest.raises(TrajectoryError):
        cubic_interpolate(Q0, np.zeros(6), 1.0)


def test_min_duration_respects_limits():
    vmax = np.full(7, 1.0)
    amax = np.full(7, 4.0)
    T = min_duration_for_quintic(Q0, Q1, vmax, amax)
    traj = quintic_interpolate(Q0, Q1, T)
    assert check_velocity_limits(traj, vmax).ok
    assert check_acceleration_limits(traj, amax).ok
    assert not check_velocity_limits(quintic_interpolate(Q0, Q1, 0.5), vmax).ok
    assert not check_acceleration_limits(quintic_interpolate(Q0, Q1, 0.5), amax).ok


def test_limit_reports_and_scaling():
    traj = quintic_interpolate(Q0, Q1, 2.0)
    vmax = np.full(7, 1.0)
    assert check_position_limits(traj, np.full(7, -3.0), np.full(7, 3.0))
    slow = scale_time(traj, 2.0)
    assert slow.duration == pytest.approx(4.0)
    assert check_velocity_limits(slow, vmax).ok
    bad = check_velocity_limits(traj, np.full(7, 0.05))
    assert not bad.ok
    assert bad.max_violation > 0
    assert bad.worst_joint in range(7)
    with pytest.raises(ValueError):
        scale_time(traj, -1.0)


def test_time_parameterize_polyline():
    path = np.array([Q0, Q0 + 0.3, Q1])
    vmax = np.full(7, 0.8)
    amax = np.full(7, 3.0)
    traj = time_parameterize_path(path, vmax, amax, sample_dt=0.01)
    assert np.allclose(traj.positions[0], Q0)
    assert np.allclose(traj.positions[-1], Q1)
    assert check_velocity_limits(traj, vmax + 1e-6).ok
    assert check_acceleration_limits(traj, amax + 1e-6).ok
    assert np.allclose(traj.velocities[0], 0.0) and np.allclose(traj.velocities[-1], 0.0)
    cum, total = path_arc_length(path)
    assert cum[-1] == pytest.approx(np.linalg.norm(0.3 * np.ones(7)) + np.linalg.norm(Q1 - Q0 - 0.3), rel=1e-6)
    # static path still yields a valid trajectory
    still = time_parameterize_path(np.array([Q0, Q0]), vmax, amax)
    assert still.duration == pytest.approx(0.05)
    assert np.allclose(still.positions, Q0)
    with pytest.raises(TrajectoryError):
        path_arc_length(np.array([Q0]))
    # min_duration stretches the move
    long_traj = time_parameterize_path(path, vmax, amax, min_duration=4.0)
    assert long_traj.duration >= 4.0


def test_trajectory_sample_clamps_outside_range():
    traj = quintic_interpolate(Q0, Q1, 1.0)
    p_before, _ = traj.sample(-1.0)
    p_after, _ = traj.sample(5.0)
    assert np.allclose(p_before, Q0)
    assert np.allclose(p_after, Q1)
    with pytest.raises(ValueError):
        Trajectory(times=[], positions=np.zeros((0, 7)), velocities=np.zeros((0, 7))).sample(0.0)
