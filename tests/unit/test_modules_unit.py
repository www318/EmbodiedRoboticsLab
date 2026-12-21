import numpy as np
import pytest

from hardware.mock.robot import MockCamera
from intelligence.agent.agent import TaskAgent
from intelligence.agent.parser import RuleBasedTaskParser, TaskParseError
from intelligence.agent.providers import LLMProviderError, ScriptedLLMProvider
from intelligence.recovery.recovery import RecoveryManager
from intelligence.skills.base import BaseSkill
from intelligence.skills.registry import ParamSpec, SkillRegistry
from intelligence.task_manager.task_engine import TaskDefinition, TaskEngine, TaskEngineConfig, TaskStep
from intelligence.world_model.world_model import WorldModel, WorldModelError
from recording.metrics import aggregate_trials, percentile, trial_record
from recording.recorder import RunRecorder
from recording.replay import list_runs, load_run
from robotics.core.types import (
    CameraFrame,
    CameraIntrinsics,
    ControlCommand,
    GripperState,
    JointState,
    ObjectState,
    Pose,
    RobotState,
    SkillResult,
    TaskRequest,
    TraceEvent,
)
from robotics.geometry import quaternion as qq
from robotics.perception.camera import optical_to_world, project, unproject, world_to_optical
from robotics.perception.pipeline import PerceptionPipeline
from robotics.perception.segmentation import connected_components, segment_color
from simulation.environments.tabletop import SCENE_CATALOG


def test_asset_root_resolution_default_and_env(tmp_path, monkeypatch):
    from simulation.mujoco_backend.model import ASSETS_ROOT, DEFAULT_SCENE_PATH, _find_assets_root

    assert (ASSETS_ROOT / "scenes" / "tabletop.xml").exists()
    assert DEFAULT_SCENE_PATH.exists()
    fake = tmp_path / "custom_assets"
    (fake / "scenes").mkdir(parents=True)
    (fake / "scenes" / "tabletop.xml").write_text("<mujoco/>", encoding="utf-8")
    monkeypatch.setenv("ERL_ASSETS_DIR", str(fake))
    assert _find_assets_root() == fake.resolve()
    monkeypatch.delenv("ERL_ASSETS_DIR")
    assert _find_assets_root() == ASSETS_ROOT


def test_camera_projection_roundtrip():
    intr = CameraIntrinsics(width=640, height=480, fx=500.0, fy=500.0, cx=320.0, cy=240.0)
    pts = np.array([[0.1, -0.2, 1.0], [-0.3, 0.25, 2.0]])
    px = project(pts, intr)
    back = unproject(px, pts[:, 2], intr)
    assert np.allclose(back, pts, atol=1e-12)
    with pytest.raises(ValueError):
        project(np.array([[0.1, 0.2, -1.0]]), intr)
    rot = qq.from_euler(0.3, -0.4, 0.5)
    pose = Pose([1.0, 2.0, 3.0], rot)
    w = optical_to_world(pts, pose)
    assert np.allclose(world_to_optical(w, pose), pts, atol=1e-12)


def test_perception_pipeline_on_mock_camera():
    # Camera looks along +z (identity pose in world) at a red square of 20x20 px at depth 1 m
    intr = CameraIntrinsics(width=160, height=120, fx=100.0, fy=100.0, cx=80.0, cy=60.0)
    cam = MockCamera(width=160, height=120, center_px=(80, 60), size_px=20, depth_m=1.0)
    frame = cam.capture()
    assert frame.intrinsics.fx == intr.fx
    pipe = PerceptionPipeline()
    res = pipe.process(frame)
    assert len(res.objects) == 1
    obj = res.objects[0]
    assert obj.object_id == "red_cube" and obj.color == "red" and obj.source == "vision"
    # Top face centre at (u=80.5, v=60.5) -> world (0.005, 0.005, 1.0); centre z = 1.0 - 0.02
    assert np.allclose(obj.position, [0.005, 0.005, 0.98], atol=0.015)
    assert obj.confidence > 0.5
    summary = res.summary()
    assert summary[0]["object_id"] == "red_cube"
    assert len(summary[0]["bbox"]) == 4 and len(summary[0]["centroid_px"]) == 2
    assert summary[0]["bbox"][2] > 0 and summary[0]["pixels"] > 0


