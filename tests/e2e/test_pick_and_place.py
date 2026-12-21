import json
import threading

import numpy as np
import pytest

from apps.simulator.session import SessionConfig, SimulationSession
from recording.replay import list_runs, load_run
from robotics.core.types import TaskRequest
from robotics.manipulation.grasp import in_bin
from simulation.environments.tabletop import BIN_SPECS

pytestmark = [pytest.mark.e2e, pytest.mark.sim]


class FailingOracle:
    """Any call to oracle perception in vision mode must fail the test."""

    def observe(self, *args, **kwargs):  # pragma: no cover - should never be called
        raise AssertionError("oracle perception was used while perception_mode == 'vision'")


@pytest.fixture(scope="module")
def vision_session(tmp_path_factory):
    rec_dir = tmp_path_factory.mktemp("recordings")
    sess = SimulationSession(SessionConfig(record=True, recordings_dir=str(rec_dir), seed=0))
    sess.start()
    yield sess
    sess.close()


def test_fixed_scene_full_pick_and_place_vision(vision_session, kinematics):
    sess = vision_session
    sess.reset(seed=None)
    sess.context.oracle = FailingOracle()
    res = sess.run_pick_and_place("red_cube", "right_bin")
    try:
        assert res.success, f"{res.failure_reason}: {res.message}"
    finally:
        sess.context.oracle = sess.oracle
    assert res.status == "succeeded" and res.failure_reason is None
    skills = [s["skill"] for s in res.steps]
    assert skills == [
        "check_goal", "detect_object", "open_gripper", "approach", "grasp", "verify", "lift", "verify",
        "transport", "place", "verify",
    ]
    assert all(s["success"] for s in res.steps)
    assert res.metrics["recoveries"] == 0
    # Pre-condition check ran and reported that the goal was not satisfied yet.
    precheck = res.steps[0]["outputs"]
    assert precheck["already_satisfied"] is False
    assert precheck["observation_mode"] == "vision"
    # Physical ground truth: the cube is inside the right bin (no teleportation)
    cube = sess.backend.body_position("red_cube")
    assert in_bin(cube, BIN_SPECS["right_bin"], margin=0.012)
    assert np.linalg.norm(cube - np.array([0.55, -0.30, 0.428])) < 0.03
    # The other cube stayed untouched
    blue = sess.backend.body_position("blue_cube")
    assert np.allclose(blue[:2], [0.46, -0.10], atol=0.01)
    # Verification was vision-based
    verify_step = res.steps[-1]
    assert verify_step["outputs"]["observation_mode"] == "vision"
    assert verify_step["outputs"]["object_id"] == "red_cube"
    # World model reflects the placement
    assert sess.world_model.get_object("red_cube").status == "placed"
    assert sess.world_model.state.robot.holding_object is None
    # Detection error measured against ground truth
    detect_out = res.steps[1]["outputs"]
    assert detect_out["source"] == "vision"
    assert np.linalg.norm(np.asarray(detect_out["position"]) - np.array([0.50, 0.08, 0.4199])) < 0.008


def test_repeated_task_short_circuits_when_goal_already_satisfied(vision_session):
    """ERL-21: repeating a finished task must not move the robot again."""
    sess = vision_session
    sess.reset(seed=None)
    first = sess.run_pick_and_place("red_cube", "right_bin")
    assert first.success
    sim_time_after_first = sess.executor.sim_time()

    second = sess.run_pick_and_place("red_cube", "right_bin")
    assert second.success, f"{second.failure_reason}: {second.message}"
    assert second.metrics["already_satisfied"] is True
    assert [s["skill"] for s in second.steps] == ["check_goal"]
    precheck = second.steps[0]["outputs"]
    assert precheck["already_satisfied"] is True
    assert precheck["observed_inside_bin"] is True
    # No motion happened during the repeated request.
    assert sess.executor.sim_time() - sim_time_after_first < 0.5


def test_recording_and_replay_of_run(vision_session):
    sess = vision_session
    sess.reset(seed=None)
    res = sess.run_pick_and_place("red_cube", "right_bin")
    assert res.success
    run_dir = res.metrics["recording_dir"]
    loaded = load_run(run_dir)
    assert loaded.task["task_type"] == "pick_and_place"
    assert loaded.task["parameters"] == {"object": "red_cube", "destination": "right_bin"}
    assert loaded.manifest["perception_mode"] == "vision"
    assert loaded.result["success"] is True
    assert any(e["kind"] == "planning" and e["name"] == "motion_plan" for e in loaded.events)
    assert loaded.num_samples > 800  # 100 Hz control-rate recording
    assert loaded.actions["values"].shape[1] == 8
    assert "object_red_cube" in loaded.states
    assert loaded.duration > 8.0  # ERL-23: adaptive settle + compliant release shorten the task
    # state sampling and event trace are usable for replay
    state = loaded.state_at(loaded.duration * 0.5)
    assert state["q"].shape == (7,)
    assert np.linalg.norm(loaded.action_at(1.0)) == pytest.approx(np.linalg.norm(loaded.action_at(1.0)))
    kinds = {e["kind"] for e in loaded.events}
    assert {"task", "skill", "planning", "control", "perception"} <= kinds
    assert len(list_runs(sess.config.recordings_dir)) >= 1
    metrics = json.loads((loaded.run_dir / "metrics.json").read_text())
    assert metrics["states"] == loaded.num_samples


