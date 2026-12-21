import threading

import numpy as np
import pytest

from robotics.core.types import Pose, TaskRequest
from robotics.kinematics.inverse import solve_ik
from robotics.manipulation.grasp import TOP_DOWN_QUAT
from simulation.mujoco_backend.model import HOME_Q

pytestmark = pytest.mark.sim


def test_detect_skill_vision_and_oracle_separation(session):
    session.reset(seed=None)
    res = session.run_task(TaskRequest("detect", {"object": "red_cube"}), record=False)
    assert res.success, res.message
    step = res.steps[0]
    assert step["skill"] == "detect_object" and step["outputs"]["source"] == "vision"
    est = np.asarray(step["outputs"]["position"])
    truth = session.backend.body_position("red_cube")
    assert np.linalg.norm(est - truth) < 0.008
    assert session.world_model.get_object("red_cube").source == "vision"
    # colour-based detection is also supported
    res2 = session.run_task(TaskRequest("detect", {"name": "ignored"}))
    assert not res2.success and res2.failure_reason == "invalid_parameters"
    res3 = session.run_task(TaskRequest("detect", {"object": "blue_cube"}), record=False)
    assert res3.success and res3.steps[0]["outputs"]["object_id"] == "blue_cube"


def test_oracle_mode_is_explicit_and_isolated():
    from apps.simulator.session import SessionConfig, SimulationSession

    with SimulationSession(SessionConfig(perception_mode="oracle", record=False)) as sess:
        sess.reset(seed=None)
        res = sess.run_task(TaskRequest("detect", {"object": "blue_cube"}), record=False)
        assert res.success
        step = res.steps[0]
        assert step["outputs"]["source"] == "oracle"
        est = np.asarray(step["outputs"]["position"])
        assert np.linalg.norm(est - sess.backend.body_position("blue_cube")) < 1e-4
    with pytest.raises(ValueError):
        SimulationSession(SessionConfig(perception_mode="cheat", record=False))


def test_move_pose_joint_home_tasks(session, kinematics):
    session.reset(seed=None)
    target = (0.50, 0.10, 0.62)
    res = session.run_task(TaskRequest("move_pose", {"x": target[0], "y": target[1], "z": target[2]}), record=False)
    assert res.success, res.message
    ee = session.executor.robot_state().end_effector_pose
    assert np.linalg.norm(ee.position - np.array(target)) < 0.005
    assert "planning_time" in res.steps[0]["outputs"]

    q_goal = solve_ik(kinematics, Pose(np.array([0.46, -0.10, 0.56]), TOP_DOWN_QUAT),
                      session.executor.robot_state().joints.position).q
    res2 = session.run_task(TaskRequest("move_joint", {"q": q_goal.tolist()}), record=False)
    assert res2.success, res2.message
    assert np.max(np.abs(session.executor.robot_state().joints.position - q_goal)) < 0.02

    res3 = session.run_task(TaskRequest("home", {}), record=False)
    assert res3.success, res3.message
    assert np.max(np.abs(session.executor.robot_state().joints.position - HOME_Q)) < 0.02


def test_move_pose_rejects_invalid_parameters(session):
    session.reset(seed=None)
    t0 = session.executor.sim_time()
    res = session.run_task(TaskRequest("move_pose", {"x": 5.0, "y": 0.0, "z": 0.5}), record=False)
    assert not res.success and res.failure_reason == "invalid_parameters"
    res2 = session.run_task(TaskRequest("move_pose", {"x": 0.5, "y": 0.0}), record=False)
    assert not res2.success and res2.failure_reason == "invalid_parameters"
    res3 = session.run_task(TaskRequest("move_joint", {"q": [0.0] * 6}), record=False)
    assert not res3.success and res3.failure_reason == "invalid_parameters"
    assert session.executor.sim_time() == t0  # nothing moved


