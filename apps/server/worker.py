"""Simulation worker thread for the web backend.

A single worker thread owns the ``SimulationSession`` (and therefore the MuJoCo model/data).
HTTP handlers interact with it only through the thread-safe methods on ``SimulationWorker``:
- task execution / reset / planning preview are queued and executed on the worker thread;
- pause / resume / cancel / emergency-stop set thread-safe flags on the executor directly so
  they interrupt the running task within a control period.
"""

from __future__ import annotations

import copy
import queue
import threading
import time
import uuid
from collections import deque
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import cv2
import mujoco
import numpy as np

from apps.simulator.session import SessionConfig, SimulationSession
from intelligence.agent.parser import TaskParseError
from robotics.core.types import Pose, TaskRequest, TraceEvent
from robotics.manipulation.grasp import TOP_DOWN_QUAT
from runtime.executor import RuntimeConfig
from simulation.environments.tabletop import SCENE_CATALOG


class ServerError(Exception):
    def __init__(self, message: str, *, status_code: int = 400, code: str = "bad_request") -> None:
        super().__init__(message)
        self.message = message
        self.status_code = status_code
        self.code = code


@dataclass
class ServerConfig:
    host: str = "127.0.0.1"
    port: int = 8000
    realtime: bool = True  # pace simulation to wall time for live monitoring
    record: bool = True
    recordings_dir: str = "recordings"
    seed: int | None = None
    randomize: bool = False
    obstacle: bool = True
    perception_mode: str = "vision"
    task_timeout: float = 120.0
    max_recent_events: int = 2000
    capture_frames: bool = True  # live RGB-D frame capture on the physics thread (needs GL context)
    camera_interval: float = 0.35  # minimum simulation seconds between live frame captures


def _jsonable(value: Any) -> Any:
    if isinstance(value, np.ndarray):
        return value.tolist()
    if isinstance(value, (np.floating, np.integer)):
        return value.item()
    if isinstance(value, dict):
        return {str(k): _jsonable(v) for k, v in value.items()}
    if isinstance(value, (list, tuple)):
        return [_jsonable(v) for v in value]
    if isinstance(value, Path):
        return str(value)
    return value


ROBOT_BODIES = tuple(f"link{i}" for i in range(8)) + ("hand", "left_finger", "right_finger")


def _robot_links() -> tuple[str, ...]:
    return ROBOT_BODIES


