import time

import pytest
from fastapi.testclient import TestClient

from apps.server.app import create_app
from apps.server.worker import ServerConfig

pytestmark = [pytest.mark.e2e, pytest.mark.sim]


@pytest.fixture(scope="module")
def server(tmp_path_factory):
    rec_dir = tmp_path_factory.mktemp("server_recordings")
    cfg = ServerConfig(realtime=False, record=True, recordings_dir=str(rec_dir), capture_frames=True)
    app = create_app(cfg)
    with TestClient(app) as client:
        yield client, rec_dir


def _wait_task(client: TestClient, task_id: str, timeout: float = 15.0) -> dict:
    deadline = time.time() + timeout
    last = {}
    while time.time() < deadline:
        last = client.get(f"/api/tasks/{task_id}").json()
        if last.get("status") in ("succeeded", "failed", "cancelled"):
            return last
        time.sleep(0.03)
    raise AssertionError(f"task did not finish in time: {last}")


def test_metadata_and_robot_state(server):
    client, _ = server
    assert client.get("/api/health").json()["status"] == "ok"
    system = client.get("/api/system").json()
    assert "pick_and_place" in system["task_types"]
    assert "approach" in system["skills"]
    assert system["perception_mode"] == "vision"
    robots = client.get("/api/robots").json()
    assert robots[0]["id"] == "panda_1" and robots[0]["dof"] == 7
    scenes = client.get("/api/scenes").json()
    assert scenes[0]["scene_id"] == "tabletop"
    assert set(scenes[0]["bins"]) == {"right_bin", "left_bin"}
    state = client.get("/api/robots/panda_1/state").json()
    assert state["ready"] is True
    assert len(state["robot"]["links"]) == 11
    link_names = [link["name"] for link in state["robot"]["links"]]
    assert "left_finger" in link_names and "right_finger" in link_names
    assert len(state["robot"]["q"]) == 7
    assert state["simulation"]["physics_hz"] == 500.0
    assert state["simulation"]["control_hz"] == 100.0
    # ERL-19: physics ground truth is exposed separately from the vision world model.
    physics = state["physics"]
    assert physics["source"] == "mujoco_ground_truth"
    assert {o["id"] for o in physics["objects"]} == {"red_cube", "blue_cube"}
    for obj in physics["objects"]:
        assert len(obj["position"]) == 3 and len(obj["quaternion"]) == 4
        assert 0.3 < obj["position"][0] < 0.8
    # The vision belief stays separate from the ground truth.
    assert "physics" not in state["world"]
    assert client.get("/api/robots/unknown/state").status_code == 404
    assert client.get("/api/scenes/kitchen").status_code == 404
    cameras = client.get("/api/cameras").json()
    assert {c["id"] for c in cameras} == {"rgbd", "overview"}
    visual = client.get("/api/robots/panda_1/visual").json()
    assert visual["asset_base"] == "/robot-assets"
    assert len(visual["geoms"]) > 20
    assert {"link1", "link7", "hand", "left_finger"} <= {g["body"] for g in visual["geoms"]}
    mesh_file = visual["geoms"][0]["mesh"]
    asset = client.get(f"/robot-assets/{mesh_file}")
    assert asset.status_code == 200 and len(asset.content) > 1000


