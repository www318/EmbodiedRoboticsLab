"""Embodied Robotics Lab command line interface.

Usage examples:
    erl run --scene tabletop --task pick-and-place --object red_cube --target right_bin
    erl instruction "把红色方块放到右侧容器"
    erl demo
    erl benchmark --fixed-trials 3 --random-trials 10
    erl replay recordings/run_000001
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

import numpy as np

from apps.simulator.session import SessionConfig, SimulationSession
from robotics.core.types import TaskRequest, TaskResult


def _print_result(result: TaskResult, *, verbose: bool = True) -> None:
    print(f"status={result.status} success={result.success} failure_reason={result.failure_reason}")
    print(f"message={result.message}")
    print(
        f"sim_duration={result.duration:.2f}s wall_duration={result.metrics.get('wall_duration', 0.0):.2f}s "
        f"recoveries={result.metrics.get('recoveries', 0)} steps={len(result.steps)}"
    )
    if verbose:
        for step in result.steps:
            marker = "RECOVERY" if step.get("recovery") else "STEP"
            print(
                f"  [{marker:8s}] {step['skill']:<16s} success={step['success']!s:<5s} "
                f"reason={step['failure_reason'] or '-':<18s} sim={step['sim_duration']:.2f}s  {step['message']}"
            )
    if result.metrics.get("recording_dir"):
        print(f"recording_dir={result.metrics['recording_dir']}")


def _session_config(args: argparse.Namespace) -> SessionConfig:
    perception_mode = "oracle" if getattr(args, "oracle", False) else "vision"
    return SessionConfig(
        randomize=bool(getattr(args, "randomize", False)),
        obstacle=not bool(getattr(args, "no_obstacle", False)),
        perception_mode=perception_mode,
        seed=getattr(args, "seed", None),
        record=not bool(getattr(args, "no_record", False)),
        recordings_dir=getattr(args, "recordings_dir", "recordings"),
    )


def _build_request(args: argparse.Namespace) -> TaskRequest | None:
    task = args.task.replace("-", "_")
    params: dict[str, Any] = {}
    if task == "pick_and_place":
        params = {"object": args.object, "destination": args.target}
    elif task in ("pick", "detect"):
        params = {"object": args.object}
    elif task == "home":
        params = {}
    elif task == "move_pose":
        if args.x is None or args.y is None or args.z is None:
            raise SystemExit("--task move-pose requires --x --y --z")
        params = {"x": float(args.x), "y": float(args.y), "z": float(args.z)}
    elif task == "move_joint":
        if not args.q:
            raise SystemExit("--task move-joint requires --q (7 comma-separated radians)")
        q = [float(v) for v in args.q.split(",")]
        if len(q) != 7:
            raise SystemExit("--q must contain exactly 7 values")
        params = {"q": q}
    elif task == "stop":
        params = {}
    else:
        raise SystemExit(f"unsupported task '{args.task}'; supported: pick-and-place, pick, detect, home, move-pose, move-joint, stop")
    return TaskRequest(task_type=task, parameters=params, instruction="")


def _run_with_logging(args: argparse.Namespace, session: SimulationSession) -> TaskResult:
    def on_step(event) -> None:
        if not getattr(args, "verbose", True):
            return
        if event.kind == "skill":
            name = event.name
            ok = event.data.get("success")
            print(f"  skill {name:<16s} success={ok} reason={event.data.get('failure_reason') or '-'}")

    session.executor.event_bus.subscribe("skill", on_step)
    try:
        if getattr(args, "instruction", None):
            return session.run_instruction(args.instruction)
        request = _build_request(args)
        assert request is not None
        return session.run_task(request)
    finally:
        session.executor.event_bus.unsubscribe("skill", on_step)


def cmd_run(args: argparse.Namespace) -> int:
    seed = args.seed
    if seed is None and args.randomize:
        seed = 0
    config = _session_config(args)
    config.seed = seed
    with SimulationSession(config) as session:
        session.reset(seed=seed)
        result = _run_with_logging(args, session)
    _print_result(result, verbose=not args.quiet)
    if args.json:
        print(json.dumps(_result_json(result), indent=2, ensure_ascii=False))
    return 0 if result.success else 1


def cmd_instruction(args: argparse.Namespace) -> int:
    text = " ".join(args.text) if isinstance(args.text, list) else args.text
    config = _session_config(args)
    with SimulationSession(config) as session:
        session.reset(seed=args.seed)
        result = session.run_instruction(text)
    print(f"instruction: {text}")
    print(f"parse_source: {result.metrics.get('parse_source', '-')}")
    _print_result(result, verbose=not args.quiet)
    return 0 if result.success else 1


def cmd_demo(args: argparse.Namespace) -> int:
    config = SessionConfig(
        randomize=False,
        record=not args.no_record,
        recordings_dir=args.recordings_dir,
    )
    print("=== Embodied Robotics Lab demo: tabletop pick-and-place (vision mode) ===")
    with SimulationSession(config) as session:
        session.reset(seed=None)
        instruction = "找到桌面上的红色方块，绕开障碍物，将其抓取并放置到右侧容器中。"
        print(f"instruction: {instruction}")
        result = session.run_instruction(instruction)
        _print_result(result, verbose=True)
        final = session.backend.body_position("red_cube")
        print(f"ground-truth red_cube position: {final.round(4).tolist()}")
    return 0 if result.success else 1


def cmd_benchmark(args: argparse.Namespace) -> int:
    from benchmarks.benchmark_pipeline import run_benchmark

    report = run_benchmark(
        fixed_trials=args.fixed_trials,
        random_trials=args.random_trials,
        start_seed=args.start_seed,
        record=bool(args.record) and not args.no_record,
        recordings_dir=args.recordings_dir,
        perception_mode="oracle" if args.oracle else "vision",
        output=args.output,
    )
    summary = report["summary"]
    print("=== benchmark summary ===")
    for key in ("all", "fixed", "random"):
        s = summary[key]
        if s.get("trials", 0) == 0:
            continue
        print(
            f"{key:>6s}: trials={s['trials']} success_rate={s['success_rate']:.3f} "
            f"physics_in_bin_rate={s['physics_in_bin_rate']:.3f} "
            f"planning_p95={s['planning_p95_s'] * 1000:.1f} ms "
            f"detect_mean_err={s['detect_mean_error_mm']:.2f} mm "
            f"recoveries={s['recoveries_total']} failures={s['failure_counts']}"
        )
    if args.output:
        print(f"report written to {args.output}")
    return 0


def cmd_replay(args: argparse.Namespace) -> int:
    from recording.replay import list_runs, load_run

    run_dir = Path(args.run_dir)
    is_single_run = (run_dir / "manifest.json").exists() or (run_dir / "robot_state.h5").exists()
    if not is_single_run:
        runs = list_runs(run_dir)
        if not runs:
            print(f"no recordings found under '{args.run_dir}'", file=sys.stderr)
            return 1
        run_dir = runs[-1]
    run = load_run(run_dir)
    summary = run.summary()
    print(json.dumps(summary, indent=2, ensure_ascii=False))
    if args.timeline and run.num_samples:
        times = run.states["time"]
        for t in (times[0], float(np.median(times)), times[-1]):
            state = run.state_at(float(t))
            print(f"t={float(t):6.2f}s q={np.round(state['q'], 3).tolist()} "
                  f"ee={np.round(state['ee_pos'], 3).tolist()} gripper={float(state['gripper_opening']):.4f}")
    return 0


def cmd_shell(args: argparse.Namespace) -> int:
    from apps.cli.shell import run_shell

    config = _session_config(args)
    initial_seed = args.seed if args.seed is not None else (0 if getattr(args, "randomize", False) else None)
    with SimulationSession(config) as session:
        session.reset(seed=initial_seed)
        return run_shell(session, auto_reset=not args.no_auto_reset, current_seed=initial_seed)


def cmd_serve(args: argparse.Namespace) -> int:
    from apps.server.main import run_server
    from apps.server.worker import ServerConfig

    config = ServerConfig(
        host=args.host,
        port=args.port,
        realtime=not args.no_realtime,
        record=not args.no_record,
        recordings_dir=args.recordings_dir,
        seed=args.seed,
        randomize=args.randomize,
        obstacle=not args.no_obstacle,
        perception_mode="oracle" if args.oracle else "vision",
    )
    print(f"Embodied Robotics Lab server: http://{config.host}:{config.port} (realtime={config.realtime}, record={config.record})")
    run_server(config)
    return 0


def cmd_info(args: argparse.Namespace) -> int:
    from intelligence.skills.builtins import build_default_registry
    from intelligence.task_manager.task_engine import default_task_definitions
    from simulation.environments.tabletop import SCENE_CATALOG
    from simulation.mujoco_backend.model import HOME_Q

    registry = build_default_registry(HOME_Q)
    print("Scene:", SCENE_CATALOG["scene_id"])
    print("Objects:", sorted(SCENE_CATALOG["objects"]))
    print("Bins:", {k: np.asarray(v["center"]).tolist() for k, v in SCENE_CATALOG["bins"].items()})
    print("Skills:", registry.names())
    print("Tasks:", sorted(default_task_definitions()))
    return 0


def _result_json(result: TaskResult) -> dict[str, Any]:
    return {
        "request_id": result.request_id,
        "status": result.status,
        "success": result.success,
        "message": result.message,
        "failure_reason": result.failure_reason,
        "sim_duration": result.duration,
        "metrics": {k: v for k, v in result.metrics.items() if k != "steps"},
        "steps": [
            {
                "skill": s["skill"],
                "success": s["success"],
                "failure_reason": s["failure_reason"],
                "message": s["message"],
                "sim_duration": s["sim_duration"],
                "recovery": s.get("recovery", False),
            }
            for s in result.steps
        ],
    }


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="erl", description="Embodied Robotics Lab CLI")
    sub = parser.add_subparsers(dest="command", required=True)

    def add_common(p: argparse.ArgumentParser) -> None:
        p.add_argument("--scene", default="tabletop", help="scene name (only 'tabletop' for V1)")
        p.add_argument("--seed", type=int, default=None, help="random seed for object layout")
        p.add_argument("--randomize", action="store_true", help="sample a randomised object layout")
        p.add_argument("--no-obstacle", action="store_true", help="disable the obstacle pillar")
        p.add_argument("--oracle", action="store_true", help="DEBUG ONLY: use ground-truth poses instead of vision")
        p.add_argument("--no-record", action="store_true", help="disable run recording")
        p.add_argument("--recordings-dir", default="recordings")
        p.add_argument("--quiet", action="store_true")

    p_run = sub.add_parser("run", help="run a structured robot task")
    add_common(p_run)
    p_run.add_argument("--task", default="pick-and-place",
                       help="pick-and-place | pick | detect | home | move-pose | move-joint | stop")
    p_run.add_argument("--object", default="red_cube")
    p_run.add_argument("--target", default="right_bin")
    p_run.add_argument("--instruction", default=None, help="natural-language instruction (overrides --task)")
    p_run.add_argument("--x", type=float, default=None)
    p_run.add_argument("--y", type=float, default=None)
    p_run.add_argument("--z", type=float, default=None)
    p_run.add_argument("--q", default=None, help="7 comma-separated joint angles for move-joint")
    p_run.add_argument("--json", action="store_true")
    p_run.set_defaults(func=cmd_run)

    p_ins = sub.add_parser("instruction", help="run a natural-language instruction")
    add_common(p_ins)
    p_ins.add_argument("text", nargs="+")
    p_ins.set_defaults(func=cmd_instruction)

    p_demo = sub.add_parser("demo", help="run the end-to-end tabletop pick-and-place demo")
    p_demo.add_argument("--recordings-dir", default="recordings")
    p_demo.add_argument("--no-record", action="store_true")
    p_demo.set_defaults(func=cmd_demo)

    p_bench = sub.add_parser("benchmark", help="run repeated pick-and-place benchmark trials")
    p_bench.add_argument("--fixed-trials", type=int, default=5)
    p_bench.add_argument("--random-trials", type=int, default=20)
    p_bench.add_argument("--start-seed", type=int, default=0)
    p_bench.add_argument("--output", default="experiments/benchmark_results.json")
    p_bench.add_argument("--record", action="store_true", default=False, help="record every benchmark trial")
    p_bench.add_argument("--no-record", action="store_true")
    p_bench.add_argument("--recordings-dir", default="recordings")
    p_bench.add_argument("--oracle", action="store_true")
    p_bench.set_defaults(func=cmd_benchmark)

    p_replay = sub.add_parser("replay", help="inspect a recorded run")
    p_replay.add_argument("run_dir", nargs="?", default="recordings")
    p_replay.add_argument("--timeline", action="store_true")
    p_replay.set_defaults(func=cmd_replay)

    p_shell = sub.add_parser("shell", help="start the interactive robot shell (type instructions at the erl> prompt)")
    add_common(p_shell)
    p_shell.add_argument("--no-auto-reset", action="store_true",
                         help="do not reset the scene automatically after a successful pick-and-place")
    p_shell.set_defaults(func=cmd_shell)

    p_serve = sub.add_parser("serve", help="start the FastAPI backend and web workbench")
    add_common(p_serve)
    p_serve.add_argument("--host", default="127.0.0.1")
    p_serve.add_argument("--port", type=int, default=8000)
    p_serve.add_argument("--no-realtime", action="store_true", help="fast-forward simulation instead of wall-time pacing")
    p_serve.set_defaults(func=cmd_serve)

    p_info = sub.add_parser("info", help="show scene, skills and tasks")
    p_info.set_defaults(func=cmd_info)
    return parser


def main(argv: list[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    if getattr(args, "scene", "tabletop") not in (None, "tabletop"):
        parser.error("only the 'tabletop' scene is available in V1")
    return int(args.func(args))


if __name__ == "__main__":
    raise SystemExit(main())