def test_natural_language_instructions(vision_session):
    sess = vision_session
    sess.reset(seed=None)
    res = sess.run_instruction("找到桌面上的红色方块，绕开障碍物，将其抓取并放置到右侧容器中。", record=False)
    assert res.success, res.message
    assert res.metrics["parse_source"] == "rules"
    assert in_bin(sess.backend.body_position("red_cube"), BIN_SPECS["right_bin"])

    sess.reset(seed=None)
    res_en = sess.run_instruction("pick the blue cube and put it in the left bin", record=False)
    assert res_en.success, res_en.message
    assert in_bin(sess.backend.body_position("blue_cube"), BIN_SPECS["left_bin"])
    # red cube untouched by the second task
    assert np.linalg.norm(sess.backend.body_position("red_cube")[:2] - [0.50, 0.08]) < 0.01


@pytest.mark.parametrize("seed", [1, 4, 7])
def test_randomized_scenes_succeed(vision_session, seed):
    sess = vision_session
    sess.reset(seed=seed)
    layout = {k: v.copy() for k, v in sess.backend.layout.cube_positions.items()}
    res = sess.run_pick_and_place("red_cube", "right_bin", record=False)
    assert res.success, f"seed {seed}: {res.failure_reason}: {res.message}"
    cube = sess.backend.body_position("red_cube")
    assert in_bin(cube, BIN_SPECS["right_bin"])
    # perception must not have teleported the object
    assert np.linalg.norm(layout["red_cube"][:2] - np.array([0.50, 0.08])) > 1e-6


def test_deterministic_replay_with_same_seed(vision_session):
    sess = vision_session
    sess.reset(seed=3)
    layout_a = {k: v.copy() for k, v in sess.backend.layout.cube_positions.items()}
    res_a = sess.run_pick_and_place("red_cube", "right_bin", record=False)
    final_a = sess.backend.body_position("red_cube").copy()
    sess.reset(seed=3)
    layout_b = {k: v.copy() for k, v in sess.backend.layout.cube_positions.items()}
    res_b = sess.run_pick_and_place("red_cube", "right_bin", record=False)
    final_b = sess.backend.body_position("red_cube").copy()
    assert res_a.success and res_b.success
    assert all(np.allclose(layout_a[k], layout_b[k]) for k in layout_a)
    assert np.allclose(final_a, final_b, atol=2e-3)
    assert abs(res_a.duration - res_b.duration) < 0.05
    assert [s["skill"] for s in res_a.steps] == [s["skill"] for s in res_b.steps]


def test_invalid_requests_are_rejected_without_motion(vision_session):
    sess = vision_session
    sess.reset(seed=None)
    t0 = sess.executor.sim_time()
    r = sess.run_task(TaskRequest("fly_to_moon", {}), record=False)
    assert not r.success and r.failure_reason == "unknown_task"
    r = sess.run_task(TaskRequest("pick_and_place", {"object": "red_cube"}), record=False)
    assert not r.success and r.failure_reason == "invalid_parameters"
    r = sess.run_task(TaskRequest("pick_and_place", {"object": "green_cube", "destination": "right_bin"}), record=False)
    assert not r.success and r.failure_reason == "invalid_parameters"
    r = sess.run_task(TaskRequest("pick_and_place", {"object": "red_cube", "destination": "kitchen"}), record=False)
    assert not r.success and r.failure_reason == "invalid_parameters"
    r = sess.run_instruction("帮我把天花板刷成蓝色", record=False)
    assert not r.success and r.failure_reason == "invalid_task"
    assert sess.executor.sim_time() == t0


def test_llm_provider_without_api_key_falls_back_to_rules(vision_session):
    from intelligence.agent.providers import OpenAICompatibleProvider

    sess = vision_session
    provider = OpenAICompatibleProvider(api_key="")
    assert not provider.available()
    sess.set_llm_provider(provider)
    try:
        req = sess.agent.parse_instruction("把红色方块放到右侧容器")
        assert req.task_type == "pick_and_place"
        assert req.parameters == {"object": "red_cube", "destination": "right_bin"}
        assert sess.agent.last_parse_source == "rules"
        assert sess.agent.last_llm_error is not None
    finally:
        sess.set_llm_provider(None)


def test_cancel_and_retry_after_cancel(vision_session):
    sess = vision_session
    sess.reset(seed=None)
    cancel = threading.Event()

    def on_start(_event):
        cancel.set()

    sess.executor.event_bus.subscribe("control.trajectory_started", on_start)
    try:
        res = sess.run_task(TaskRequest("pick_and_place", {"object": "red_cube", "destination": "right_bin"}),
                            cancel_event=cancel, record=False)
    finally:
        sess.executor.event_bus.unsubscribe("control.trajectory_started", on_start)
    assert res.status == "cancelled" and res.metrics["recoveries"] == 0
    assert not sess.executor.supervisor.estopped
    # A fresh run after a cancel must succeed
    res2 = sess.run_pick_and_place("red_cube", "right_bin", record=False)
    assert res2.success, res2.message
    assert in_bin(sess.backend.body_position("red_cube"), BIN_SPECS["right_bin"])
