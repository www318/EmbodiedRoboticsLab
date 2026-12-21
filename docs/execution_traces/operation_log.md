# 实际操作记录（2026-12-21）

在 macOS ARM64（Python 3.11，MuJoCo 3.4.0）上对交付系统进行的实际操作。以下输出均为真实运行结果。

## 1. 环境信息（`erl info`）

```text
Scene: tabletop
Objects: ['blue_cube', 'red_cube']
Bins: {'right_bin': [0.55, -0.3, 0.4], 'left_bin': [0.55, 0.3, 0.4]}
Skills: ['approach', 'close_gripper', 'detect_object', 'grasp', 'home', 'lift', 'move_joint', 'move_pose', 'open_gripper', 'place', 'stop', 'transport', 'verify']
Tasks: ['detect', 'home', 'move_joint', 'move_pose', 'pick', 'pick_and_place', 'stop']
```

## 2. 标准演示（`make demo`，含记录）

```text
instruction: 找到桌面上的红色方块，绕开障碍物，将其抓取并放置到右侧容器中。
status=succeeded success=True failure_reason=None
message=task 'pick_and_place' completed
sim_duration=16.49s wall_duration=0.69s recoveries=0 steps=10
  detect_object  found red_cube at [0.503, 0.079, 0.42]
  open_gripper   gripper opened
  approach       at pregrasp above red_cube
  grasp          grasped red_cube
  verify         grasp of red_cube verified
  lift           lifted red_cube
  verify         grasp of red_cube verified
  transport      above right_bin with red_cube
  place          placed red_cube in right_bin
  verify         red_cube verified inside right_bin
recording_dir=recordings/run_000002
ground-truth red_cube position: [0.551, -0.2997, 0.4279]
```

相机快照（任务前后）显示：任务前红色方块位于桌面中央偏右（与蓝色方块、障碍柱、两个容器同屏），任务后红色方块位于绿色容器（`right_bin`，机器人右侧 −y）内部；蓝色方块保持原位。

## 3. 自然语言操作（蓝色方块 → 左侧容器）

```text
instruction: 把蓝色方块放到左边容器
parse_source: rules
status=succeeded success=True failure_reason=None
message=task 'pick_and_place' completed
sim_duration=15.55s wall_duration=0.69s recoveries=0 steps=10
  detect_object  found blue_cube at [0.462, -0.1, 0.42]
  approach/grasp/verify/lift/verify  全部成功
  transport      above left_bin with blue_cube
  place          placed blue_cube in left_bin
  verify         blue_cube verified inside left_bin
```

## 4. 随机场景（`--randomize --seed 42`）

```text
erl run --task pick-and-place --object red_cube --target right_bin --randomize --seed 42 --no-record
status=succeeded success=True failure_reason=None   sim_duration=16.18s wall_duration=0.52s
detect_object  found red_cube at [0.595, -0.022, 0.42]   （随机布局中的实际位置）
... 10 个步骤全部成功
```

## 5. 结构化子任务

| 命令 | 结果 | 仿真耗时 |
| ---- | ---- | -------- |
| `erl run --task detect --object red_cube --no-record` | 成功，红色方块估计 `[0.503, 0.079, 0.42]`（真值 `[0.50, 0.08, 0.4199]`） | 0.00 s |
| `erl run --task move-pose --x 0.50 --y 0.10 --z 0.62 --no-record` | 成功到达目标位姿 | 3.84 s |
| `erl run --task home --no-record` | 成功回到 home 位姿 | 0.50 s |

## 6. 无效指令拒绝

```text
instruction: 帮我把天花板刷成蓝色
status=failed success=False failure_reason=invalid_task
message=instruction not understood: '帮我把天花板刷成蓝色'. Supported tasks: pick_and_place, pick, detect, home, stop
sim_duration=0.00s wall_duration=0.00s steps=0
```

## 7. 回放最近一次记录（`erl replay recordings --timeline`）

```text
run_dir: recordings/run_000002
task_type: pick_and_place   status: succeeded   success: true
num_state_samples: 1649     num_events: 53      duration: 16.48 s
t= 0.00s q=[-0.0, -0.9, 0.0, -1.9, -0.0, 1.0, -0.785] ee=[0.17, 0.0, 0.661] gripper=0.0400
t= 8.24s q=[-0.43, -0.172, 0.526, -1.744, 0.087, 1.592, 0.872] ee=[0.503, 0.08, 0.519] gripper=0.0200
t=16.48s q=[-0.651, 0.409, 0.248, -0.851, -0.103, 1.251, 0.33] ee=[0.55, -0.3, 0.58] gripper=0.0400
```

