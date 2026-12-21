"""Interactive terminal shell for operating the robot system.

Keeps a single ``SimulationSession`` alive and executes natural-language instructions or
structured commands entered at the ``erl>`` prompt.
"""

from __future__ import annotations

import shlex
import sys
from typing import Any, TextIO

from apps.simulator.session import SimulationSession
from robotics.core.types import TaskRequest, TaskResult

HELP_TEXT = """可用命令:
  <自然语言指令>          例如: 把红色方块放到右侧容器 / 把蓝色方块放到左边容器
                          / 找到桌面上的红色方块，绕开障碍物，将其抓取并放置到右侧容器中。
  detect <object_id>     视觉检测并定位物体 (red_cube / blue_cube)
  run <task> [k=v ...]   结构化任务，例如:
                         run pick_and_place object=red_cube destination=right_bin
                         run pick object=blue_cube
                         run detect object=red_cube
                         run move_pose x=0.50 y=0.10 z=0.62
                         run move_joint q=0,0,0,-1.9,0,1.0,-0.785
                         run home
  clear-stop             解除急停并保持暂停
  resume                 恢复运行
  reset [seed]           重置场景；给出整数 seed 时采样随机布局
  status                 显示仿真时间、末端位姿、夹爪状态
  objects                显示世界模型中的物体状态
  skills / tasks         列出可用技能 / 任务
  record on|off          开关本次会话的运行记录
  help                   显示本帮助
  quit / exit            退出交互终端"""


def _print_result(result: TaskResult, out: TextIO) -> None:
    print(f"status={result.status} success={result.success} failure_reason={result.failure_reason}", file=out)
    print(f"message={result.message}", file=out)
    print(
        f"sim_duration={result.duration:.2f}s wall_duration={result.metrics.get('wall_duration', 0.0):.2f}s "
        f"recoveries={result.metrics.get('recoveries', 0)} steps={len(result.steps)}",
        file=out,
    )
    for step in result.steps:
        marker = "RECOVERY" if step.get("recovery") else "STEP"
        print(
            f"  [{marker:8s}] {step['skill']:<15s} success={step['success']!s:<5s} "
            f"reason={step['failure_reason'] or '-':<18s} sim={step['sim_duration']:.2f}s  {step['message']}",
            file=out,
        )
    if result.metrics.get("recording_dir"):
        print(f"recording_dir={result.metrics['recording_dir']}", file=out)


def _parse_value(raw: str) -> Any:
    lower = raw.lower()
    if lower in ("true", "false"):
        return lower == "true"
    try:
        return int(raw)
    except ValueError:
        pass
    try:
        return float(raw)
    except ValueError:
        pass
    if "," in raw:
        parts = raw.split(",")
        try:
            return [float(p) for p in parts]
        except ValueError:
            pass
    return raw.strip("\"'")


def _build_structured_request(line: str) -> TaskRequest:
    tokens = shlex.split(line)[1:]  # drop leading "run"
    if not tokens:
        raise ValueError("用法: run <task> [key=value ...]，例如 run home 或 run pick_and_place object=red_cube destination=right_bin")
    task_type = tokens[0].replace("-", "_")
    parameters: dict[str, Any] = {}
    for token in tokens[1:]:
        if "=" not in token:
            raise ValueError(f"参数 '{token}' 格式错误，应为 key=value")
        key, value = token.split("=", 1)
        parameters[key] = _parse_value(value)
    return TaskRequest(task_type=task_type, parameters=parameters, instruction="")


def _print_objects(session: SimulationSession, out: TextIO) -> None:
    data = session.world_model.to_dict()
    if not data["objects"]:
        print("世界模型为空：请先执行 detect <object_id> 或自然语言指令。", file=out)
        return
    for obj in data["objects"]:
        print(
            f"  {obj['id']:<10s} status={obj['status']:<8s} source={obj['source']:<7s} "
            f"position={obj['position']} confidence={obj['confidence']}",
            file=out,
        )
    print(
        f"  robot: status={data['robot']['status']} holding={data['robot']['holding_object']}",
        file=out,
    )


def _print_status(session: SimulationSession, out: TextIO) -> None:
    status = session.status()
    robot = status["robot"]
    print(f"sim_time={status['sim_time']:.2f}s", file=out)
    print(f"  ee_position={robot['ee_position']} gripper_opening={robot['gripper_opening']} "
          f"is_grasping={robot['is_grasping']} estopped={robot['estopped']}", file=out)
    print(f"  q={robot['q']}", file=out)