def test_perception_blank_image_and_segmentation():
    rgb = np.full((60, 80, 3), 120, dtype=np.uint8)
    assert not segment_color(rgb, "red").any()
    assert PerceptionPipeline().process(
        CameraFrame("c", 0.0, rgb, np.full((60, 80), 1.0, np.float32),
                    CameraIntrinsics(80, 60, 50, 50, 40, 30), Pose.identity())
    ).objects == []
    rgb[10:30, 10:30] = (210, 20, 20)
    rgb[40:50, 50:60] = (20, 30, 200)
    mask = segment_color(rgb, "red")
    comps = connected_components(mask, min_area=10)
    assert len(comps) == 1 and comps[0].area > 350 and comps[0].bbox == (10, 10, 20, 20)
    assert segment_color(rgb, "blue").any()
    with pytest.raises(ValueError):
        segment_color(rgb, "purple")


def test_world_model_tracking():
    catalog = {
        "objects": {"red_cube": {"color": "red"}, "blue_cube": {"color": "blue"}},
        "obstacles": {"pillar": {"position": [0.4, 0.0, 0.5], "half_extents": [0.02, 0.02, 0.1]}},
    }
    wm = WorldModel("tabletop", catalog=catalog)
    assert "pillar" in wm.state.obstacles
    v0 = wm.state.version
    red = ObjectState("red_cube", "cube", [0.5, 0.08, 0.42], color="red", confidence=0.9, timestamp=1.0, source="vision")
    blue = ObjectState("blue_cube", "cube", [0.46, -0.1, 0.42], color="blue", confidence=0.8, timestamp=1.0, source="vision")
    wm.update_from_detections([red, blue], timestamp=1.0)
    assert wm.state.version > v0
    assert wm.get_or_raise("red_cube").position.tolist() == [0.5, 0.08, 0.42]
    assert wm.find_object(color="blue").object_id == "blue_cube"
    assert wm.find_object("red_cube").status == "visible"
    # blue disappears from view -> missing
    wm.update_from_detections([red], timestamp=2.0)
    assert wm.get_object("blue_cube").status == "missing"
    assert wm.get_object("red_cube").status == "visible"
    # held object is not overwritten by a stale detection, and moving it updates state
    wm.mark_held("red_cube", timestamp=2.5)
    assert wm.state.robot.holding_object == "red_cube"
    wm.update_from_detections([ObjectState("red_cube", "cube", [0.5, 0.08, 0.42], color="red", source="vision", timestamp=3.0)], timestamp=3.0)
    assert wm.get_object("red_cube").status == "held"
    wm.mark_placed("red_cube", np.array([0.55, -0.30, 0.42]), timestamp=4.0)
    assert wm.get_object("red_cube").status == "placed"
    assert wm.state.robot.holding_object is None
    assert [o.object_id for o in wm.placed_objects()] == ["red_cube"]
    snap = wm.snapshot()
    snap.objects["red_cube"].status = "tampered"
    assert wm.get_object("red_cube").status == "placed"
    d = wm.to_dict()
    assert d["robot"] == {"status": "idle", "holding_object": None}
    with pytest.raises(WorldModelError):
        wm.mark_held("ghost")
    wm.reset()
    assert wm.state.objects == {} and "pillar" in wm.state.obstacles


class _FakeExecutor:
    def __init__(self):
        self.events = []
        self.t = 0.0
        self.supervisor = type("S", (), {"estopped": False, "stop_reason": None})()
        import threading

        self.cancel_event = threading.Event()
        self.calls = []

    def emit(self, kind, name, **data):
        self.events.append((kind, name, data))

    def sim_time(self):
        return self.t