class SimulationWorker:
    def __init__(self, config: ServerConfig | None = None) -> None:
        self.config = config or ServerConfig()
        self.session: SimulationSession | None = None
        self._thread: threading.Thread | None = None
        self._queue: queue.Queue = queue.Queue()
        self._lock = threading.RLock()
        self._stop_event = threading.Event()
        self._ready = threading.Event()
        self.init_error: str | None = None
        self._events: deque[tuple[int, dict]] = deque(maxlen=self.config.max_recent_events)
        self._event_seq = 0
        self.tasks: dict[str, dict[str, Any]] = {}
        self._task_order: list[str] = []
        self.active_task_id: str | None = None
        self.current_seed: int | None = None
        self._last_world: dict[str, Any] = {"objects": [], "obstacles": [], "robot": {"status": "idle", "holding_object": None}}
        self._last_robot: dict[str, Any] | None = None
        self._started_at = time.time()
        self._frames: dict[tuple[str, str], dict[str, Any]] = {}
        self._last_frame_time = -1e9

    # ------------------------------------------------------------------ lifecycle
    def start(self, timeout: float = 30.0) -> None:
        if self._thread is not None and self._thread.is_alive():
            return
        self._stop_event.clear()
        self._ready.clear()
        self._thread = threading.Thread(target=self._run, name="erl-simulation-worker", daemon=True)
        self._thread.start()
        if not self._ready.wait(timeout):
            raise RuntimeError(f"simulation worker failed to start: {self.init_error or 'timeout'}")
        if self.init_error is not None:
            raise RuntimeError(f"simulation worker failed to initialize: {self.init_error}")

    def stop(self, timeout: float = 5.0) -> None:
        self._stop_event.set()
        self._queue.put(("shutdown", {}, threading.Event(), {}))
        if self._thread is not None:
            self._thread.join(timeout=timeout)
            self._thread = None
        self._ready.clear()

    @property
    def ready(self) -> bool:
        return self._ready.is_set() and self.init_error is None

    # ------------------------------------------------------------------ worker thread
    def _run(self) -> None:  # pragma: no cover - exercised through API tests
        try:
            runtime_cfg = RuntimeConfig(realtime=self.config.realtime, record=True)
            self.session = SimulationSession(
                SessionConfig(
                    randomize=self.config.randomize,
                    obstacle=self.config.obstacle,
                    perception_mode=self.config.perception_mode,
                    seed=self.config.seed,
                    record=self.config.record,
                    recordings_dir=self.config.recordings_dir,
                    runtime=runtime_cfg,
                    task_timeout=self.config.task_timeout,
                )
            )
            self.session.executor.event_bus.subscribe("*", self._on_event)
            self.session.executor.step_hooks.append(self._on_step)
            self.session.start()
            initial_seed = self.config.seed if self.config.seed is not None else (0 if self.config.randomize else None)
            self.session.reset(seed=initial_seed)
            self.current_seed = initial_seed
            self._refresh_world_cache()
            self._ready.set()
            while not self._stop_event.is_set():
                cmd = None
                try:
                    cmd = self._queue.get(timeout=0.01 if self.config.realtime else 0.05)
                except queue.Empty:
                    cmd = None
                if cmd is not None:
                    name, payload, done, box = cmd
                    if name == "shutdown":
                        done.set()
                        break
                    try:
                        box["result"] = self._handle_command(name, payload)
                    except Exception as exc:  # pragma: no cover - defensive
                        box["error"] = exc
                    finally:
                        done.set()
                    continue
                if self.config.realtime:
                    executor = self.session.executor
                    if not executor.paused and not executor.supervisor.estopped:
                        executor.advance(0.01)
        except Exception as exc:  # pragma: no cover - defensive
            self.init_error = f"{type(exc).__name__}: {exc}"
            self._ready.set()
        finally:
            if self.session is not None:
                try:
                    self.session.close()
                except Exception:  # pragma: no cover
                    pass

    def _submit_sync(self, name: str, payload: dict[str, Any], timeout: float = 15.0) -> Any:
        if not self.ready:
            raise ServerError("simulation worker is not ready", status_code=503, code="service_unavailable")
        done = threading.Event()
        box: dict[str, Any] = {}
        self._queue.put((name, payload, done, box))
        if not done.wait(timeout):
            raise ServerError(f"command '{name}' timed out", status_code=504, code="timeout")
        if "error" in box:
            exc = box["error"]
            if isinstance(exc, ServerError):
                raise exc
            raise ServerError(f"{type(exc).__name__}: {exc}", status_code=500, code="internal_error")
        return box.get("result")

    def _handle_command(self, name: str, payload: dict[str, Any]) -> Any:
        assert self.session is not None
        if name == "camera_frame":
            return self._encode_frame(str(payload["camera_id"]), str(payload["kind"]))
        if name == "reset":
            if self.session.executor.supervisor.estopped:
                raise ServerError("Clear emergency stop before reset", status_code=409, code="robot_stopped")
            seed = payload.get("seed")
            self.session.reset(seed=seed)
            self.current_seed = seed
            self.session.executor.clear_cancel()
            return {"ok": True, "seed": seed}
        if name == "parse_instruction":
            text = str(payload.get("text", ""))
            try:
                request = self.session.agent.parse_instruction(text)
            except TaskParseError as exc:
                raise ServerError(exc.message, status_code=400, code="invalid_task") from exc
            return {
                "task_type": request.task_type,
                "parameters": request.parameters,
                "instruction": text,
                "parse_source": self.session.agent.last_parse_source,
            }
        if name == "task":
            return self._run_task(payload)
        if name == "plan_preview":
            return self._plan_preview(payload)
        raise ServerError(f"unknown worker command '{name}'", status_code=500, code="internal_error")

    def _run_task(self, payload: dict[str, Any]) -> dict[str, Any]:
        assert self.session is not None
        request: TaskRequest = payload["request"]
        task_id = request.request_id
        with self._lock:
            rec = self.tasks[task_id]
            rec["status"] = "running"
            rec["started_at"] = time.time()
        result = None
        try:
            result = self.session.run_task(request)
        except Exception as exc:  # pragma: no cover - defensive
            from robotics.core.types import TaskResult

            result = TaskResult(
                request_id=task_id,
                status="failed",
                success=False,
                message=f"internal error: {exc}",
                failure_reason="internal_error",
            )
        finally:
            self.session.executor.clear_cancel()
        with self._lock:
            rec["status"] = result.status
            rec["success"] = bool(result.success)
            rec["failure_reason"] = result.failure_reason
            rec["message"] = result.message
            rec["finished_at"] = time.time()
            rec["sim_duration"] = float(result.duration)
            rec["steps"] = _jsonable(result.steps)
            rec["metrics"] = _jsonable(result.metrics)
            rec["recording_dir"] = result.metrics.get("recording_dir")
            rec["live_steps"] = rec.get("steps", [])
            if self.active_task_id == task_id:
                self.active_task_id = None
        self._refresh_world_cache()
        return self._task_public(task_id)

    def _plan_preview(self, payload: dict[str, Any]) -> dict[str, Any]:
        assert self.session is not None
        session = self.session
        x, y, z = float(payload["x"]), float(payload["y"]), float(payload["z"])
        top_down = bool(payload.get("top_down", True))
        opening = float(payload.get("opening", 0.04))
        if not (np.isfinite(x) and np.isfinite(y) and np.isfinite(z)):
            raise ServerError("target position must be finite", status_code=400, code="invalid_parameters")
        state = session.backend.get_robot_state()
        start_q = state.joints.position.copy()
        if payload.get("quat") is not None:
            quat = np.asarray(payload["quat"], dtype=np.float64).reshape(-1)
            if quat.shape[0] != 4 or np.linalg.norm(quat) < 1e-9:
                raise ServerError("quat must be a non-zero 4-vector", status_code=400, code="invalid_parameters")
            quat = quat / np.linalg.norm(quat)
        elif top_down:
            quat = TOP_DOWN_QUAT.copy()
        elif state.end_effector_pose is not None:
            quat = state.end_effector_pose.quaternion.copy()
        else:
            quat = TOP_DOWN_QUAT.copy()
        target = Pose(np.array([x, y, z]), quat, frame_id="robot_base")
        t0 = time.perf_counter()
        plan, q_goal = session.planner.plan_with_ik(
            session.kinematics,
            target,
            start_q,
            opening=opening,
            restarts=8,
            rng=np.random.default_rng(int(payload.get("seed", 1))),
            timeout=3.0,
            seed=int(payload.get("seed", 1)),
        )
        wall = time.perf_counter() - t0
        result: dict[str, Any] = {
            "success": bool(plan.success),
            "message": plan.message,
            "iterations": int(plan.iterations),
            "planning_time": float(plan.time),
            "planning_wall_time": wall,
            "waypoints": len(plan.path),
            "tree_nodes": int(plan.tree_nodes),
            "target": {"position": target.position.round(5).tolist(), "quaternion": target.quaternion.round(6).tolist()},
            "start_q": start_q.round(5).tolist(),
            "goal_q": None if q_goal is None else q_goal.round(5).tolist(),
            "path": [np.asarray(p).round(5).tolist() for p in plan.path] if plan.success else [],
        }
        if plan.success and plan.path:
            traj = session.planner.to_trajectory(plan.path)
            checker = session.executor.collision_checker
            edges_ok = all(
                checker.is_edge_valid(a, b, opening, resolution=0.02)
                for a, b in zip(plan.path[:-1], plan.path[1:], strict=True)
            )
            result["trajectory_duration"] = float(traj.duration)
            result["edges_valid"] = bool(edges_ok)
            result["max_waypoint_step"] = float(
                max(np.max(np.abs(b - a)) for a, b in zip(plan.path[:-1], plan.path[1:], strict=True))
            )
        return result

    # ------------------------------------------------------------------ live camera frames (GL thread)
    def _on_step(self) -> None:
        """Physics-thread hook: periodically capture RGB-D frames for live monitoring."""
        if not self.config.capture_frames or self.session is None:
            return
        try:
            sim_t = self.session.backend.get_time()
        except Exception:  # pragma: no cover - defensive
            return
        if sim_t - self._last_frame_time < self.config.camera_interval:
            return
        self._last_frame_time = sim_t
        try:
            for kind in ("rgb", "depth"):
                frame_data = self._encode_frame("rgbd", kind, timestamp=sim_t)
                with self._lock:
                    self._frames[("rgbd", kind)] = frame_data
        except Exception:  # pragma: no cover - capture must never break stepping
            pass

    def _encode_frame(self, camera_id: str, kind: str, timestamp: float | None = None) -> dict[str, Any]:
        assert self.session is not None
        frame = self.session.backend.capture_camera(camera_id)
        if kind == "rgb":
            image = cv2.cvtColor(frame.rgb, cv2.COLOR_RGB2BGR)
            ok, buf = cv2.imencode(".jpg", image, [int(cv2.IMWRITE_JPEG_QUALITY), 88])
            media = "image/jpeg"
        elif kind == "depth":
            depth = np.nan_to_num(frame.depth, nan=0.0, posinf=2.5, neginf=0.0).astype(np.float64)
            normalized = np.clip((depth - 0.25) / (2.2 - 0.25), 0.0, 1.0)
            gray = (normalized * 255.0).astype(np.uint8)
            color = cv2.applyColorMap(gray, cv2.COLORMAP_TURBO)
            ok, buf = cv2.imencode(".png", color)
            media = "image/png"
        else:
            raise ServerError("kind must be 'rgb' or 'depth'", status_code=400, code="invalid_parameters")
        if not ok:  # pragma: no cover - defensive
            raise ServerError("failed to encode camera frame", status_code=500, code="encode_failed")
        headers = {
            "Cache-Control": "no-store",
            "X-Sim-Time": f"{frame.timestamp:.4f}",
            "X-Image-Width": str(frame.intrinsics.width),
            "X-Image-Height": str(frame.intrinsics.height),
            "X-Focal-Length": f"{frame.intrinsics.fx:.2f}",
        }
        return {"content": buf.tobytes(), "media_type": media, "headers": headers}

    def get_camera_frame(self, camera_id: str, kind: str) -> dict[str, Any]:
        """Return an encoded frame. Cached frames come from the physics thread; otherwise the
        request is routed through the worker queue so OpenGL rendering stays on its owning thread."""
        if camera_id not in ("rgbd", "overview"):
            raise ServerError(f"unknown camera '{camera_id}'", status_code=404, code="unknown_camera")
        if kind not in ("rgb", "depth"):
            raise ServerError("kind must be 'rgb' or 'depth'", status_code=400, code="invalid_parameters")
        key = (camera_id, kind)
        with self._lock:
            cached = self._frames.get(key)
        if cached is not None:
            return cached
        if self.config.capture_frames and self.active_task_id is not None:
            raise ServerError("camera frame is not ready yet", status_code=503, code="frame_unavailable")
        return self._submit_sync("camera_frame", {"camera_id": camera_id, "kind": kind}, timeout=10.0)

    # ------------------------------------------------------------------ events / snapshots
    def _on_event(self, event: TraceEvent) -> None:
        data = event.to_dict()
        with self._lock:
            self._event_seq += 1
            data["event_id"] = self._event_seq
            self._events.append((self._event_seq, data))
            rec = self.tasks.get(event.run_id)
            if rec is not None and event.kind == "task" and event.name == "step_finished":
                step = {
                    "index": len(rec["live_steps"]),
                    "skill": event.data.get("skill"),
                    "success": bool(event.data.get("success")),
                    "failure_reason": event.data.get("failure_reason"),
                    "message": event.data.get("message", ""),
                    "sim_duration": float(event.data.get("sim_duration", 0.0)),
                    "recovery": False,
                }
                rec["live_steps"].append(step)
            if rec is not None and event.kind == "task" and event.name in ("started", "finished", "recovery"):
                rec["last_event"] = f"{event.kind}.{event.name}"

    def events_since(self, last_id: int, limit: int = 200) -> tuple[list[dict[str, Any]], int]:
        with self._lock:
            out = [data for seq, data in self._events if seq > last_id]
            latest = self._event_seq
        return out[-limit:], latest

    def recent_events(self, limit: int = 100) -> list[dict[str, Any]]:
        with self._lock:
            return [data for _seq, data in list(self._events)[-limit:]]

    def _refresh_world_cache(self) -> None:
        assert self.session is not None
        try:
            world = self.session.world_model.to_dict()
            with self._lock:
                self._last_world = world
        except Exception:  # pragma: no cover - defensive
            pass

    def snapshot(self) -> dict[str, Any]:
        session = self.session
        if session is None or not self.ready:
            return {"ready": False, "init_error": self.init_error}
        executor = session.executor
        robot_payload: dict[str, Any] | None = None
        try:
            state = session.backend.get_robot_state()
            q = state.joints.position
            links = []
            for name in _robot_links():
                try:
                    pose = session.kinematics.body_pose(q, name)
                    links.append({"name": name, "position": pose.position.round(6).tolist(),
                                  "quaternion": pose.quaternion.round(7).tolist()})
                except Exception:  # pragma: no cover
                    continue
            ee = state.end_effector_pose
            robot_payload = {
                "id": "panda_1",
                "name": "Franka Panda",
                "model": "franka_emika_panda (torque variant)",
                "q": q.round(6).tolist(),
                "qd": state.joints.velocity.round(6).tolist(),
                "tau": state.joints.effort.round(4).tolist(),
                "ee": None if ee is None else {"position": ee.position.round(5).tolist(),
                                               "quaternion": ee.quaternion.round(7).tolist(),
                                               "frame_id": ee.frame_id},
                "gripper": {"opening": round(float(state.gripper.opening), 5),
                            "max_opening": 0.04,
                            "is_grasping": bool(state.gripper.is_grasping),
                            "effort": round(float(state.gripper.effort), 4)},
                "links": links,
                "joint_names": list(state.joints.names),
                "timestamp": float(state.timestamp),
            }
            with self._lock:
                self._last_robot = robot_payload
        except Exception:  # pragma: no cover - defensive
            with self._lock:
                robot_payload = copy.deepcopy(self._last_robot)

        try:
            world = session.world_model.to_dict()
            with self._lock:
                self._last_world = world
        except Exception:  # pragma: no cover - defensive
            with self._lock:
                world = copy.deepcopy(self._last_world)

        # Physics ground truth (MuJoCo) for faithful 3D visualisation, strictly separated from the
        # vision world model above (which is what the robot uses for decisions).
        physics_objects: list[dict[str, Any]] = []
        try:
            for name, color in (("red_cube", "red"), ("blue_cube", "blue")):
                pose = session.backend.body_pose(name)
                physics_objects.append({
                    "id": name,
                    "color": color,
                    "position": pose.position.round(5).tolist(),
                    "quaternion": pose.quaternion.round(7).tolist(),
                })
        except Exception:  # pragma: no cover - defensive
            pass

        estopped = bool(executor.supervisor.estopped)
        paused = bool(executor.paused)
        sim_state = "stopped" if estopped else ("paused" if paused else "running")
        with self._lock:
            active = copy.deepcopy(self.tasks.get(self.active_task_id)) if self.active_task_id else None
            if active is not None:
                active.pop("live_steps", None)
            recent = [self._task_summary(self.tasks[tid]) for tid in self._task_order[-8:][::-1] if tid in self.tasks]
        return {
            "ready": True,
            "simulation": {
                "state": sim_state,
                "paused": paused,
                "estopped": estopped,
                "stop_reason": executor.supervisor.stop_reason,
                "stop_count": executor.supervisor.stop_count,
                "sim_time": round(float(executor.sim_time()), 4),
                "realtime": bool(executor.realtime),
                "physics_hz": 500.0,
                "control_hz": 100.0,
                "perception_mode": self.config.perception_mode,
                "seed": self.current_seed,
                "scene": "tabletop",
            },
            "robot": robot_payload,
            "world": world,
            "physics": {"source": "mujoco_ground_truth", "objects": physics_objects},
            "active_task": active,
            "tasks": recent,
            "server_time": time.time(),
        }

    # ------------------------------------------------------------------ public control API
    def reset(self, seed: int | None = None) -> dict[str, Any]:
        if self.session is not None:
            if self.session.executor.supervisor.estopped:
                raise ServerError("Clear emergency stop before reset", status_code=409, code="robot_stopped")
            if self.active_task_id is not None:
                self.session.executor.request_cancel()
        self._submit_sync("reset", {"seed": seed}, timeout=15.0)
        self._refresh_world_cache()
        return self.snapshot()

    def pause(self) -> dict[str, Any]:
        if self.session is None:
            raise ServerError("not ready", status_code=503, code="service_unavailable")
        self.session.executor.pause()
        return self.snapshot()

    def resume(self) -> dict[str, Any]:
        if self.session is None:
            raise ServerError("not ready", status_code=503, code="service_unavailable")
        executor = self.session.executor
        with self._lock:
            if executor.supervisor.estopped:
                raise ServerError("Clear emergency stop first", status_code=409, code="robot_stopped")
            executor.resume()
        return self.snapshot()

    def clear_stop(self) -> dict[str, Any]:
        if self.session is None:
            raise ServerError("not ready", status_code=503, code="service_unavailable")
        executor = self.session.executor
        with self._lock:
            if self.active_task_id is not None:
                raise ServerError("Wait for task termination", status_code=409, code="robot_busy")
            if not executor.supervisor.estopped:
                raise ServerError("No emergency stop latched", status_code=409, code="not_stopped")
            executor.clear_stop()
            executor.clear_cancel()
            executor.emit("runtime", "stop_cleared")
        return self.snapshot()

    def emergency_stop(self, robot_id: str, reason: str = "api_emergency_stop") -> dict[str, Any]:
        if self.session is None:
            raise ServerError("not ready", status_code=503, code="service_unavailable")
        if robot_id not in ("panda_1", "panda", "robot1", "default"):
            raise ServerError(f"unknown robot '{robot_id}'", status_code=404, code="unknown_robot")
        executor = self.session.executor
        with self._lock:
            executor.supervisor.emergency_stop(executor.sim_time(), reason=reason)
            executor.request_cancel()
        return self.snapshot()

    def _task_summary(self, rec: dict[str, Any]) -> dict[str, Any]:
        return {
            "id": rec["id"],
            "task_type": rec["task_type"],
            "parameters": rec["parameters"],
            "instruction": rec.get("instruction", ""),
            "status": rec["status"],
            "success": rec.get("success"),
            "failure_reason": rec.get("failure_reason"),
            "message": rec.get("message", ""),
            "created_at": rec.get("created_at"),
            "started_at": rec.get("started_at"),
            "finished_at": rec.get("finished_at"),
            "sim_duration": rec.get("sim_duration"),
            "steps_count": len(rec.get("steps") or rec.get("live_steps") or []),
            "recording_dir": rec.get("recording_dir"),
        }

    def _task_public(self, task_id: str) -> dict[str, Any]:
        with self._lock:
            rec = copy.deepcopy(self.tasks[task_id])
        rec["steps"] = rec.get("steps") or rec.get("live_steps") or []
        rec.pop("live_steps", None)
        return _jsonable(rec)

    def get_task(self, task_id: str) -> dict[str, Any]:
        with self._lock:
            if task_id not in self.tasks:
                raise ServerError(f"task '{task_id}' not found", status_code=404, code="task_not_found")
        return self._task_public(task_id)

    def submit_task(
        self,
        *,
        task_type: str | None = None,
        parameters: dict[str, Any] | None = None,
        instruction: str | None = None,
        record: bool | None = None,
    ) -> dict[str, Any]:
        assert self.session is not None
        if not self.ready:
            raise ServerError("simulation worker is not ready", status_code=503, code="service_unavailable")
        executor = self.session.executor
        with self._lock:
            if executor.supervisor.estopped:
                raise ServerError("Emergency stop latched", status_code=409, code="robot_stopped")
            if executor.paused:
                raise ServerError("Resume before submitting tasks", status_code=409, code="robot_paused")
            if self.active_task_id is not None:
                raise ServerError(f"robot is busy with task '{self.active_task_id}'", status_code=409, code="robot_busy")

        parse_source = "structured"
        params = dict(parameters or {})
        if task_type is None:
            if not instruction or not instruction.strip():
                raise ServerError("either 'instruction' or 'task_type' is required", status_code=400, code="invalid_parameters")
            parsed = self._submit_sync("parse_instruction", {"text": instruction}, timeout=5.0)
            task_type = parsed["task_type"]
            params = parsed["parameters"]
            parse_source = parsed["parse_source"]

        task_type = str(task_type).replace("-", "_")
        definition = self.session.task_engine.definitions.get(task_type)
        if definition is None:
            raise ServerError(
                f"unknown task type '{task_type}'; available: {self.session.task_engine.task_types()}",
                status_code=400,
                code="invalid_parameters",
            )
        missing = [p for p in definition.required_parameters if p not in params]
        if missing:
            raise ServerError(
                f"task '{task_type}' is missing required parameters: {missing}",
                status_code=400,
                code="invalid_parameters",
            )
        task_id = f"task-{uuid.uuid4().hex[:8]}"
        request = TaskRequest(task_type=task_type, parameters=params, instruction=instruction or "", request_id=task_id)
        with self._lock:
            if executor.supervisor.estopped:
                raise ServerError("Emergency stop latched", status_code=409, code="robot_stopped")
            if executor.paused:
                raise ServerError("Resume before submitting tasks", status_code=409, code="robot_paused")
            if self.active_task_id is not None:
                raise ServerError(f"robot is busy with task '{self.active_task_id}'", status_code=409, code="robot_busy")
            rec: dict[str, Any] = {
                "id": task_id,
                "task_type": task_type,
                "parameters": params,
                "instruction": instruction or "",
                "parse_source": parse_source,
                "status": "queued",
                "success": None,
                "failure_reason": None,
                "message": "",
                "created_at": time.time(),
                "started_at": None,
                "finished_at": None,
                "sim_duration": None,
                "steps": [],
                "live_steps": [],
                "metrics": {},
                "recording_dir": None,
            }
            self.tasks[task_id] = rec
            self._task_order.append(task_id)
            self.active_task_id = task_id
            # keep the task list bounded
            if len(self._task_order) > 200:
                for old in self._task_order[:-200]:
                    self.tasks.pop(old, None)
                self._task_order = self._task_order[-200:]
        done = threading.Event()
        box: dict[str, Any] = {}
        self._queue.put(("task", {"request": request, "record": record}, done, box))
        return self._task_summary(rec) | {"parse_source": parse_source}

    def cancel_task(self, task_id: str) -> dict[str, Any]:
        with self._lock:
            if task_id not in self.tasks:
                raise ServerError(f"task '{task_id}' not found", status_code=404, code="task_not_found")
            rec = self.tasks[task_id]
            active = self.active_task_id == task_id and rec["status"] in ("queued", "running")
        if not active:
            return {"id": task_id, "cancel_requested": False, "status": rec["status"]}
        if self.session is not None:
            self.session.executor.request_cancel()
        return {"id": task_id, "cancel_requested": True, "status": rec["status"]}

    def plan_preview(self, payload: dict[str, Any]) -> dict[str, Any]:
        if self.active_task_id is not None:
            raise ServerError("robot is busy", status_code=409, code="robot_busy")
        return self._submit_sync("plan_preview", payload, timeout=10.0)

    def parse_instruction(self, text: str) -> dict[str, Any]:
        """Parse a natural-language instruction on the worker thread without executing it."""
        if self.active_task_id is not None:
            raise ServerError("robot is busy", status_code=409, code="robot_busy")
        return self._submit_sync("parse_instruction", {"text": text}, timeout=5.0)

    # ------------------------------------------------------------------ metadata helpers
    def scene_info(self) -> dict[str, Any]:
        return {
            "scene_id": SCENE_CATALOG["scene_id"],
            "table_top_z": SCENE_CATALOG["table_top_z"],
            "cube_size": SCENE_CATALOG["cube_size"],
            "objects": SCENE_CATALOG["objects"],
            "bins": {k: {"center": _jsonable(v["center"]), "inner_half": v["inner_half"],
                         "floor_top_z": v["floor_top_z"], "wall_top_z": v["wall_top_z"]}
                     for k, v in SCENE_CATALOG["bins"].items()},
            "obstacles": {k: {"position": _jsonable(v["position"]), "half_extents": _jsonable(v["half_extents"])}
                          for k, v in SCENE_CATALOG["obstacles"].items()},
            "cameras": ["rgbd", "overview"],
            "robot_home": {"position": [0.17, 0.0, 0.661]},
        }

    def robot_visual(self) -> dict[str, Any]:
        """Visual mesh manifest of the Panda (visual geoms with mesh file, local pose and colour)."""
        assert self.session is not None
        model = self.session.backend.model
        assert model is not None
        robot_bodies = set(ROBOT_BODIES)
        geoms: list[dict[str, Any]] = []
        for g in range(model.ngeom):
            body = mujoco.mj_id2name(model, mujoco.mjtObj.mjOBJ_BODY, int(model.geom_bodyid[g])) or ""
            if body not in robot_bodies:
                continue
            if int(model.geom_group[g]) != 2 or int(model.geom_type[g]) != int(mujoco.mjtGeom.mjGEOM_MESH):
                continue
            mesh_name = mujoco.mj_id2name(model, mujoco.mjtObj.mjOBJ_MESH, int(model.geom_dataid[g])) or ""
            mat_id = int(model.geom_matid[g])
            if mat_id >= 0:
                color = [float(c) for c in model.mat_rgba[mat_id]]
            else:
                color = [float(c) for c in model.geom_rgba[g]]
            geoms.append({
                "body": body,
                "mesh": f"{mesh_name}.obj",
                "pos": [float(v) for v in model.geom_pos[g]],
                "quat": [float(v) for v in model.geom_quat[g]],
                "color": color[:3],
            })
        return {
            "robot_id": "panda_1",
            "unit": "m",
            "asset_base": "/robot-assets",
            "bodies": list(ROBOT_BODIES),
            "geoms": geoms,
            "note": "Visual geoms parsed from the MuJoCo model (group=2, mesh); transforms are in the body frame (wxyz quaternion).",
        }

    def system_info(self) -> dict[str, Any]:
        assert self.session is not None
        return {
            "name": "Embodied Robotics Lab",
            "version": "0.3.0",
            "perception_mode": self.config.perception_mode,
            "realtime": self.config.realtime,
            "record": self.config.record,
            "recordings_dir": self.config.recordings_dir,
            "skills": self.session.registry.names(),
            "task_types": self.session.task_engine.task_types(),
            "task_definitions": {
                name: {"description": d.description, "required_parameters": list(d.required_parameters),
                       "steps": ([d.precheck.skill] if d.precheck is not None else []) + [s.skill for s in d.steps]}
                for name, d in self.session.task_engine.definitions.items()
            },
            "robot": {"id": "panda_1", "name": "Franka Panda", "dof": 7,
                      "capabilities": sorted(self.session.backend.capabilities())},
        }