def run_shell(
    session: SimulationSession,
    *,
    stdin: TextIO | None = None,
    stdout: TextIO | None = None,
    auto_reset: bool = True,
    current_seed: int | None = None,
) -> int:
    """Run the interactive REPL loop until EOF or ``quit``/``exit``."""

    input_stream = sys.stdin if stdin is None else stdin
    out = sys.stdout if stdout is None else stdout
    echo = stdin is not None  # when scripted, echo input lines for readable transcripts

    print("=== Embodied Robotics Lab 交互终端 (V1) ===", file=out)
    print(
        f"场景: tabletop | 感知模式: {session.config.perception_mode} | 记录: "
        f"{'on' if session.config.record else 'off'} | 布局 seed: {current_seed}",
        file=out,
    )
    print("输入自然语言指令（如：把红色方块放到右侧容器），输入 help 查看全部命令，quit 退出。", file=out)

    while True:
        print("erl> ", end="", file=out, flush=True)
        raw_line = input_stream.readline()
        if raw_line == "":
            print("", file=out)
            print("输入已结束（EOF），退出交互终端。", file=out)
            return 0
        line = raw_line.strip()
        if echo:
            print(line, file=out)
        if not line:
            continue

        lower = line.lower()
        try:
            if lower in ("quit", "exit", "q", "退出"):
                print("已退出交互终端。", file=out)
                return 0
            if lower in ("help", "?", "帮助"):
                print(HELP_TEXT, file=out)
                continue
            if lower in ("skills", "技能"):
                print("技能: " + ", ".join(session.registry.names()), file=out)
                continue
            if lower in ("tasks", "任务"):
                print("任务: " + ", ".join(session.task_engine.task_types()), file=out)
                continue
            if lower == "status" or lower == "状态":
                _print_status(session, out)
                continue
            if lower in ("objects", "物体"):
                _print_objects(session, out)
                continue
            if lower == "clear-stop":
                if session.executor.supervisor.estopped:
                    session.executor.clear_stop()
                    session.executor.clear_cancel()
                    print("已解除急停，输入 resume 恢复运行。", file=out)
                else:
                    print("当前未急停。", file=out)
                continue
            if session.executor.supervisor.estopped:
                print("急停已锁存，请先输入 clear-stop。", file=out)
                continue
            if lower == "resume":
                session.executor.resume()
                print("已恢复运行。", file=out)
                continue
            if session.executor.paused:
                print("当前已暂停，请先输入 resume。", file=out)
                continue
            if lower.startswith("reset"):
                parts = line.split()
                if len(parts) == 1:
                    current_seed = None
                elif len(parts) == 2 and parts[1].lstrip("-").isdigit():
                    current_seed = int(parts[1])
                else:
                    print("用法: reset [seed]", file=out)
                    continue
                session.reset(seed=current_seed)
                print(f"场景已重置（布局 seed={current_seed}），机械臂回到 home 位姿。", file=out)
                continue
            if lower.startswith("record"):
                parts = line.split()
                if len(parts) == 2 and parts[1].lower() in ("on", "off"):
                    session.config.record = parts[1].lower() == "on"
                    print(f"记录已{'开启' if session.config.record else '关闭'}"
                          f"（目录: {session.config.recordings_dir}）。", file=out)
                else:
                    print("用法: record on|off", file=out)
                continue
            if lower.startswith("detect"):
                parts = line.split()
                if len(parts) != 2:
                    print("用法: detect <object_id>  (红色方块=red_cube，蓝色方块=blue_cube)", file=out)
                    continue
                request = TaskRequest(task_type="detect", parameters={"object": parts[1]}, instruction="")
                result = session.run_task(request)
                _print_result(result, out)
                continue
            if lower.startswith("run"):
                request = _build_structured_request(line)
                result = session.run_task(request)
                _print_result(result, out)
                if auto_reset and request.task_type == "pick_and_place" and result.success:
                    final_position = session.backend.body_position(str(request.parameters.get("object"))).round(4).tolist()
                    print(f"放置完成，物体真值位置: {final_position}", file=out)
                    session.reset(seed=current_seed)
                    print(f"场景已自动复位（seed={current_seed}），可继续下达下一条指令。", file=out)
                continue

            # Default: natural-language task
            result = session.run_instruction(line)
            print(f"parse_source: {result.metrics.get('parse_source', '-')}", file=out)
            _print_result(result, out)
            if auto_reset and result.success and result.status == "succeeded":
                request_type = ""
                # Identify placement tasks to reset the scene for the next instruction
                if any(step.get("skill") == "place" for step in result.steps):
                    request_type = "pick_and_place"
                if request_type == "pick_and_place":
                    session.reset(seed=current_seed)
                    print(f"场景已自动复位（seed={current_seed}），可继续下达下一条指令。", file=out)
        except KeyboardInterrupt:
            print("\n(已取消当前输入)", file=out)
            continue
        except Exception as exc:  # keep the shell alive on command errors
            print(f"错误: {type(exc).__name__}: {exc}", file=out)
            continue