class _FakeSkill(BaseSkill):
    def __init__(self, name, behavior=None, params=None):
        self.name = name
        self.params = params or {}
        self.behavior = behavior
        self.calls = []

    def run(self, ctx, params):
        self.calls.append(params)
        if self.behavior is not None:
            return self.behavior(self, ctx, params)
        return SkillResult(self.name, True, "ok")


class _FakeContext:
    def __init__(self, ex):
        self.executor = ex
        self.cancel_event = ex.cancel_event
        self.memory = {}


def _engine_with_skills(skills, steps, *, required=(), recoverable=False, max_recoveries=2, retry_from="approach"):
    ex = _FakeExecutor()
    ctx = _FakeContext(ex)
    registry = SkillRegistry()
    for s in skills:
        registry.register(s)
    definitions = {"demo": TaskDefinition("demo", steps, required_parameters=required, recoverable=recoverable)}
    engine = TaskEngine(
        registry, ctx, definitions=definitions,
        recovery=RecoveryManager(max_recoveries=max_recoveries, retry_from=retry_from),
        config=TaskEngineConfig(default_timeout=10.0, max_recoveries=max_recoveries),
    )
    return engine, ex, ctx


def test_task_engine_runs_steps_and_substitutes_params():
    detect = _FakeSkill("detect_object", params={"object_id": ParamSpec(str, required=True)})
    approach = _FakeSkill("approach", params={"object_id": ParamSpec(str, required=True)})
    steps = [TaskStep("detect_object", {"object_id": "{object}"}), TaskStep("approach", {"object_id": "{object}"})]
    engine, ex, ctx = _engine_with_skills([detect, approach], steps, required=("object",))
    result = engine.execute(TaskRequest("demo", {"object": "red_cube"}))
    assert result.success and result.status == "succeeded"
    assert result.failure_reason is None
    assert detect.calls == [{"object_id": "red_cube"}]
    assert approach.calls == [{"object_id": "red_cube"}]
    kinds = [e[1] for e in ex.events]
    assert kinds[0] == "started" and kinds[-1] == "finished"
    assert kinds.count("step_started") == 2 and kinds.count("step_finished") == 2


def test_task_engine_validation_rejects_before_motion():
    skill = _FakeSkill("detect_object", params={"object_id": ParamSpec(str, required=True, choices=("red_cube", "blue_cube"))})
    steps = [TaskStep("detect_object", {"object_id": "{object}"})]
    engine, ex, ctx = _engine_with_skills([skill], steps, required=("object",))
    # unknown task
    r = engine.execute(TaskRequest("nope", {}))
    assert not r.success and r.failure_reason == "unknown_task"
    # missing parameter
    r = engine.execute(TaskRequest("demo", {}))
    assert not r.success and r.failure_reason == "invalid_parameters"
    # bad choice
    r = engine.execute(TaskRequest("demo", {"object": "green_cube"}))
    assert not r.success and r.failure_reason == "invalid_parameters"
    assert skill.calls == []
    # unknown parameter inside a step definition
    engine_extra, _, _ = _engine_with_skills([skill], [TaskStep("detect_object", {"object_id": "red_cube", "motor": [1]})])
    r_extra = engine_extra.execute(TaskRequest("demo", {}))
    assert not r_extra.success and r_extra.failure_reason == "invalid_parameters"
    # invalid skill name in definition
    engine2, ex2, _ = _engine_with_skills([], [TaskStep("ghost_skill")])
    r2 = engine2.execute(TaskRequest("demo", {}))
    assert not r2.success and r2.failure_reason == "invalid_parameters"