def test_task_lifecycle_recording_and_invalid_requests(server):
    client, rec_dir = server
    client.post("/api/simulation/reset", json={"seed": None})

    bad = client.post("/api/tasks", json={"instruction": "帮我把天花板刷成蓝色"})
    assert bad.status_code == 400 and bad.json()["detail"]["code"] == "invalid_task"
    bad2 = client.post("/api/tasks", json={"task_type": "fly_to_moon", "parameters": {}})
    assert bad2.status_code == 400 and bad2.json()["detail"]["code"] == "invalid_parameters"
    bad3 = client.post("/api/tasks", json={"task_type": "pick_and_place", "parameters": {"object": "red_cube"}})
    assert bad3.status_code == 400 and bad3.json()["detail"]["code"] == "invalid_parameters"
    bad4 = client.post("/api/tasks", json={})
    assert bad4.status_code == 400

    parsed = client.post("/api/agent/parse", json={"instruction": "把蓝色方块放到左边容器"}).json()
    assert parsed["task_type"] == "pick_and_place"
    assert parsed["parameters"] == {"object": "blue_cube", "destination": "left_bin"}
    assert parsed["parse_source"] == "rules"
    assert client.post("/api/agent/parse", json={"instruction": "打开音乐播放器"}).status_code == 400

    submit = client.post("/api/tasks", json={"instruction": "找到桌面上的红色方块，绕开障碍物，将其抓取并放置到右侧容器中。"})
    assert submit.status_code == 202
    summary = submit.json()
    assert summary["status"] == "queued" and summary["parse_source"] == "rules"
    task_id = summary["id"]
    busy = client.post("/api/tasks", json={"task_type": "home"})
    assert busy.status_code == 409 and busy.json()["detail"]["code"] == "robot_busy"

    task = _wait_task(client, task_id)
    assert task["status"] == "succeeded" and task["success"] is True
    assert [s["skill"] for s in task["steps"]] == [
        "check_goal", "detect_object", "open_gripper", "approach", "grasp", "verify", "lift", "verify",
        "transport", "place", "verify",
    ]
    assert task["sim_duration"] > 8.0
    run_dir = task["recording_dir"]
    assert run_dir and "run_" in run_dir
    assert (task.get("recording_dir") and len(list(rec_dir.glob("run_*"))) >= 1)

    recordings = client.get("/api/recordings").json()
    assert len(recordings) >= 1
    rec = [r for r in recordings if r["run_id"] == task_id][0]
    assert rec["task_type"] == "pick_and_place" and rec["success"] is True
    assert rec["perception_mode"] == "vision"
    trace = client.get(f"/api/runs/{task_id}/trace").json()
    assert len(trace["steps"]) == 11
    assert any(e["kind"] == "planning" and e["name"] == "motion_plan" for e in trace["events"])
    assert any(e["kind"] == "perception" for e in trace["events"])
    detail = client.get(f"/api/recordings/{rec['name']}").json()
    assert detail["run"]["name"] == rec["name"]
    replay = client.get(f"/api/recordings/{rec['name']}/replay?max_samples=50").json()
    assert replay["total_samples"] > 800
    assert len(replay["samples"]) == 50
    assert "ee_pos" in replay["samples"][-1] and "q" in replay["samples"][-1]
    assert client.get("/api/runs/does-not-exist/trace").status_code == 404
    assert client.get("/api/recordings/run_999999").status_code == 404

    # After the task, the world model shows the placed cube and task record is inspectable
    final_state = client.get("/api/robots/panda_1/state").json()
    red = [o for o in final_state["world"]["objects"] if o["id"] == "red_cube"][0]
    assert red["status"] == "placed"
    assert abs(red["position"][1] + 0.30) < 0.03


def test_cancel_task(server):
    client, _ = server
    client.post("/api/simulation/reset", json={"seed": None})
    submit = client.post("/api/tasks", json={"task_type": "pick_and_place", "parameters": {"object": "red_cube", "destination": "right_bin"}})
    task_id = submit.json()["id"]
    deadline = time.time() + 5
    while time.time() < deadline:
        if client.get(f"/api/tasks/{task_id}").json()["status"] == "running":
            break
        time.sleep(0.02)
    cancel = client.post(f"/api/tasks/{task_id}/cancel").json()
    assert cancel["cancel_requested"] is True
    task = _wait_task(client, task_id)
    assert task["status"] == "cancelled" and task["failure_reason"] == "cancelled"
    assert client.post("/api/tasks/ghost/cancel").status_code == 404
    again = client.post(f"/api/tasks/{task_id}/cancel").json()
    assert again["cancel_requested"] is False
    state = client.get("/api/robots/panda_1/state").json()
    assert state["simulation"]["estopped"] is False
    # A fresh task after cancellation succeeds
    home = client.post("/api/tasks", json={"task_type": "home"}).json()
    assert _wait_task(client, home["id"])["status"] == "succeeded"