## 8. 操作中发现并修复的问题

从仓库外目录直接运行 `.venv/bin/erl` 时报 `ParseXML: Error opening file '.../site-packages/assets/scenes/tabletop.xml'`：wheel 安装原先未打包 `assets/`，而 `make` 目标因 `PYTHONPATH` 指向源码树未暴露该问题。

修复：

- 将 `assets/` 作为包（`assets/__init__.py`）并通过 `pyproject.toml` 的 `[tool.setuptools.package-data]` 打入 wheel（压缩后约 5.2 MB）。
- `simulation/mujoco_backend/model.py` 增加 `_find_assets_root()`：支持 `ERL_ASSETS_DIR` 环境变量、源码树/包根目录、`sys.prefix/assets` 与从当前目录向上查找。
- 增加回归测试 `test_asset_root_resolution_default_and_env`。
- 重新安装后已从 `/tmp` 目录验证 `.venv/bin/erl run --task detect ...` 成功。

## 9. V2.1 评审整改操作记录（2026-12-21）

按 8 章评审意见实施 P0（6 项）与 P1（4 项），改动文件与实测：

```text
robotics/trajectory/cartesian.py            新增  笛卡尔直线规划/轨迹（Hermite(s)+五次时间律+限幅拉伸）
robotics/manipulation/grasp_quality.py      新增  双指抓取质量评估（接触/力/开度/持续时间/误触）
intelligence/skills/precondition.py         新增  check_goal 前置检查（already_satisfied / skip_skills）
intelligence/skills/base.py                 改    descend_to_pose → cartesian_move（2 mm 偏差预算）+ 显式关节空间回退
intelligence/skills/pick_place.py           改    Grasp/Lift/Transport/Verify 接入双指评估；Place 精细放置+合规释放；Approach 视觉重定位
intelligence/skills/builtins.py             改    注册 check_goal 技能（14 个）
intelligence/task_manager/task_engine.py    改    TaskDefinition.precheck + 短路/步骤过滤；E-STOP 优先于取消
intelligence/recovery/recovery.py           改    新增 cartesian_deviation / grasp_unstable 可恢复原因
robotics/planning/collision.py              改    transport ACM 允许 payload↔table（抬升起始接触为合法）
runtime/executor.py                         改    自适应停稳（≤0.008 rad 提前结束 settle）
simulation/mujoco_backend/backend.py        改    grasp_contacts / bodies_in_contact（物理接触反馈）
apps/server/worker.py                       改    snapshot 新增 physics.objects（MuJoCo 真值）
apps/web-console/src/components/SceneView.tsx 改  真值位姿渲染、删除夹持吸附 hack、4 个可解释图层
apps/web-console/src/pages/Scene.tsx        改    图层开关 + 真值/估计对照面板
apps/web-console/src/types.ts                改    AppState.physics
tests/unit/test_v21_improvements.py         新增  12 项（笛卡尔精度/不可达/超限、双指评估、前置短路）
tests/e2e/test_pick_and_place.py            改    新增「重复任务短路」用例
tests/e2e/test_server.py                    改    新增物理真值与视觉信念分离断言
```

关键实测输出：

```text
抓取下降   motion_mode=cartesian  max_line_deviation=0.061 mm  waypoints=25
放置下降   motion_mode=cartesian  max_line_deviation=0.154 mm  waypoints=24
抬升       motion_mode=cartesian  max_line_deviation=0.049 mm
双指抓取   left=1.00 N / right=0.99 N  opening=0.020 m  reasons=[]  other_contacts=[]
放置精度   placement_error=3.0 mm  placement_precise=True
重复任务   steps=["check_goal"]  sim_duration=0.0  already_satisfied=True
任务时长   16.18 s → 9.15 s（平均仿真时长，120 次基准）
```

回归门槛：`ruff` 零告警；`pytest` 127 项通过；基准 120/120 成功（physics_in_bin 100%，恢复 0）；浸泡 1801.06 s / 75 循环全部成功。