def test_task_engine_recovery_restarts_from_approach():
    attempt = {"n": 0}

    def grasp_behavior(skill, ctx, params):
        attempt["n"] += 1
        if attempt["n"] == 1:
            return SkillResult("grasp", False, "slip", "grasp_failed")
        return SkillResult("grasp", True, "grasped")

    detect = _FakeSkill("detect_object", params={"object_id": ParamSpec(str, required=True)})
    approach = _FakeSkill("approach", params={"object_id": ParamSpec(str, required=True)})
    grasp = _FakeSkill("grasp", behavior=grasp_behavior, params={"object_id": ParamSpec(str, required=True)})
    open_g = _FakeSkill("open_gripper", params={"opening": ParamSpec(float, required=False, default=0.04)})
    home = _FakeSkill("home")
    steps = [
        TaskStep("detect_object", {"object_id": "{object}"}),
        TaskStep("open_gripper", {"opening": 0.04}),
        TaskStep("approach", {"object_id": "{object}"}),
        TaskStep("grasp", {"object_id": "{object}"}),
    ]
    engine, ex, ctx = _engine_with_skills([detect, approach, grasp, open_g, home], steps,
                                          required=("object",), recoverable=True, max_recoveries=2)
    result = engine.execute(TaskRequest("demo", {"object": "red_cube"}))
    assert result.success, result.message
    assert result.metrics["recoveries"] == 1
    assert attempt["n"] == 2
    assert approach.calls == [{"object_id": "red_cube"}, {"object_id": "red_cube"}]
    assert any(s["recovery"] for s in result.steps)
    recovery_events = [e for e in ex.events if e[1] == "recovery"]
    assert len(recovery_events) == 1


def test_task_engine_gives_up_after_recovery_budget():
    def always_fail(skill, ctx, params):
        return SkillResult("grasp", False, "no contact", "grasp_failed")

    detect = _FakeSkill("detect_object", params={"object_id": ParamSpec(str, required=True)})
    approach = _FakeSkill("approach", params={"object_id": ParamSpec(str, required=True)})
    grasp = _FakeSkill("grasp", behavior=always_fail, params={"object_id": ParamSpec(str, required=True)})
    open_g = _FakeSkill("open_gripper", params={"opening": ParamSpec(float, required=False, default=0.04)})
    home = _FakeSkill("home")
    steps = [
        TaskStep("detect_object", {"object_id": "{object}"}),
        TaskStep("open_gripper"),
        TaskStep("approach", {"object_id": "{object}"}),
        TaskStep("grasp", {"object_id": "{object}"}),
    ]
    engine, _, _ = _engine_with_skills([detect, approach, grasp, open_g, home], steps,
                                       required=("object",), recoverable=True, max_recoveries=2)
    result = engine.execute(TaskRequest("demo", {"object": "red_cube"}))
    assert not result.success
    assert result.failure_reason == "grasp_failed"
    assert result.metrics["recoveries"] == 2


def test_task_engine_cancel_safety_and_non_retryable():
    import threading

    def cancel_cb(skill, ctx, params):
        ctx.cancel_event.set()
        return SkillResult(skill.name, False, "cancelled", "cancelled")

    steps = [TaskStep("approach", {"object_id": "{object}"}), TaskStep("grasp", {"object_id": "{object}"})]
    approach = _FakeSkill("approach", behavior=cancel_cb, params={"object_id": ParamSpec(str, required=True)})
    grasp = _FakeSkill("grasp", params={"object_id": ParamSpec(str, required=True)})
    engine, _, _ = _engine_with_skills([approach, grasp], steps, required=("object",), recoverable=True)
    res = engine.execute(TaskRequest("demo", {"object": "red_cube"}))
    assert res.status == "cancelled" and res.failure_reason == "cancelled"
    assert grasp.calls == []

    # Non-retryable failure aborts immediately without recovery
    failing = _FakeSkill("approach", behavior=lambda s, c, p: SkillResult("approach", False, "bad", "invalid_parameters"),
                         params={"object_id": ParamSpec(str, required=True)})
    engine2, ex2, _ = _engine_with_skills([failing, grasp], steps, required=("object",), recoverable=True)
    res2 = engine2.execute(TaskRequest("demo", {"object": "red_cube"}))
    assert not res2.success and res2.failure_reason == "invalid_parameters"
    assert res2.metrics["recoveries"] == 0

    # Safety stop aborts
    def trigger_estop(skill, ctx, params):
        ctx.executor.supervisor.estopped = True
        ctx.executor.supervisor.stop_reason = "manual"
        return SkillResult(skill.name, False, "safety stop latched", "safety_stop")

    estop_skill = _FakeSkill("approach", behavior=trigger_estop, params={"object_id": ParamSpec(str, required=True)})
    engine3, _, _ = _engine_with_skills([estop_skill, grasp], steps, required=("object",), recoverable=True)
    res3 = engine3.execute(TaskRequest("demo", {"object": "red_cube"}))
    assert not res3.success and res3.failure_reason == "safety_stop"

    # Cancel event set before execution
    ex_ev = threading.Event()
    ex_ev.set()
    ok_skill = _FakeSkill("approach", params={"object_id": ParamSpec(str, required=True)})
    engine4, _, _ = _engine_with_skills([ok_skill], [TaskStep("approach", {"object_id": "{object}"})], required=("object",))
    res4 = engine4.execute(TaskRequest("demo", {"object": "red_cube"}), cancel_event=ex_ev)
    assert res4.status == "cancelled"
    assert ok_skill.calls == []


