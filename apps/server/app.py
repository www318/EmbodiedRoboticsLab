"""FastAPI application: REST + WebSocket API and static hosting for the web workbench."""

from __future__ import annotations

import asyncio
import json
import time
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any

import numpy as np
from fastapi import FastAPI, HTTPException, Query, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from apps.server.worker import ServerConfig, ServerError, SimulationWorker
from recording.replay import list_runs, load_run
from simulation.mujoco_backend.model import ASSETS_ROOT

REPO_ROOT = Path(__file__).resolve().parents[2]
FRONTEND_DIST = REPO_ROOT / "apps" / "web-console" / "dist"


# --------------------------------------------------------------------------- schemas
class TaskCreateBody(BaseModel):
    instruction: str | None = None
    task_type: str | None = None
    parameters: dict[str, Any] = Field(default_factory=dict)
    record: bool | None = None


class ParseBody(BaseModel):
    instruction: str


class ResetBody(BaseModel):
    seed: int | None = None


class StopBody(BaseModel):
    reason: str = "api_emergency_stop"


class PlanPreviewBody(BaseModel):
    x: float
    y: float
    z: float
    top_down: bool = True
    quat: list[float] | None = None
    opening: float = 0.04
    seed: int = 1


# --------------------------------------------------------------------------- recording helpers
def _read_json(path: Path) -> dict[str, Any] | None:
    if not path.exists():
        return None
    try:
        with open(path, encoding="utf-8") as fh:
            return json.load(fh)
    except (OSError, json.JSONDecodeError):
        return None


def _recording_root(worker: SimulationWorker) -> Path:
    root = Path(worker.config.recordings_dir)
    if not root.is_absolute():
        root = REPO_ROOT / root
    return root


def _recording_info(run_dir: Path) -> dict[str, Any] | None:
    manifest = _read_json(run_dir / "manifest.json")
    if manifest is None:
        return None
    task = _read_json(run_dir / "task.json") or {}
    result = _read_json(run_dir / "result.json") or {}
    metrics = _read_json(run_dir / "metrics.json") or {}
    return {
        "name": run_dir.name,
        "run_id": manifest.get("request_id"),
        "task_type": task.get("task_type"),
        "instruction": task.get("instruction", ""),
        "parameters": task.get("parameters", {}),
        "status": result.get("status"),
        "success": result.get("success"),
        "failure_reason": result.get("failure_reason"),
        "message": result.get("message", ""),
        "perception_mode": manifest.get("perception_mode"),
        "seed": manifest.get("seed"),
        "created_wall_time": manifest.get("created_wall_time"),
        "sim_duration": (result.get("finished_at", 0) or 0) - (result.get("started_at", 0) or 0),
        "steps": len(result.get("steps", []) or []),
        "events": metrics.get("events"),
        "states": metrics.get("states"),
        "actions": metrics.get("actions"),
        "recording_dir": str(run_dir),
    }


def _find_run_dir(root: Path, run_id: str) -> Path | None:
    direct = root / run_id
    if direct.is_dir() and (direct / "manifest.json").exists():
        return direct
    if root.exists():
        for run_dir in list_runs(root):
            manifest = _read_json(run_dir / "manifest.json") or {}
            if manifest.get("request_id") == run_id or manifest.get("run_id") == run_id:
                return run_dir
    return None


