"""Load recorded runs for replay, analysis and dataset conversion."""

from __future__ import annotations

import json
from dataclasses import dataclass, field
from pathlib import Path

import h5py
import numpy as np


@dataclass
class RecordedRun:
    run_dir: Path
    manifest: dict = field(default_factory=dict)
    task: dict | None = None
    result: dict | None = None
    metrics: dict | None = None
    events: list[dict] = field(default_factory=list)
    states: dict[str, np.ndarray] = field(default_factory=dict)
    actions: dict[str, np.ndarray] = field(default_factory=dict)

    # ------------------------------------------------------------------ queries
    @property
    def num_samples(self) -> int:
        return int(self.states.get("time", np.zeros(0)).shape[0])

    @property
    def duration(self) -> float:
        t = self.states.get("time", np.zeros(0))
        return float(t[-1]) if t.size else 0.0

    def state_at(self, t: float) -> dict[str, np.ndarray]:
        """Nearest recorded state sample at simulation time ``t``."""
        times = self.states.get("time")
        if times is None or times.size == 0:
            raise KeyError("recorded run contains no states")
        idx = int(np.argmin(np.abs(times - float(t))))
        return {k: v[idx] for k, v in self.states.items()}

    def action_at(self, t: float) -> np.ndarray:
        times = self.actions.get("time")
        if times is None or times.size == 0:
            raise KeyError("recorded run contains no actions")
        idx = int(np.argmin(np.abs(times - float(t))))
        return self.actions["values"][idx]

    def events_by_kind(self, kind: str) -> list[dict]:
        return [e for e in self.events if e.get("kind") == kind]

    def summary(self) -> dict:
        return {
            "run_dir": str(self.run_dir),
            "task_type": (self.task or {}).get("task_type"),
            "status": (self.result or {}).get("status"),
            "success": (self.result or {}).get("success"),
            "failure_reason": (self.result or {}).get("failure_reason"),
            "num_state_samples": self.num_samples,
            "num_events": len(self.events),
            "duration": self.duration,
            "recording_wall_time": (self.manifest or {}).get("created_wall_time"),
        }


def list_runs(root: str | Path = "recordings") -> list[Path]:
    root = Path(root)
    if not root.exists():
        return []
    return sorted(p for p in root.glob("run_*") if p.is_dir())


def _read_json(path: Path) -> dict | None:
    if not path.exists():
        return None
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def load_run(run_dir: str | Path) -> RecordedRun:
    run_dir = Path(run_dir)
    if not run_dir.is_dir():
        raise FileNotFoundError(f"recording directory not found: {run_dir}")
    run = RecordedRun(run_dir=run_dir)
    run.manifest = _read_json(run_dir / "manifest.json") or {}
    run.task = _read_json(run_dir / "task.json")
    run.result = _read_json(run_dir / "result.json")
    run.metrics = _read_json(run_dir / "metrics.json")
    events_path = run_dir / "events.jsonl"
    if events_path.exists():
        with open(events_path, encoding="utf-8") as fh:
            run.events = [json.loads(line) for line in fh if line.strip()]
    h5_path = run_dir / "robot_state.h5"
    if h5_path.exists():
        with h5py.File(h5_path, "r") as f:
            for key in f.keys():
                if key == "action":
                    continue
                run.states[key] = f[key][()]
            if "action" in f:
                for key in f["action"].keys():
                    run.actions[key] = f["action"][key][()]
    return run