def test_rule_parser_chinese_and_english():
    parser = RuleBasedTaskParser(SCENE_CATALOG)
    req = parser.parse("找到桌面上的红色方块，绕开障碍物，将其抓取并放置到右侧容器中。")
    assert req.task_type == "pick_and_place"
    assert req.parameters == {"object": "red_cube", "destination": "right_bin"}
    assert parser.parse("把蓝色方块放进左边容器").parameters == {"object": "blue_cube", "destination": "left_bin"}
    assert parser.parse("pick the red cube and put it in the right bin").parameters == {
        "object": "red_cube", "destination": "right_bin"}
    assert parser.parse("把红方块放到左容器").parameters == {"object": "red_cube", "destination": "left_bin"}
    assert parser.parse("检测红色方块").parameters == {"object": "red_cube"}
    assert parser.parse("find the blue cube").task_type == "detect"
    assert parser.parse("回到初始位置").task_type == "home"
    assert parser.parse("停止").task_type == "stop"
    assert parser.parse("抓取红色方块").task_type == "pick"
    for bad in ["", "把绿色方块放到右侧容器", "把红色方块扔到厨房", "给我泡杯咖啡", "put the banana in the bin", ]:
        with pytest.raises(TaskParseError):
            parser.parse(bad)


def test_agent_whitelist_and_llm_fallback():
    parser = RuleBasedTaskParser(SCENE_CATALOG)
    agent = TaskAgent(parser, catalog=SCENE_CATALOG)
    req = agent.parse_instruction("把红色方块放到右侧容器")
    assert req.task_type == "pick_and_place" and agent.last_parse_source == "rules"
    with pytest.raises(TaskParseError):
        agent.parse_instruction("把绿色方块放到右侧容器")

    # LLM structured output accepted when valid
    good_llm = ScriptedLLMProvider({"task_type": "pick_and_place", "parameters": {"object": "blue_cube", "destination": "left_bin"}})
    agent.llm_provider = good_llm
    req = agent.parse_instruction("把蓝色的拿去左边")
    assert req.task_type == "pick_and_place" and req.parameters == {"object": "blue_cube", "destination": "left_bin"}
    assert agent.last_parse_source == "llm"
    assert good_llm.calls == ["把蓝色的拿去左边"]

    # LLM attempting motor control is rejected; rule parser fallback handles the instruction
    bad_llm = ScriptedLLMProvider({"task_type": "pick_and_place", "parameters": {"object": "red_cube", "destination": "right_bin", "motor": [1]},
                                   "motor_commands": [0.1]})
    agent.llm_provider = bad_llm
    req = agent.parse_instruction("把红色方块放到右侧容器")
    assert agent.last_parse_source == "rules" and req.task_type == "pick_and_place"
    assert agent.last_llm_error is not None

    # LLM returns a disallowed task type -> rejected and falls back
    agent.llm_provider = ScriptedLLMProvider({"task_type": "move_joint", "parameters": {"q": [0] * 7}})
    req = agent.parse_instruction("把红色方块放到右侧容器")
    assert agent.last_parse_source == "rules"

    # LLM provider raising an error -> fallback to rules
    class FailingProvider:
        def parse_instruction(self, instruction, context):
            raise LLMProviderError("no key", code="LLM_NOT_CONFIGURED")

    agent.llm_provider = FailingProvider()
    req = agent.parse_instruction("put the blue cube in the left bin")
    assert agent.last_parse_source == "rules"
    assert req.parameters["destination"] == "left_bin"

    # Unparseable instruction with failing LLM still yields a TaskParseError
    with pytest.raises(TaskParseError):
        agent.parse_instruction("打开音乐播放器")


