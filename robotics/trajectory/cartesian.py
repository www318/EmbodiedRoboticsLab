"""Cartesian straight-line motion planning (ERL-22).

A straight Cartesian segment (position linear in path parameter s, orientation via SLERP) is
sampled into IK waypoints, smoothly interpolated in joint space with cubic Hermite splines in s,
and time-parameterised with a quintic rest-to-rest profile along the path.
"""

from __future__ import annotations

from dataclasses import dataclass, field

import numpy as np

from robotics.core.interfaces import KinematicsModel
from robotics.core.types import Pose, Trajectory
from robotics.geometry import quaternion as quat
from robotics.geometry.quaternion import quat_to_matrix
from robotics.geometry.rotation import rotation_error


@dataclass
class CartesianLinePlan:
    success: bool
    message: str
    q_waypoints: np.ndarray = field(default_factory=lambda: np.zeros((0, 7)))
    s_values: np.ndarray = field(default_factory=lambda: np.zeros(0))
    path_length: float = 0.0
    rotation_angle: float = 0.0
    max_ik_position_error: float = 0.0
    max_ik_orientation_error: float = 0.0
    iterations: int = 0
    max_line_deviation: float = 0.0
    duration: float = 0.0


def _orientation_angle(q0: np.ndarray, q1: np.ndarray) -> float:
    d = abs(float(np.dot(quat.normalize(q0), quat.normalize(q1))))
    return float(2.0 * np.arccos(min(d, 1.0)))


def plan_cartesian_line(
    kinematics: KinematicsModel,
    target_pose: Pose,
    start_q: np.ndarray,
    *,
    start_pose: Pose | None = None,
    waypoint_spacing: float = 0.006,
    rotation_spacing: float = 0.05,
    min_waypoints: int = 8,
    max_waypoints: int = 80,
    pos_tol: float = 2e-4,
    rot_tol: float = 6e-3,
    max_ik_iterations: int = 80,
) -> CartesianLinePlan:
    """Solve IK along a straight Cartesian segment from ``start_pose`` to ``target_pose``."""
    start_q = np.asarray(start_q, dtype=np.float64).reshape(-1)
    if start_pose is None:
        start_pose = kinematics.forward(start_q)
    p0 = np.asarray(start_pose.position, dtype=np.float64).reshape(3)
    p1 = np.asarray(target_pose.position, dtype=np.float64).reshape(3)
    q0 = quat.normalize(start_pose.quaternion)
    q1 = quat.normalize(target_pose.quaternion)
    dist = float(np.linalg.norm(p1 - p0))
    angle = _orientation_angle(q0, q1)

    n = int(np.ceil(max(dist / max(1e-4, waypoint_spacing), angle / max(1e-3, rotation_spacing), 1.0))) + 1
    n = int(np.clip(n, min_waypoints, max_waypoints))
    s_values = np.linspace(0.0, 1.0, n)

    # Lazy import to avoid a circular import between trajectory and kinematics packages.
    from robotics.kinematics.inverse import solve_ik

    q_waypoints = np.zeros((n, start_q.shape[0]))
    q_prev = start_q.copy()
    max_pos_err = 0.0
    max_rot_err = 0.0
    total_iterations = 0
    for i, s in enumerate(s_values):
        p_s = p0 + s * (p1 - p0)
        q_s = quat.slerp(q0, q1, float(s))
        pose_s = Pose(p_s, q_s, frame_id=target_pose.frame_id)
        if i == 0 and float(np.linalg.norm(p_s - kinematics.forward(start_q).position)) < 1e-9:
            q_waypoints[i] = start_q
            continue
        res = solve_ik(
            kinematics,
            pose_s,
            q_prev,
            max_iterations=max_ik_iterations,
            pos_tol=pos_tol,
            rot_tol=rot_tol,
            nullspace_rest=False,
            max_step=0.3,
        )
        total_iterations += res.iterations
        if not res.success:
            return CartesianLinePlan(
                success=False,
                message=f"cartesian IK failed at waypoint {i}/{n} (s={s:.3f}, pos_err={res.position_error:.4f} m)",
                path_length=dist,
                rotation_angle=angle,
                max_ik_position_error=max(res.position_error, max_pos_err),
                max_ik_orientation_error=max(res.orientation_error, max_rot_err),
                iterations=total_iterations,
            )
        q_waypoints[i] = res.q
        q_prev = res.q
        fk = kinematics.forward(res.q)
        max_pos_err = max(max_pos_err, float(np.linalg.norm(fk.position - p_s)))
        max_rot_err = max(
            max_rot_err,
            float(np.linalg.norm(rotation_error(quat_to_matrix(q_s), quat_to_matrix(fk.quaternion)))),
        )

    return CartesianLinePlan(
        success=True,
        message="ok",
        q_waypoints=q_waypoints,
        s_values=s_values,
        path_length=dist,
        rotation_angle=angle,
        max_ik_position_error=max_pos_err,
        max_ik_orientation_error=max_rot_err,
        iterations=total_iterations,
    )


