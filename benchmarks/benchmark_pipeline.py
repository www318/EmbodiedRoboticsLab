"""Benchmark harness: repeated pick-and-place trials with fixed and random scenes."""

from __future__ import annotations

import json
import time
from collections.abc import Callable
from pathlib import Path
from typing import Any

import numpy as np

from apps.simulator.session import SessionConfig, SimulationSession
from recording.metrics import aggregate_trials, trial_record
from robotics.core.types import TraceEvent
from robotics.manipulation.grasp import in_bin
from simulation.environments.tabletop import BIN_SPECS, SCENE_CATALOG


def run_trial(
    session: SimulationSession,
    *,
    seed: int | None,
    object_id: str = "red_cube",
    destination: str = "right_bin",
    record: bool = False,
) -> dict[str, Any]:
    """Reset the session, execute one pick-and-place task and collect metrics."""
    session.reset(seed=seed)
    layout = session.backend.layout
    initial_object_pos = None
    if layout is not None and object_id in layout.cube_positions:
        initial_object_pos = np.asarray(layout.cube_positions[object_id], dtype=np.float64).copy()

    planning_times: list[float] = []

    def _collect(event: TraceEvent) -> None:
        try:
            planning_times.append(float(event.data.get("time", 0.0)))
        except Exception:
            pass

    session.executor.event_bus.subscribe("planning", _collect)
    t_wall = time.perf_counter()
    try:
        result = session.run_pick_and_place(object_id, destination, record=record)
    finally:
        session.executor.event_bus.unsubscribe("planning", _collect)
    wall = time.perf_counter() - t_wall

    final_pos = session.backend.body_position(object_id)
    physics_ok = in_bin(final_pos, BIN_SPECS[destination], margin=0.012)

    detect_error_m: float | None = None
    for step in result.steps:
        if step.get("skill") == "detect_object" and step.get("success"):
            positions = step.get("outputs", {}).get("position")
            if positions is not None and initial_object_pos is not None:
                detect_error_m = float(np.linalg.norm(np.asarray(positions) - initial_object_pos))
            break

    return trial_record(
        success=result.success,
        failure_reason=result.failure_reason,
        sim_duration=result.duration,
        wall_duration=wall,
        recoveries=int(result.metrics.get("recoveries", 0)),
        seed=seed,
        object_id=object_id,
        destination=destination,
        physics_in_bin=physics_ok,
        object_position=final_pos.round(4).tolist(),
        detect_error_m=detect_error_m,
        planning_times=planning_times,
        recording_dir=result.metrics.get("recording_dir"),
    )


def run_benchmark(
    *,
    fixed_trials: int = 5,
    random_trials: int = 20,
    start_seed: int = 0,
    record: bool = False,
    recordings_dir: str = "recordings",
    perception_mode: str = "vision",
    output: str | None = None,
    progress: Callable[[str], None] | None = print,
    session: SimulationSession | None = None,
) -> dict[str, Any]:
    own_session = session is None
    if session is None:
        session = SimulationSession(
            SessionConfig(
                randomize=False,
                record=record,
                recordings_dir=recordings_dir,
                perception_mode=perception_mode,
            )
        )
    session.start()
    started_wall = time.time()
    trials: list[dict[str, Any]] = []
    try:
        for i in range(int(fixed_trials)):
            trial = run_trial(session, seed=None, record=record)
            trial["scene"] = "fixed"
            trials.append(trial)
            if progress:
                progress(f"[fixed {i + 1}/{fixed_trials}] success={trial['success']} "
                         f"physics_in_bin={trial['physics_in_bin']} sim={trial['sim_duration']:.1f}s "
                         f"wall={trial['wall_duration']:.2f}s")
        for i in range(int(random_trials)):
            seed = int(start_seed) + i
            trial = run_trial(session, seed=seed, record=record)
            trial["scene"] = "random"
            trials.append(trial)
            if progress:
                progress(f"[random {i + 1}/{random_trials} seed={seed}] success={trial['success']} "
                         f"physics_in_bin={trial['physics_in_bin']} sim={trial['sim_duration']:.1f}s "
                         f"wall={trial['wall_duration']:.2f}s"
                         + (f" failure={trial['failure_reason']}" if trial["failure_reason"] else ""))
    finally:
        if own_session:
            session.close()

    fixed = [t for t in trials if t["scene"] == "fixed"]
    random_ = [t for t in trials if t["scene"] == "random"]
    report = {
        "created_at": time.time(),
        "wall_duration": time.time() - started_wall,
        "perception_mode": perception_mode,
        "architecture": {
            "python": "3.11",
            "physics": "MuJoCo 3.4",
            "robot": "Franka Panda (7-DoF, torque control)",
            "planner": "RRT-Connect + shortcut smoothing",
            "controller": "joint PD + gravity compensation @ 100 Hz, physics @ 500 Hz",
        },
        "summary": {
            "all": aggregate_trials(trials),
            "fixed": aggregate_trials(fixed),
            "random": aggregate_trials(random_),
        },
        "trials": trials,
        "notes": [
            "All trials use vision perception (RGB-D) for object localisation and placement verification.",
            "physics_in_bin is checked from ground-truth simulation state and is the authority for success.",
        ],
    }
    if output:
        out_path = Path(output)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        with open(out_path, "w", encoding="utf-8") as fh:
            json.dump(report, fh, indent=2, ensure_ascii=False)
    return report


__all__ = ["run_trial", "run_benchmark", "SCENE_CATALOG"]