def test_emergency_stop_and_restart(server):
    client, _ = server
    client.post("/api/simulation/reset", json={"seed": None})
    task_id = client.post("/api/tasks", json={"task_type": "pick_and_place", "parameters": {"object": "red_cube", "destination": "right_bin"}}).json()["id"]
    time.sleep(0.15)
    stopped = client.post("/api/robots/panda_1/stop", json={"reason": "test_api_estop"}).json()
    assert stopped["simulation"]["estopped"] is True
    assert stopped["simulation"]["state"] == "stopped"
    assert stopped["simulation"]["stop_reason"] == "test_api_estop"
    task = _wait_task(client, task_id)
    assert task["status"] == "failed" and task["failure_reason"] == "safety_stop"
    blocked = client.post("/api/tasks", json={"task_type": "home"})
    assert blocked.status_code == 409 and blocked.json()["detail"]["code"] == "robot_stopped"
    assert client.post("/api/robots/unknown/stop").status_code == 404

    assert client.post("/api/simulation/start").status_code == 409
    assert client.post("/api/simulation/reset", json={"seed": None}).status_code == 409
    cleared = client.post("/api/simulation/clear-stop").json()["simulation"]
    assert not cleared["estopped"] and cleared["state"] == "paused"
    assert client.post("/api/tasks", json={"task_type": "home"}).status_code == 409
    restarted = client.post("/api/simulation/start").json()
    assert restarted["simulation"]["estopped"] is False
    assert restarted["simulation"]["state"] == "running"
    reset = client.post("/api/simulation/reset", json={"seed": 5}).json()
    assert reset["simulation"]["sim_time"] == 0.0 and reset["simulation"]["seed"] == 5
    assert client.post("/api/tasks", json={"task_type": "home"}).json()["task_type"] == "home"
    time.sleep(0.6)
    client.post("/api/simulation/reset", json={"seed": None})


def test_planning_preview(server):
    client, _ = server
    client.post("/api/simulation/reset", json={"seed": None})
    res = client.post("/api/planning/preview", json={"x": 0.50, "y": 0.08, "z": 0.60})
    assert res.status_code == 200
    plan = res.json()
    assert plan["success"] is True
    assert plan["waypoints"] >= 2 and len(plan["path"]) == plan["waypoints"]
    assert plan["edges_valid"] is True
    assert plan["trajectory_duration"] > 0.3
    assert plan["planning_time"] < 2.0
    assert len(plan["goal_q"]) == 7

    far = client.post("/api/planning/preview", json={"x": 2.0, "y": 0.0, "z": 1.0}).json()
    assert far["success"] is False and far["waypoints"] == 0
    assert client.post("/api/planning/preview", json={"x": 0.5}).status_code == 422


def test_camera_frames(server):
    client, _ = server
    client.post("/api/simulation/reset", json={"seed": None})
    rgb = client.get("/api/cameras/rgbd/frame")
    assert rgb.status_code == 200 and rgb.headers["content-type"] == "image/jpeg"
    assert rgb.content[:2] == b"\xff\xd8" and len(rgb.content) > 5000
    assert float(rgb.headers["X-Sim-Time"]) >= 0.0
    assert rgb.headers["X-Image-Width"] == "640" and rgb.headers["X-Image-Height"] == "480"
    depth = client.get("/api/cameras/rgbd/frame?kind=depth")
    assert depth.status_code == 200 and depth.headers["content-type"] == "image/png"
    assert depth.content[:4] == b"\x89PNG"
    overview = client.get("/api/cameras/overview/frame?kind=rgb")
    assert overview.status_code == 200 and overview.headers["content-type"] == "image/jpeg"
    assert client.get("/api/cameras/ghost/frame").status_code == 404
    assert client.get("/api/cameras/rgbd/frame?kind=thermal").status_code == 400


def test_pause_and_resume(server):
    client, _ = server
    client.post("/api/simulation/reset", json={"seed": None})
    paused = client.post("/api/simulation/pause").json()
    assert paused["simulation"]["state"] == "paused" and paused["simulation"]["paused"] is True
    resumed = client.post("/api/simulation/start").json()
    assert resumed["simulation"]["state"] == "running" and resumed["simulation"]["paused"] is False


def test_websocket_state_and_events(server):
    client, _ = server
    with client.websocket_connect("/ws/events") as ws:
        first = ws.receive_json()
        assert first["type"] == "state"
        data = first["data"]
        assert data["ready"] is True
        assert "robot" in data and "simulation" in data and "world" in data
        ws.send_json({"type": "ping"})
        got_pong = False
        for _ in range(8):
            msg = ws.receive_json()
            if msg.get("type") == "pong":
                got_pong = True
                break
        assert got_pong, "websocket did not answer ping"


def test_events_endpoint_and_frontend_served(server):
    client, _ = server
    events = client.get("/api/events?limit=10").json()
    assert isinstance(events, list)
    root = client.get("/")
    assert root.status_code == 200
    assert "text/html" in root.headers["content-type"]
    assert "Embodied Robotics Lab" in root.text
    icon = client.get("/favicon.ico")
    assert icon.status_code == 200
    assert "svg" in icon.headers["content-type"] or icon.headers["content-type"] == "image/x-icon"
    assert client.get("/favicon.svg").status_code == 200
    probe = client.get("/.well-known/appspecific/com.chrome.devtools.json")
    assert probe.status_code == 204
