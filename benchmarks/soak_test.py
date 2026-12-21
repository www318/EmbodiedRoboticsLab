"""Soak test: run the full system continuously for a long simulation duration.

Example:
    PYTHONPATH=. .venv/bin/python -m benchmarks.soak_test --duration 1800 --output experiments/soak_result.json
"""

from __future__ import annotations

import argparse
import json
import time
from pathlib import Path

import numpy as np

from apps.simulator.session import SessionConfig, SimulationSession


def run_soak(
    duration_s: float = 1800.0,
    *,
    start_seed: int = 100,
    idle_between_tasks: float = 15.0,
    progress=print,
) -> dict:
    session = SimulationSession(SessionConfig(record=False))
    session.start()
    wall_start = time.perf_counter()
    sim_total = 0.0
    cycles = 0
    successes = 0
    failures: list[dict] = []
    max_finite_ok = True
    interrupted: str | None = None
    try:
        while sim_total < float(duration_s):
            seed = int(start_seed) + cycles
            session.reset(seed=seed)
            result = session.run_pick_and_place("red_cube", "right_bin", record=False)
            sim_total += result.duration
            cycles += 1
            if result.success:
                successes += 1
            else:
                failures.append({"cycle": cycles, "seed": seed, "failure_reason": result.failure_reason,
                                 "message": result.message})
            state = session.executor.robot_state()
            if not (np.all(np.isfinite(state.joints.position)) and np.all(np.isfinite(state.joints.velocity))):
                max_finite_ok = False
            if session.executor.supervisor.estopped:
                failures.append({"cycle": cycles, "seed": seed, "failure_reason": "safety_stop_latched",
                                 "message": session.executor.supervisor.stop_reason or ""})
                session.executor.clear_stop()

            # Idle portion: hold posture, exercise control loop and watchdog continuously
            idle_start = session.executor.sim_time()
            session.executor.advance(float(idle_between_tasks))
            sim_total += session.executor.sim_time() - idle_start

            if progress and (cycles == 1 or cycles % 5 == 0):
                progress(f"[soak] cycle={cycles} seed={seed} sim_total={sim_total:.1f}s "
                         f"successes={successes}/{cycles} wall={time.perf_counter() - wall_start:.1f}s")
    except Exception as exc:  # pragma: no cover - soak reports unexpected crashes
        interrupted = f"{type(exc).__name__}: {exc}"
    finally:
        session.close()
    wall = time.perf_counter() - wall_start
    return {
        "target_duration_s": float(duration_s),
        "sim_duration_s": sim_total,
        "cycles": cycles,
        "successes": successes,
        "success_rate": (successes / cycles) if cycles else float("nan"),
        "failures": failures,
        "finite_state_ok": max_finite_ok,
        "unexpected_exception": interrupted,
        "wall_duration_s": wall,
        "sim_speed_factor": (sim_total / wall) if wall > 0 else float("nan"),
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Soak test for Embodied Robotics Lab")
    parser.add_argument("--duration", type=float, default=1800.0, help="simulation seconds to run")
    parser.add_argument("--start-seed", type=int, default=100)
    parser.add_argument("--idle", type=float, default=15.0, help="idle simulation seconds between tasks")
    parser.add_argument("--output", default="experiments/soak_result.json")
    args = parser.parse_args(argv)
    report = run_soak(args.duration, start_seed=args.start_seed, idle_between_tasks=args.idle)
    print(json.dumps(report, indent=2, ensure_ascii=False))
    if args.output:
        out = Path(args.output)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(report, indent=2, ensure_ascii=False))
    ok = report["unexpected_exception"] is None and report["finite_state_ok"] and report["success_rate"] == 1.0
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