def _hermite_sample(q_way: np.ndarray, dq_ds: np.ndarray, s_values: np.ndarray, s: float) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Cubic Hermite interpolation of joint waypoints over s; returns (q, dq/ds, d2q/ds2)."""
    n = q_way.shape[0]
    if n == 1:
        return q_way[0].copy(), np.zeros(q_way.shape[1]), np.zeros(q_way.shape[1])
    s = float(np.clip(s, 0.0, 1.0))
    idx = int(np.searchsorted(s_values, s, side="right") - 1)
    idx = min(max(idx, 0), n - 2)
    s0, s1 = float(s_values[idx]), float(s_values[idx + 1])
    ds = s1 - s0
    u = (s - s0) / ds
    u2, u3 = u * u, u * u * u
    h00 = 2 * u3 - 3 * u2 + 1
    h10 = u3 - 2 * u2 + u
    h01 = -2 * u3 + 3 * u2
    h11 = u3 - u2
    m0 = dq_ds[idx] * ds
    m1 = dq_ds[idx + 1] * ds
    q = h00 * q_way[idx] + h10 * m0 + h01 * q_way[idx + 1] + h11 * m1
    dh00 = (6 * u2 - 6 * u) / ds
    dh10 = (3 * u2 - 4 * u + 1) / ds
    dh01 = (-6 * u2 + 6 * u) / ds
    dh11 = (3 * u2 - 2 * u) / ds
    d1 = dh00 * q_way[idx] + dh10 * m0 + dh01 * q_way[idx + 1] + dh11 * m1
    ddh00 = (12 * u - 6) / ds**2
    ddh10 = (6 * u - 4) / ds**2
    ddh01 = (-12 * u + 6) / ds**2
    ddh11 = (6 * u - 2) / ds**2
    d2 = ddh00 * q_way[idx] + ddh10 * m0 + ddh01 * q_way[idx + 1] + ddh11 * m1
    return q, d1, d2


def _build_cartesian_trajectory(
    plan: CartesianLinePlan,
    duration: float,
    *,
    sample_dt: float = 0.01,
) -> tuple[Trajectory, np.ndarray]:
    q_way = plan.q_waypoints
    s_way = plan.s_values
    if q_way.shape[0] < 2 or np.allclose(q_way[0], q_way[-1]):
        t = np.linspace(0.0, max(duration, 0.05), 2)
        pos = np.tile(q_way[-1] if q_way.shape[0] else np.zeros(7), (2, 1))
        return Trajectory(times=t, positions=pos, velocities=np.zeros_like(pos), accelerations=np.zeros_like(pos)), plan.s_values
    dq_ds = np.gradient(q_way, s_way, axis=0)
    n = max(2, int(np.ceil(duration / sample_dt)) + 1)
    times = np.linspace(0.0, duration, n)
    tau = times / duration
    tau2, tau3, tau4, tau5 = tau**2, tau**3, tau**4, tau**5
    s_t = 10 * tau3 - 15 * tau4 + 6 * tau5
    sdot = (30 * tau2 - 60 * tau3 + 30 * tau4) / duration
    sddot = (60 * tau - 180 * tau2 + 120 * tau3) / duration**2
    dof = q_way.shape[1]
    positions = np.zeros((n, dof))
    velocities = np.zeros((n, dof))
    accelerations = np.zeros((n, dof))
    for k in range(n):
        q, d1, d2 = _hermite_sample(q_way, dq_ds, s_way, float(s_t[k]))
        positions[k] = q
        velocities[k] = d1 * sdot[k]
        accelerations[k] = d2 * sdot[k] ** 2 + d1 * sddot[k]
    return Trajectory(times=times, positions=positions, velocities=velocities, accelerations=accelerations), s_t


def cartesian_line_trajectory(
    kinematics: KinematicsModel,
    target_pose: Pose,
    start_q: np.ndarray,
    *,
    start_pose: Pose | None = None,
    min_duration: float = 0.7,
    max_speed: float = 0.45,
    max_acceleration: float = 2.0,
    sample_dt: float = 0.01,
    waypoint_spacing: float = 0.006,
    joint_speed_limit: np.ndarray | None = None,
    joint_acceleration_limit: np.ndarray | None = None,
    max_line_deviation: float | None = None,
) -> tuple[CartesianLinePlan, Trajectory | None]:
    """Plan a straight Cartesian segment and build a smooth rest-to-rest joint trajectory."""
    start_q = np.asarray(start_q, dtype=np.float64).reshape(-1)
    if start_pose is None:
        start_pose = kinematics.forward(start_q)
    plan = plan_cartesian_line(kinematics, target_pose, start_q, start_pose=start_pose,
                               waypoint_spacing=waypoint_spacing)
    if not plan.success:
        return plan, None

    dist = plan.path_length
    angle = plan.rotation_angle
    effective = max(dist, 0.05 * angle)
    duration = max(float(min_duration), 1.875 * effective / max(1e-6, max_speed), 0.0)
    if effective > 1e-9:
        duration = max(duration, float(np.sqrt(5.7735 * effective / max(1e-6, max_acceleration))))
    jv = None if joint_speed_limit is None else np.asarray(joint_speed_limit, dtype=np.float64).reshape(-1)
    ja = None if joint_acceleration_limit is None else np.asarray(joint_acceleration_limit, dtype=np.float64).reshape(-1)

    trajectory = None
    for _ in range(4):
        trajectory, _s_t = _build_cartesian_trajectory(plan, duration, sample_dt=sample_dt)
        scale = 1.0
        if jv is not None and trajectory.velocities.size:
            scale = max(scale, float(np.max(np.abs(trajectory.velocities) / jv)))
        if ja is not None and trajectory.accelerations is not None and trajectory.accelerations.size:
            ratio = float(np.max(np.abs(trajectory.accelerations) / ja))
            scale = max(scale, float(np.sqrt(max(ratio, 1e-9))))
        if scale <= 1.02:
            break
        duration *= scale * 1.03
    assert trajectory is not None

    # Measure how far the FK path deviates from the ideal straight Cartesian line.
    p0 = np.asarray(start_pose.position, dtype=np.float64)
    p1 = np.asarray(target_pose.position, dtype=np.float64)
    seg = p1 - p0
    seg_len2 = float(np.dot(seg, seg))
    max_dev = 0.0
    for q in trajectory.positions:
        fk = kinematics.forward(q)
        pos = np.asarray(fk.position, dtype=np.float64)
        if seg_len2 > 1e-12:
            s = float(np.clip(np.dot(pos - p0, seg) / seg_len2, 0.0, 1.0))
            point_on_line = p0 + s * seg
            dev = float(np.linalg.norm(pos - point_on_line))
        else:
            dev = float(np.linalg.norm(pos - p1))
        max_dev = max(max_dev, dev)
    plan.max_line_deviation = max_dev
    plan.duration = float(trajectory.duration)
    if max_line_deviation is not None and max_dev > float(max_line_deviation):
        plan.success = False
        plan.message = f"cartesian path deviation {max_dev:.4f} m exceeds limit {float(max_line_deviation):.4f} m"
        return plan, None
    return plan, trajectory