# --------------------------------------------------------------------------- application factory
def create_app(config: ServerConfig | None = None, worker: SimulationWorker | None = None) -> FastAPI:
    server_config = config or ServerConfig()
    sim_worker = worker or SimulationWorker(server_config)

    @asynccontextmanager
    async def lifespan(app: FastAPI):
        sim_worker.start()
        app.state.worker = sim_worker
        try:
            yield
        finally:
            sim_worker.stop()

    app = FastAPI(title="Embodied Robotics Lab API", version="0.3.0", lifespan=lifespan)
    app.state.config = server_config
    app.state.worker = sim_worker
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=False,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.exception_handler(ServerError)
    async def _server_error_handler(_request, exc: ServerError):
        return JSONResponse(status_code=exc.status_code, content={"detail": {"code": exc.code, "message": exc.message}})

    # ------------------------------------------------------------------ metadata
    @app.get("/api/health")
    def health() -> dict[str, Any]:
        return {"status": "ok" if sim_worker.ready else "starting", "ready": sim_worker.ready,
                "error": sim_worker.init_error}

    @app.get("/api/system")
    def system_info() -> dict[str, Any]:
        if not sim_worker.ready:
            raise ServerError("simulation worker is not ready", status_code=503, code="service_unavailable")
        return sim_worker.system_info()

    @app.get("/api/robots")
    def list_robots() -> list[dict[str, Any]]:
        return [{
            "id": "panda_1",
            "name": "Franka Panda",
            "model": "franka_emika_panda",
            "dof": 7,
            "type": "manipulator",
            "simulated": True,
        }]

    @app.get("/api/robots/{robot_id}/state")
    def robot_state(robot_id: str) -> dict[str, Any]:
        if robot_id not in ("panda_1", "panda", "robot1", "default"):
            raise HTTPException(status_code=404, detail={"code": "unknown_robot", "message": f"unknown robot '{robot_id}'"})
        return sim_worker.snapshot()

    @app.get("/api/robots/{robot_id}/visual")
    def robot_visual(robot_id: str) -> dict[str, Any]:
        if robot_id not in ("panda_1", "panda", "robot1", "default"):
            raise HTTPException(status_code=404, detail={"code": "unknown_robot", "message": f"unknown robot '{robot_id}'"})
        if not sim_worker.ready:
            raise ServerError("simulation worker is not ready", status_code=503, code="service_unavailable")
        return sim_worker.robot_visual()

    @app.get("/api/scenes")
    def list_scenes() -> list[dict[str, Any]]:
        return [sim_worker.scene_info()]

    @app.get("/api/scenes/{scene_id}")
    def get_scene(scene_id: str) -> dict[str, Any]:
        if scene_id != "tabletop":
            raise HTTPException(status_code=404, detail={"code": "unknown_scene", "message": f"unknown scene '{scene_id}'"})
        return sim_worker.scene_info()

    # ------------------------------------------------------------------ simulation control
    @app.post("/api/simulation/clear-stop")
    def clear_stop():
        return sim_worker.clear_stop()

    @app.post("/api/simulation/start")
    def simulation_start() -> dict[str, Any]:
        return sim_worker.resume()

    @app.post("/api/simulation/pause")
    def simulation_pause() -> dict[str, Any]:
        return sim_worker.pause()

    @app.post("/api/simulation/reset")
    def simulation_reset(body: ResetBody | None = None) -> dict[str, Any]:
        seed = None if body is None else body.seed
        return sim_worker.reset(seed=seed)

    @app.post("/api/robots/{robot_id}/stop")
    def robot_stop(robot_id: str, body: StopBody | None = None) -> dict[str, Any]:
        reason = "api_emergency_stop" if body is None else body.reason
        return sim_worker.emergency_stop(robot_id, reason=reason)

    # ------------------------------------------------------------------ tasks
    @app.post("/api/tasks", status_code=202)
    def create_task(body: TaskCreateBody) -> dict[str, Any]:
        return sim_worker.submit_task(
            task_type=body.task_type,
            parameters=body.parameters,
            instruction=body.instruction,
            record=body.record,
        )

    @app.get("/api/tasks/{task_id}")
    def get_task(task_id: str) -> dict[str, Any]:
        return sim_worker.get_task(task_id)

    @app.post("/api/tasks/{task_id}/cancel")
    def cancel_task(task_id: str) -> dict[str, Any]:
        return sim_worker.cancel_task(task_id)

    @app.post("/api/agent/parse")
    def agent_parse(body: ParseBody) -> dict[str, Any]:
        return sim_worker.parse_instruction(body.instruction)

    @app.get("/api/tasks")
    def list_tasks() -> list[dict[str, Any]]:
        snap = sim_worker.snapshot()
        return snap.get("tasks", [])

    # ------------------------------------------------------------------ planning preview
    @app.post("/api/planning/preview")
    def planning_preview(body: PlanPreviewBody) -> dict[str, Any]:
        return sim_worker.plan_preview(body.model_dump())

    # ------------------------------------------------------------------ cameras
    @app.get("/api/cameras")
    def list_cameras() -> list[dict[str, Any]]:
        return [
            {"id": "rgbd", "name": "Overhead RGB-D", "width": 640, "height": 480},
            {"id": "overview", "name": "Workcell overview", "width": 640, "height": 480},
        ]

    @app.get("/api/cameras/{camera_id}/frame")
    def camera_frame(camera_id: str, kind: str = Query(default="rgb")) -> Response:
        if camera_id not in ("rgbd", "overview"):
            raise HTTPException(status_code=404, detail={"code": "unknown_camera", "message": f"unknown camera '{camera_id}'"})
        kind = kind.lower()
        if kind not in ("rgb", "depth"):
            raise HTTPException(status_code=400, detail={"code": "invalid_parameters", "message": "kind must be 'rgb' or 'depth'"})
        data = sim_worker.get_camera_frame(camera_id, kind)
        return Response(content=data["content"], media_type=data["media_type"], headers=data["headers"])

    # ------------------------------------------------------------------ recordings / traces
    @app.get("/api/recordings")
    def recordings() -> list[dict[str, Any]]:
        root = _recording_root(sim_worker)
        out = []
        for run_dir in reversed(list_runs(root)):
            info = _recording_info(run_dir)
            if info is not None:
                out.append(info)
        return out

    @app.get("/api/recordings/{run_name}")
    def recording_detail(run_name: str) -> dict[str, Any]:
        root = _recording_root(sim_worker)
        run_dir = _find_run_dir(root, run_name)
        if run_dir is None:
            raise HTTPException(status_code=404, detail={"code": "run_not_found", "message": f"recording '{run_name}' not found"})
        info = _recording_info(run_dir)
        return {"run": info, "trace": _trace_payload(run_dir)}

    @app.get("/api/recordings/{run_name}/replay")
    def recording_replay(run_name: str, max_samples: int = Query(default=300, ge=10, le=2000)) -> dict[str, Any]:
        root = _recording_root(sim_worker)
        run_dir = _find_run_dir(root, run_name)
        if run_dir is None:
            raise HTTPException(status_code=404, detail={"code": "run_not_found", "message": f"recording '{run_name}' not found"})
        run = load_run(run_dir)
        samples: list[dict[str, Any]] = []
        n = run.num_samples
        if n > 0:
            indices = np.unique(np.linspace(0, n - 1, num=min(max_samples, n), dtype=int))
            states = run.states
            for i in indices:
                item: dict[str, Any] = {"t": round(float(states["time"][i]), 4)}
                if "q" in states:
                    item["q"] = np.round(states["q"][i], 4).tolist()
                if "ee_pos" in states:
                    item["ee_pos"] = np.round(states["ee_pos"][i], 4).tolist()
                if "gripper_opening" in states:
                    item["gripper"] = round(float(states["gripper_opening"][i]), 4)
                if "object_red_cube" in states:
                    item["red_cube"] = np.round(states["object_red_cube"][i], 4).tolist()
                if "object_blue_cube" in states:
                    item["blue_cube"] = np.round(states["object_blue_cube"][i], 4).tolist()
                samples.append(item)
        return {
            "run": run.summary(),
            "total_samples": n,
            "samples": samples,
            "events": [e for e in run.events if e.get("kind") in ("task", "skill", "control", "safety")][:300],
            "result": run.result,
        }

    def _trace_payload(run_dir: Path) -> dict[str, Any]:
        run = load_run(run_dir)
        result = run.result or {}
        return {
            "run": {"name": run_dir.name, **run.summary()},
            "manifest": run.manifest,
            "task": run.task,
            "result": result,
            "metrics": run.metrics,
            "events": run.events,
            "steps": result.get("steps", []),
        }

    @app.get("/api/runs/{run_id}/trace")
    def run_trace(run_id: str) -> dict[str, Any]:
        root = _recording_root(sim_worker)
        run_dir = _find_run_dir(root, run_id)
        if run_dir is None:
            raise HTTPException(status_code=404, detail={"code": "run_not_found", "message": f"run '{run_id}' not found"})
        return _trace_payload(run_dir)

    @app.get("/api/events")
    def recent_events(limit: int = Query(default=100, ge=1, le=2000)) -> list[dict[str, Any]]:
        return sim_worker.recent_events(limit)

    # ------------------------------------------------------------------ websocket
    @app.websocket("/ws/events")
    async def ws_events(websocket: WebSocket) -> None:
        await websocket.accept()
        last_event_id = 0
        _, last_event_id = sim_worker.events_since(0, limit=0)
        try:
            await websocket.send_json({"type": "state", "data": sim_worker.snapshot()})
            while True:
                try:
                    message = await asyncio.wait_for(websocket.receive_json(), timeout=0.066)
                    if isinstance(message, dict) and message.get("type") == "ping":
                        await websocket.send_json({"type": "pong", "server_time": time.time()})
                except TimeoutError:
                    pass
                except (WebSocketDisconnect, RuntimeError):
                    break
                await websocket.send_json({"type": "state", "data": sim_worker.snapshot()})
                events, last_event_id = sim_worker.events_since(last_event_id)
                for event in events:
                    await websocket.send_json({"type": "event", "data": event})
        except (WebSocketDisconnect, RuntimeError, asyncio.CancelledError):
            pass

    # ------------------------------------------------------------------ browser utility routes
    @app.get("/favicon.ico", include_in_schema=False)
    def favicon() -> Response:
        for candidate in (
            FRONTEND_DIST / "favicon.svg",
            FRONTEND_DIST / "favicon.ico",
            REPO_ROOT / "apps" / "web-console" / "public" / "favicon.svg",
        ):
            if candidate.exists():
                media = "image/svg+xml" if candidate.suffix == ".svg" else "image/x-icon"
                return Response(content=candidate.read_bytes(), media_type=media, headers={"Cache-Control": "public, max-age=3600"})
        return Response(status_code=204)

    @app.get("/.well-known/appspecific/com.chrome.devtools.json", include_in_schema=False)
    def chrome_devtools_probe() -> Response:
        # Chrome DevTools probes this path; answer with an empty 204 instead of a 404 console error.
        return Response(status_code=204)

    # ------------------------------------------------------------------ robot visual meshes (for the 3D workbench)
    robot_asset_dir = ASSETS_ROOT / "robots" / "franka_emika_panda" / "assets"
    if robot_asset_dir.is_dir():
        app.mount("/robot-assets", StaticFiles(directory=str(robot_asset_dir)), name="robot-assets")

    # ------------------------------------------------------------------ static frontend
    dist_dir = Path(FRONTEND_DIST)
    if not (dist_dir / "index.html").exists():
        for parent in [Path.cwd(), *Path.cwd().parents]:
            candidate = parent / "apps" / "web-console" / "dist"
            if (candidate / "index.html").exists():
                dist_dir = candidate
                break
    if (dist_dir / "index.html").exists():
        app.mount("/", StaticFiles(directory=str(dist_dir), html=True), name="web-console")
    else:
        @app.get("/")
        def root_hint() -> dict[str, Any]:
            return {
                "name": "Embodied Robotics Lab API",
                "message": "Web console is not built yet. Run 'make web-build' (or 'npm install && npm run build' in apps/web-console).",
                "docs": "/docs",
                "health": "/api/health",
            }

    return app


# Default ASGI app for `uvicorn apps.server.app:app`
app = create_app()
