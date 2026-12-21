import numpy as np
import pytest

from robotics.core.errors import PlanningError
from robotics.core.types import Pose
from robotics.planning.collision import AllowedCollisionMatrix, CollisionChecker, pose_distance
from robotics.planning.planner import MotionPlanner
from robotics.planning.rrt import PlannerConfig
from robotics.planning.rrt_connect import rrt_connect
from simulation.mujoco_backend.model import HOME_Q, TOP_DOWN_QUAT


class SphereWorld:
    """Toy 2-DOF joint world with a spherical obstacle: tests the planner independent of MuJoCo."""

    def __init__(self, center, radius):
        self.center = np.asarray(center, dtype=float)
        self.radius = float(radius)

    def colliding_pairs(self, q, gripper_opening=0.04):
        if np.linalg.norm(np.asarray(q) - self.center) < self.radius:
            return [("arm", "obstacle")]
        return []


def test_rrt_connect_avoids_obstacle_and_is_valid():
    world = SphereWorld([0.0, 0.0], 0.6)
    checker = CollisionChecker(world)
    low, high = np.array([-2.0, -2.0]), np.array([2.0, 2.0])
    start, goal = np.array([-1.5, 0.0]), np.array([1.5, 0.0])
    assert not checker.is_edge_valid(start, goal)  # straight line blocked
    res = rrt_connect(
        start, goal, low, high,
        is_state_valid=checker.is_valid,
        is_edge_valid=lambda a, b: checker.is_edge_valid(a, b, resolution=0.05),
        config=PlannerConfig(step_size=0.3, max_iterations=3000, timeout=5.0, seed=3),
    )
    assert res.success, res.message
    assert np.allclose(res.path[0], start)
    assert np.allclose(res.path[-1], goal)
    for a, b in zip(res.path[:-1], res.path[1:], strict=True):
        assert checker.is_edge_valid(a, b, resolution=0.02)
    for p in res.path:
        assert checker.is_valid(p)


def test_rrt_connect_failure_cases():
    world = SphereWorld([0.0, 0.0], 0.5)
    checker = CollisionChecker(world)
    low, high = np.array([-2.0, -2.0]), np.array([2.0, 2.0])
    common = dict(is_state_valid=checker.is_valid, is_edge_valid=checker.is_edge_valid)
    res = rrt_connect(np.array([0.0, 0.0]), np.array([1.5, 0.0]), low, high, **common,
                      config=PlannerConfig(seed=0, max_iterations=50))
    assert not res.success and "start" in res.message
    res = rrt_connect(np.array([-1.5, 0.0]), np.array([0.0, 0.0]), low, high, **common,
                      config=PlannerConfig(seed=0, max_iterations=50))
    assert not res.success and "goal" in res.message
    res = rrt_connect(np.array([-1.5, 0.0]), np.array([1.5, 0.0]), low, high, **common,
                      config=PlannerConfig(seed=0, max_iterations=5, timeout=10.0))
    assert not res.success and "max iterations" in res.message


def test_acm_allows_expected_contacts():
    acm = AllowedCollisionMatrix.grasping("red_cube")
    pairs = [("left_finger", "red_cube"), ("hand", "table"), ("right_finger", "blue_cube")]
    kept = [f"{c.body_a}<->{c.body_b}" for c in acm.filter(pairs)]
    assert kept == ["hand<->table", "right_finger<->blue_cube"]
    assert acm.is_allowed("red_cube", "left_finger")
    transport = AllowedCollisionMatrix.transport("red_cube")
    assert transport.is_allowed("left_finger", "red_cube")
    assert not transport.is_allowed("left_finger", "blue_cube")


def test_pose_distance():
    a = Pose([0, 0, 0], [1, 0, 0, 0])
    b = Pose([0.003, 0.004, 0], [np.cos(0.05), 0, 0, np.sin(0.05)])
    pos, rot = pose_distance(a, b)
    assert pos == pytest.approx(0.005, abs=1e-9)
    assert rot == pytest.approx(0.1, abs=1e-6)


def test_mujoco_planner_around_tabletop_obstacle(kinematics, collision_checker):
    planner = MotionPlanner(collision_checker, kinematics.joint_low, kinematics.joint_high,
                            PlannerConfig(step_size=0.25, timeout=3.0, seed=5))
    target = Pose(np.array([0.50, 0.08, 0.60]), TOP_DOWN_QUAT)
    res, q_goal = planner.plan_with_ik(kinematics, target, HOME_Q, opening=0.04, seed=5)
    assert res.success, res.message
    assert res.time < 2.0
    assert q_goal is not None
    assert collision_checker.is_valid(q_goal, 0.04)
    for a, b in zip(res.path[:-1], res.path[1:], strict=True):
        assert collision_checker.is_edge_valid(a, b, 0.04, resolution=0.02)
    traj = planner.to_trajectory(res.path)
    assert traj.duration > 0.5
    assert np.allclose(traj.positions[0], HOME_Q, atol=1e-9)
    assert np.allclose(traj.positions[-1], q_goal, atol=1e-9)


def test_planner_reports_collision_and_limits(kinematics, collision_checker):
    planner = MotionPlanner(collision_checker, kinematics.joint_low, kinematics.joint_high,
                            PlannerConfig(step_size=0.25, timeout=1.0, seed=1))
    # Target pose inside the table is not directly checkable; instead use a colliding joint state

    assert planner.plan(HOME_Q, np.full(7, 10.0)).message.startswith("goal configuration violates")
    # Cancellation is honoured immediately
    import threading

    ev = threading.Event()
    ev.set()
    res = planner.plan(HOME_Q, np.array([0.3, -0.6, 0.2, -1.7, 0.1, 1.3, -0.5]), cancel_event=ev, timeout=5.0)
    assert not res.success
    assert res.message in ("planning cancelled", "start state is in collision", "goal state is in collision")
    # A goal in collision (hand inside the table/obstacle)
    from simulation.mujoco_backend import MuJoCoKinematics  # noqa: F401

    q_collide = np.array([0.0, 1.2, 0.0, -0.3, 0.0, 0.8, -0.785])
    if not collision_checker.is_valid(q_collide, 0.04):
        res2 = planner.plan(HOME_Q, q_collide, opening=0.04)
        assert not res2.success and "goal configuration is in collision" in res2.message


def test_planner_requires_valid_target(kinematics, collision_checker):
    planner = MotionPlanner(collision_checker, kinematics.joint_low, kinematics.joint_high)
    res, q_goal = planner.plan_with_ik(kinematics, Pose(np.array([2.0, 0.0, 1.0]), TOP_DOWN_QUAT), HOME_Q)
    assert not res.success and q_goal is None
    with pytest.raises(PlanningError):
        planner.to_trajectory([])
