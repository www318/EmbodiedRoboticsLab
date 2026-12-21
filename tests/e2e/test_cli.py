import json
import subprocess
import sys
from pathlib import Path

import pytest

from apps.cli.main import main

ROOT = Path(__file__).resolve().parents[2]
pytestmark = [pytest.mark.e2e, pytest.mark.sim]


def test_cli_info(capsys):
    assert main(["info"]) == 0
    out = capsys.readouterr().out
    assert "Scene: tabletop" in out
    assert "pick_and_place" in out
    assert "approach" in out


def test_cli_home_task_without_recording(tmp_path):
    code = main(["run", "--task", "home", "--no-record", "--recordings-dir", str(tmp_path)])
    assert code == 0
    assert not list(tmp_path.glob("run_*"))


def test_cli_detect_json(tmp_path, capsys):
    code = main(["run", "--task", "detect", "--object", "red_cube", "--no-record", "--json", "--quiet"])
    assert code == 0
    out = capsys.readouterr().out
    json_part = out[out.index("{") :]
    payload = json.loads(json_part)
    assert payload["success"] is True
    assert payload["steps"][0]["skill"] == "detect_object"


def test_cli_rejects_unknown_scene():
    with pytest.raises(SystemExit):
        main(["run", "--scene", "kitchen", "--task", "home", "--no-record"])


def test_cli_benchmark_writes_report(tmp_path):
    out = tmp_path / "bench.json"
    code = main([
        "benchmark", "--fixed-trials", "1", "--random-trials", "0", "--no-record",
        "--output", str(out), "--recordings-dir", str(tmp_path / "rec"),
    ])
    assert code == 0
    report = json.loads(out.read_text())
    assert report["summary"]["fixed"]["trials"] == 1
    assert report["summary"]["fixed"]["success_rate"] == 1.0
    assert report["summary"]["fixed"]["physics_in_bin_rate"] == 1.0
    assert report["trials"][0]["success"] is True


def test_cli_replay_and_demo_recording(tmp_path, capsys):
    code = main(["demo", "--recordings-dir", str(tmp_path)])
    assert code == 0
    out = capsys.readouterr().out
    assert "status=succeeded" in out
    assert "ground-truth red_cube position" in out
    runs = sorted(tmp_path.glob("run_*"))
    assert len(runs) == 1
    assert (runs[0] / "manifest.json").exists() and (runs[0] / "robot_state.h5").exists()
    assert main(["replay", str(tmp_path), "--timeline"]) == 0
    replay_out = capsys.readouterr().out
    assert '"success": true' in replay_out
    assert "q=[" in replay_out


def test_interactive_shell_commands(tmp_path):
    import io

    from apps.cli.shell import run_shell
    from apps.simulator.session import SessionConfig, SimulationSession

    with SimulationSession(SessionConfig(record=False, recordings_dir=str(tmp_path))) as sess:
        sess.reset(seed=None)
        script = io.StringIO("help\ndetect red_cube\nrun home\nstatus\nquit\n")
        out = io.StringIO()
        code = run_shell(sess, stdin=script, stdout=out)
    text = out.getvalue()
    assert code == 0
    assert "erl>" in text and "交互终端" in text
    assert "found red_cube" in text
    assert "status=succeeded" in text
    assert "sim_time=" in text
    assert "已退出交互终端" in text


def test_module_entrypoint_subprocess():
    proc = subprocess.run(
        [sys.executable, "-m", "apps.cli", "info"],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        timeout=60,
        env={**__import__("os").environ, "PYTHONPATH": str(ROOT)},
    )
    assert proc.returncode == 0, proc.stderr
    assert "Scene: tabletop" in proc.stdout
