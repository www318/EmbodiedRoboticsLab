"""Tests for the V2.1 review-driven improvements (ERL-19 .. ERL-28).

Covers the Cartesian straight-line motion budget, two-finger grasp evaluation, the task
pre-condition check (``already_satisfied``) and the physics ground-truth snapshot.
"""

import threading

import numpy as np
import pytest

from intelligence.skills.precondition import SKIP_WHEN_HELD, CheckGoalSkill
from intelligence.task_manager.task_engine import TaskDefinition, TaskEngine, TaskStep
from robotics.core.types import Pose, SkillResult, TaskRequest
from robotics.manipulation.grasp_quality import evaluate_grasp
from robotics.trajectory.cartesian import cartesian_line_trajectory, plan_cartesian_line


# --------------------------------------------------------------------------- ERL-22 Cartesian
def test_cartesian_line_deviation_below_two_millimetres(kinematics):
    """A straight vertical descent must stay within 2 mm of the ideal Cartesian line."""
    start_q = np.array([0.0, -0.4, 0.0, -2.0, 0.0, 1.6, 0.8])
    start_pose = kinematics.forward(start_q)
    target = Pose(
        np.asarray(start_pose.position) + np.array([0.0, 0.0, -0.18]),
        np.asarray(start_pose.quaternion),
        frame_id="robot_base",
    )
    plan, trajectory = cartesian_line_trajectory(
        kinematics, target, start_q, start_pose=start_pose, min_duration=0.6
    )
    assert plan.success and trajectory is not None
    assert plan.max_line_deviation <= 0.002, f"deviation {plan.max_line_deviation * 1000:.3f} mm"
    assert plan.path_length == pytest.approx(0.18, abs=1e-6)


def test_cartesian_line_reports_unreachable_target(kinematics):
    start_q = np.array([0.0, -0.4, 0.0, -2.0, 0.0, 1.6, 0.8])
    start_pose = kinematics.forward(start_q)
    target = Pose(
        np.asarray(start_pose.position) + np.array([0.95, 0.0, 0.0]),
        np.asarray(start_pose.quaternion),
        frame_id="robot_base",
    )
    plan, trajectory = cartesian_line_trajectory(kinematics, target, start_q, start_pose=start_pose)
    assert not plan.success
    assert trajectory is None
    assert "cartesian IK failed" in plan.message


def test_cartesian_line_rejects_excessive_deviation(kinematics):
    start_q = np.array([0.0, -0.4, 0.0, -2.0, 0.0, 1.6, 0.8])
    start_pose = kinematics.forward(start_q)
    target = Pose(
        np.asarray(start_pose.position) + np.array([0.0, 0.0, -0.18]),
        np.asarray(start_pose.quaternion),
        frame_id="robot_base",
    )
    plan, trajectory = cartesian_line_trajectory(
        kinematics, target, start_q, start_pose=start_pose, max_line_deviation=1e-9
    )
    assert not plan.success
    assert "deviation" in plan.message
    assert trajectory is None


def test_plan_cartesian_line_samples_intermediate_waypoints(kinematics):
    start_q = np.array([0.0, -0.4, 0.0, -2.0, 0.0, 1.6, 0.8])
    start_pose = kinematics.forward(start_q)
    target = Pose(
        np.asarray(start_pose.position) + np.array([0.0, 0.0, -0.10]),
        np.asarray(start_pose.quaternion),
        frame_id="robot_base",
    )
    plan = plan_cartesian_line(kinematics, target, start_q, start_pose=start_pose, waypoint_spacing=0.005)
    assert plan.success
    assert plan.q_waypoints.shape[0] >= 10
    assert plan.max_ik_position_error < 1e-3


# --------------------------------------------------------------------------- ERL-20 grasp quality
def test_evaluate_grasp_requires_both_fingers():
    contacts = {
        "target": "red_cube",
        "left_contact": True,
        "right_contact": False,
        "left_force": 1.0,
        "right_force": 0.0,
        "other_contacts": [],
    }
    quality = evaluate_grasp(contacts, 0.02, target_body="red_cube")
    assert not quality.stable
    assert "right_finger_no_contact" in quality.reasons
    assert not quality.both_fingers


