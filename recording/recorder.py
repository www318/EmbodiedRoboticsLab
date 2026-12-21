"""Run recorder: stores every experiment under ``recordings/run_NNNNNN``."""

from __future__ import annotations

import json
import time
from pathlib import Path
from typing import Any

import h5py
import numpy as np

from robotics.core.types import ControlCommand, RobotState, TaskResult, TraceEvent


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


class RunRecorder:
    """Writes manifest/task/result/metrics JSON, events.jsonl and robot/action HDF5 files."""

    def __init__(self, root: str | Path = "recordings", run_name: str | None = None, max_events: int = 100000) -> None:
        self.root = Path(root)
        self.run_name = run_name
        self.run_dir: Path | None = None
        self._events_file = None
        self._h5: h5py.File | None = None
        self._states: dict[str, list[np.ndarray | float]] | None = None
        self._actions: dict[str, list[np.ndarray | float]] | None = None
        self._max_events = max_events
        self.event_count = 0
        self.state_count = 0
        self.action_count = 0
        self._writing = False

    # ------------------------------------------------------------------ lifecycle
    def start(self, manifest: dict[str, Any] | None = None, task: dict[str, Any] | None = None) -> Path:
        self.root.mkdir(parents=True, exist_ok=True)
        existing = sorted(int(p.name.split("_")[1]) for p in self.root.glob("run_*") if p.name.split("_")[1].isdigit())
        idx = (existing[-1] + 1) if existing else 1
        self.run_dir = self.root / f"run_{idx:06d}"
        self.run_dir.mkdir(parents=True, exist_ok=False)
        self._write_json("manifest.json", {"run_dir": self.run_dir.name, "created_wall_time": time.time(), **(manifest or {})})
        if task is not None:
            self._write_json("task.json", task)
        self._events_file = open(self.run_dir / "events.jsonl", "w", encoding="utf-8")
        self._h5 = h5py.File(self.run_dir / "robot_state.h5", "w")
        self._states = {
            "time": [],
            "q": [],
            "qd": [],
            "tau": [],
            "ee_pos": [],
            "ee_quat": [],
            "gripper_opening": [],
        }
        self._actions = {"time": [], "values": []}
        self._writing = True
        self.state_count = 0
        self.action_count = 0
        self.event_count = 0
        return self.run_dir

    def close(self) -> None:
        if not self._writing:
            return
        self._writing = False
        if self._events_file is not None:
            self._events_file.close()
            self._events_file = None
        if self._h5 is not None:
            self._flush_h5()
            self._h5.close()
            self._h5 = None

    def _flush_h5(self) -> None:
        assert self._h5 is not None and self._states is not None and self._actions is not None
        for name, values in self._states.items():
            if not values:
                continue
            if name in self._h5:
                del self._h5[name]
            self._h5.create_dataset(name, data=np.asarray(values, dtype=np.float64))
        actions_group = self._h5.require_group("action")
        for name, values in self._actions.items():
            if not values:
                continue
            if name in actions_group:
                del actions_group[name]
            actions_group.create_dataset(name, data=np.asarray(values, dtype=np.float64))

    # ------------------------------------------------------------------ data sinks
    def record_event(self, event: TraceEvent) -> None:
        if not self._writing or self._events_file is None:
            return
        if self.event_count >= self._max_events:
            return
        self._events_file.write(json.dumps(event.to_dict()) + "\n")
        self.event_count += 1

    def record_state(self, robot_state: RobotState, object_positions: dict[str, np.ndarray] | None = None) -> None:
        if not self._writing or self._states is None:
            return
        ee = robot_state.end_effector_pose
        self._states["time"].append(float(robot_state.timestamp))
        self._states["q"].append(robot_state.joints.position.copy())
        self._states["qd"].append(robot_state.joints.velocity.copy())
        self._states["tau"].append(robot_state.joints.effort.copy())
        self._states["ee_pos"].append(ee.position.copy() if ee is not None else np.zeros(3))
        self._states["ee_quat"].append(ee.quaternion.copy() if ee is not None else np.array([1.0, 0, 0, 0]))
        self._states["gripper_opening"].append(float(robot_state.gripper.opening))
        if object_positions:
            for name, pos in object_positions.items():
                key = f"object_{name}"
                self._states.setdefault(key, []).append(np.asarray(pos, dtype=np.float64).copy())
        self.state_count += 1

    def record_action(self, command: ControlCommand, now: float | None = None) -> None:
        if not self._writing or self._actions is None:
            return
        self._actions["time"].append(float(command.timestamp if now is None else now))
        self._actions["values"].append(np.asarray(command.values, dtype=np.float64).copy())
        self.action_count += 1

    # ------------------------------------------------------------------ finalisation
    def finish(self, result: TaskResult | None = None, metrics: dict[str, Any] | None = None) -> Path | None:
        if not self._writing:
            return self.run_dir
        if result is not None:
            payload = {
                "request_id": result.request_id,
                "status": result.status,
                "success": result.success,
                "message": result.message,
                "failure_reason": result.failure_reason,
                "steps": result.steps,
                "metrics": result.metrics,
                "started_at": result.started_at,
                "finished_at": result.finished_at,
            }
            self._write_json("result.json", payload)
        if metrics is not None:
            self._write_json("metrics.json", metrics)
        self._flush_h5()
        self.close()
        return self.run_dir

    def _write_json(self, name: str, payload: Any) -> None:
        assert self.run_dir is not None
        with open(self.run_dir / name, "w", encoding="utf-8") as fh:
            json.dump(_jsonable(payload), fh, indent=2)
