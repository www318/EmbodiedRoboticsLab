"""Trial-level and aggregate metrics for experiments and acceptance reports."""

from __future__ import annotations

from collections.abc import Iterable
from typing import Any

import numpy as np


def percentile(values: Iterable[float], q: float) -> float:
    vals = np.asarray(list(values), dtype=np.float64)
    if vals.size == 0:
        return float("nan")
    return float(np.percentile(vals, q))


def aggregate_trials(trials: list[dict[str, Any]]) -> dict[str, Any]:
    if not trials:
        return {"trials": 0}
    successes = [bool(t.get("success")) for t in trials]
    physics_ok = [bool(t.get("physics_in_bin", t.get("success"))) for t in trials]
    planning_times: list[float] = []
    for t in trials:
        planning_times.extend(t.get("planning_times", []))
    detect_errors = [t["detect_error_m"] for t in trials if t.get("detect_error_m") is not None]
    sim_durations = [t.get("sim_duration", 0.0) for t in trials]
    wall_durations = [t.get("wall_duration", 0.0) for t in trials]
    recoveries = [t.get("recoveries", 0) for t in trials]
    failures = [t.get("failure_reason") for t in trials if not t.get("success") and t.get("failure_reason")]
    return {
        "trials": len(trials),
        "successes": int(sum(successes)),
        "success_rate": float(np.mean(successes)),
        "physics_in_bin_successes": int(sum(physics_ok)),
        "physics_in_bin_rate": float(np.mean(physics_ok)),
        "verification_mismatches": int(sum(1 for s, p in zip(successes, physics_ok, strict=True) if s != p)),
        "recoveries_total": int(sum(recoveries)),
        "trials_with_recovery": int(sum(1 for r in recoveries if r > 0)),
        "mean_sim_duration": float(np.mean(sim_durations)) if sim_durations else float("nan"),
        "mean_wall_duration": float(np.mean(wall_durations)) if wall_durations else float("nan"),
        "planning_count": len(planning_times),
        "planning_mean_s": float(np.mean(planning_times)) if planning_times else float("nan"),
        "planning_p95_s": percentile(planning_times, 95),
        "planning_max_s": float(np.max(planning_times)) if planning_times else float("nan"),
        "detect_mean_error_mm": 1000.0 * float(np.mean(detect_errors)) if detect_errors else float("nan"),
        "detect_max_error_mm": 1000.0 * float(np.max(detect_errors)) if detect_errors else float("nan"),
        "failure_counts": {reason: failures.count(reason) for reason in sorted(set(failures))},
    }


def trial_record(
    *,
    success: bool,
    failure_reason: str | None,
    sim_duration: float,
    wall_duration: float,
    recoveries: int,
    seed: int | None,
    object_id: str,
    destination: str,
    physics_in_bin: bool,
    object_position: list[float] | None,
    detect_error_m: float | None,
    planning_times: list[float],
    recording_dir: str | None = None,
) -> dict[str, Any]:
    return {
        "success": bool(success),
        "failure_reason": failure_reason,
        "sim_duration": float(sim_duration),
        "wall_duration": float(wall_duration),
        "recoveries": int(recoveries),
        "seed": seed,
        "object": object_id,
        "destination": destination,
        "physics_in_bin": bool(physics_in_bin),
        "object_position": object_position,
        "detect_error_m": detect_error_m,
        "planning_times": list(planning_times),
        "recording_dir": recording_dir,
    }