def test_grasp_failure_and_recovery_with_fault_injection(session):
    session.reset(seed=None)
    original = session.registry.get("grasp")
    attempts = {"n": 0}

    class FailOnceGrasp:
        name = "grasp"
        params = original.params

        def run(self, ctx, params):
            attempts["n"] += 1
            if attempts["n"] == 1:
                from robotics.core.types import SkillResult

                ctx.emit("grasp", success=False, failure_reason="grasp_failed", message="injected failure")
                return SkillResult("grasp", False, "injected grasp failure", "grasp_failed")
            return original.run(ctx, params)

    session.registry._skills["grasp"] = FailOnceGrasp()
    try:
        res = session.run_pick_and_place("red_cube", "right_bin", record=False)
    finally:
        session.registry._skills["grasp"] = original
    assert res.success, f"{res.failure_reason}: {res.message}"
    assert res.metrics["recoveries"] == 1
    assert attempts["n"] == 2
    assert any(s.get("recovery") for s in res.steps)
    recovery_skills = [s["skill"] for s in res.steps if s.get("recovery")]
    assert recovery_skills[:3] == ["open_gripper", "home", "detect_object"]
    assert res.steps[-1]["skill"] == "verify" and res.steps[-1]["success"]
    assert session.backend.body_position("red_cube")[1] == pytest.approx(-0.30, abs=0.05)


def test_cancel_during_task(session):
    session.reset(seed=None)
    cancel = threading.Event()
    seen = []

    def on_trajectory(_event):
        seen.append(1)
        cancel.set()

    session.executor.event_bus.subscribe("control.trajectory_started", on_trajectory)
    try:
        res = session.run_pick_and_place("red_cube", "right_bin", cancel_event=cancel, record=False)
    finally:
        session.executor.event_bus.unsubscribe("control.trajectory_started", on_trajectory)
    assert seen, "trajectory never started"
    assert res.status == "cancelled" and res.failure_reason == "cancelled"
    # The cube was not transported: it is still on the table
    cube = session.backend.body_position("red_cube")
    assert cube[2] == pytest.approx(0.42, abs=0.01)
    assert abs(cube[1] - 0.08) < 0.03
    # Robot holds pose after cancellation instead of drifting
    q_before = session.executor.robot_state().joints.position.copy()
    session.executor.step_physics(200)
    q_after = session.executor.robot_state().joints.position
    assert np.max(np.abs(q_after - q_before)) < 0.05


def test_safety_stop_blocks_commands_within_one_cycle(session):
    session.reset(seed=None)
    tripped = {}

    def on_trajectory(_event):
        if not tripped:
            tripped["stop"] = True
            session.executor.emergency_stop("test_estop")

    session.executor.event_bus.subscribe("control.trajectory_started", on_trajectory)
    try:
        res = session.run_pick_and_place("red_cube", "right_bin", record=False)
    finally:
        session.executor.event_bus.unsubscribe("control.trajectory_started", on_trajectory)
    assert res.status == "failed" and res.failure_reason == "safety_stop"
    assert session.executor.supervisor.estopped
    assert session.executor.supervisor.stop_reason == "test_estop"
    safety_events = session.executor.event_bus.history(kind="safety", name="stop")
    assert len(safety_events) >= 1
    # While latched, the arm is braked (does not fall) and new tasks are refused immediately
    q0 = session.executor.robot_state().joints.position.copy()
    for _ in range(250):
        session.executor.step_physics(1)
    q1 = session.executor.robot_state().joints.position
    assert np.max(np.abs(q1 - q0)) < 0.05
    t_before = session.executor.sim_time()
    res2 = session.run_task(TaskRequest("home", {}), record=False)
    assert not res2.success and res2.failure_reason == "safety_stop"
    assert session.executor.sim_time() == t_before  # no steps executed for a stopped robot
    cube = session.backend.body_position("red_cube")
    assert cube[2] == pytest.approx(0.42, abs=0.02)  # nothing was picked
    # Clearing the stop re-enables normal operation
    session.executor.clear_stop()
    assert not session.executor.supervisor.estopped