def test_recorder_replay_and_metrics(tmp_path):
    rec = RunRecorder(tmp_path / "recordings")
    run_dir = rec.start({"seed": 7}, {"task_type": "pick_and_place"})
    state = RobotState(
        timestamp=0.01,
        joints=JointState(np.zeros(7), np.zeros(7), np.zeros(7)),
        gripper=GripperState(opening=0.04),
        end_effector_pose=Pose([0.1, 0.2, 0.3], [1, 0, 0, 0]),
    )
    rec.record_state(state, {"red_cube": np.array([0.5, 0.08, 0.42])})
    rec.record_action(ControlCommand("torque", np.zeros(8)), 0.01)
    rec.record_event(TraceEvent(0.01, 1.0, "task", "started", "run1", {"a": 1}))
    rec.record_state(state, {"red_cube": np.array([0.5, 0.08, 0.42])})
    run_dir = rec.finish(None, {"events": 1})
    assert (run_dir / "manifest.json").exists() and (run_dir / "robot_state.h5").exists()
    assert (run_dir / "events.jsonl").exists() and (run_dir / "metrics.json").exists()
    runs = list_runs(tmp_path / "recordings")
    assert len(runs) == 1
    loaded = load_run(run_dir)
    assert loaded.num_samples == 2
    assert np.allclose(loaded.states["object_red_cube"][0], [0.5, 0.08, 0.42])
    assert loaded.actions["values"].shape == (1, 8)
    assert loaded.task["task_type"] == "pick_and_place"
    assert loaded.events[0]["kind"] == "task"
    summary = loaded.summary()
    assert summary["num_state_samples"] == 2 and summary["num_events"] == 1
    sample = loaded.state_at(0.01)
    assert sample["q"].shape == (7,)


def test_aggregate_metrics():
    trials = [
        trial_record(success=True, failure_reason=None, sim_duration=15.0, wall_duration=0.6, recoveries=0, seed=None,
                     object_id="red_cube", destination="right_bin", physics_in_bin=True,
                     object_position=[0.55, -0.30, 0.42], detect_error_m=0.003, planning_times=[0.01, 0.02]),
        trial_record(success=False, failure_reason="grasp_failed", sim_duration=8.0, wall_duration=0.3, recoveries=2,
                     seed=1, object_id="red_cube", destination="right_bin", physics_in_bin=False,
                     object_position=[0.5, 0.08, 0.42], detect_error_m=None, planning_times=[0.05]),
    ]
    agg = aggregate_trials(trials)
    assert agg["trials"] == 2 and agg["successes"] == 1
    assert agg["success_rate"] == 0.5
    assert agg["physics_in_bin_rate"] == 0.5
    assert agg["verification_mismatches"] == 0
    assert agg["recoveries_total"] == 2 and agg["trials_with_recovery"] == 1
    assert agg["failure_counts"] == {"grasp_failed": 1}
    assert agg["planning_count"] == 3
    assert agg["detect_mean_error_mm"] == pytest.approx(3.0)
    assert percentile([1, 2, 3, 4], 50) == pytest.approx(2.5)
    assert np.isnan(percentile([], 95))
    assert aggregate_trials([]) == {"trials": 0}
