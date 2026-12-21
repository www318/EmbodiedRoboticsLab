"""Entry point for launching the web backend with uvicorn."""

from __future__ import annotations

import argparse

from apps.server.worker import ServerConfig


def run_server(config: ServerConfig) -> None:
    import uvicorn

    from apps.server.app import create_app

    app = create_app(config)
    uvicorn.run(app, host=config.host, port=config.port, log_level="info")


def build_config(argv: list[str] | None = None) -> ServerConfig:
    parser = argparse.ArgumentParser(prog="erl serve", description="Embodied Robotics Lab web backend")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8000)
    parser.add_argument("--no-realtime", action="store_true", help="run simulation fast-forward (no wall-time pacing)")
    parser.add_argument("--no-record", action="store_true")
    parser.add_argument("--recordings-dir", default="recordings")
    parser.add_argument("--seed", type=int, default=None)
    parser.add_argument("--randomize", action="store_true")
    parser.add_argument("--oracle", action="store_true", help="DEBUG ONLY: use ground-truth object poses")
    parser.add_argument("--no-obstacle", action="store_true")
    args = parser.parse_args(argv)
    return ServerConfig(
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


def main(argv: list[str] | None = None) -> int:
    run_server(build_config(argv))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