def test_evaluate_grasp_accepts_symmetric_two_finger_contact():
    contacts = {
        "target": "red_cube",
        "left_contact": True,
        "right_contact": True,
        "left_force": 1.2,
        "right_force": 0.9,
        "other_contacts": [],
    }
    quality = evaluate_grasp(contacts, 0.02, target_body="red_cube")
    assert quality.stable
    assert quality.reasons == []
    assert quality.both_fingers


def test_evaluate_grasp_flags_unintended_contacts_and_opening():
    contacts = {
        "target": "red_cube",
        "left_contact": True,
        "right_contact": True,
        "left_force": 1.0,
        "right_force": 1.0,
        "other_contacts": ["table"],
    }
    quality = evaluate_grasp(contacts, 0.05, target_body="red_cube")
    assert not quality.stable
    assert "unintended_contacts" in quality.reasons
    assert "gripper_opening_out_of_range" in quality.reasons


def test_evaluate_grasp_flags_wrong_target():
    contacts = {
        "target": "blue_cube",
        "left_contact": True,
        "right_contact": True,
        "left_force": 1.0,
        "right_force": 1.0,
        "other_contacts": [],
    }
    quality = evaluate_grasp(contacts, 0.02, target_body="red_cube")
    assert not quality.stable
    assert "target_mismatch" in quality.reasons


def test_evaluate_grasp_requires_sustained_contact():
    contacts = {
        "target": "red_cube",
        "left_contact": True,
        "right_contact": True,
        "left_force": 1.0,
        "right_force": 1.0,
        "other_contacts": [],
    }
    quality = evaluate_grasp(
        contacts, 0.02, target_body="red_cube", contact_duration=0.05, min_contact_duration=0.2
    )
    assert not quality.stable
    assert "contact_not_sustained" in quality.reasons


# --------------------------------------------------------------------------- ERL-21 pre-condition
class _StubSkill:
    def __init__(self, name, outputs, success=True):
        self.name = name
        self.params = {}
        self._outputs = outputs
        self._success = success

    def run(self, ctx, params):
        return SkillResult(self.name, self._success, "ok", None, outputs=self._outputs)


class _StubRegistry:
    def __init__(self, skills):
        self._skills = skills

    def get(self, name):
        return self._skills[name]

    def validate_params(self, name, params=None):
        return dict(params or {})


class _StubContext:
    def __init__(self, executor):
        self.executor = executor
        self.cancel_event = None


class _StubExecutor:
    def __init__(self):
        self.cancel_event = threading.Event()
        self._t = 0.0

    def sim_time(self):
        return self._t

    def emit(self, kind, name, **data):
        return None

    @property
    def supervisor(self):
        class _Sup:
            estopped = False
            stop_reason = ""

        return _Sup()


def _make_engine(precheck_outputs, *, already_satisfied=False, steps=None):
    registry = _StubRegistry({
        "check_goal": _StubSkill("check_goal", precheck_outputs),
        "noop": _StubSkill("noop", {"done": True}),
    })
    definition = TaskDefinition(
        task_type="demo",
        steps=steps or [TaskStep("noop", {})],
        precheck=TaskStep("check_goal", {}),
    )
    context = _StubContext(_StubExecutor())
    engine = TaskEngine(registry, context=context, definitions={"demo": definition})
    return engine


def test_task_engine_short_circuits_when_goal_already_satisfied():
    engine = _make_engine({"already_satisfied": True, "skip_skills": []})
    result = engine.execute(TaskRequest(task_type="demo", parameters={}))
    assert result.success
    assert result.status == "succeeded"
    assert result.metrics["already_satisfied"] is True
    assert [s["skill"] for s in result.steps] == ["check_goal"]


def test_task_engine_skips_steps_when_object_already_held():
    skip = ["open_gripper", "approach", "grasp"]
    engine = _make_engine(
        {"already_satisfied": False, "skip_skills": list(skip)},
        steps=[TaskStep("approach", {}), TaskStep("noop", {})],
    )
    result = engine.execute(TaskRequest(task_type="demo", parameters={}))
    assert result.success
    assert result.metrics["already_satisfied"] is False
    # The 'approach' step was filtered out by the pre-condition check, 'noop' still ran.
    assert [s["skill"] for s in result.steps] == ["check_goal", "noop"]


def test_check_goal_skill_reports_held_object_as_skippable():
    skill = CheckGoalSkill()
    assert skill.name == "check_goal"
    assert "open_gripper" in SKIP_WHEN_HELD
    assert "grasp" in SKIP_WHEN_HELD
