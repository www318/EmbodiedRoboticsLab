# Embodied Robotics Lab · 机械臂视觉抓取与仿真工作台

**Python · MuJoCo · OpenCV · FastAPI · React · Three.js**

输入「找到红色方块，绕开障碍物，放进右侧容器」，工作台会展示机械臂从定位到放置的全过程。切换三维图层，对比视觉估计、运动轨迹和仿真真值，可以定位偏差出现在感知、规划还是夹取阶段。

[三维场景](apps/web-console/src/pages/Scene.tsx) · [运动规划](robotics/planning) · [端到端测试](tests/e2e/test_pick_and_place.py) · [抓放记录](experiments/benchmark_results.json) · [模型来源与许可](assets/THIRD_PARTY_LICENSES.md)

## 界面预览

| 系统概览 | 三维工作台 |
|---|---|
| ![系统概览](docs/screenshots/overview.png) | ![三维工作台](docs/screenshots/scene.png) |

抓取放置演示（本地 MuJoCo 仿真，`make serve` 启动工作台后运行「运行抓取演示」）：

![抓取放置演示](docs/screenshots/demo.gif)

## 仿真结果

固定场景 20 次、随机场景 100 次，均以物体实际落入目标容器判定成功。下表为仓库记录的本地仿真数据，未开展真机验证。

| 指标 | 本次实际运行结果 | 证据 |
| ---- | ---------------- | ---- |
| 测试套件 | **127 项全部通过**（unit 83 / simulation 9 / integration 7 / e2e 28） | `PYTHONPATH="$PWD" .venv/bin/python -m pytest` |
| 核心模块覆盖率 | **86%**（`pytest --cov`，语句覆盖 6339 条中 861 条未覆盖） | `PYTHONPATH="$PWD" .venv/bin/python -m pytest --cov` |
| 固定场景抓取放置 | **20 / 20 成功**（100%） | `experiments/benchmark_results.json` |
| 随机场景抓取放置 | **100 / 100 成功**（100%），全部物理落入容器 | 同上；`perception_mode=vision` |
| 验证与物理一致性 | 120 次试验 `verification_mismatches = 0` | 同上（物理真值独立判定） |
| 运动规划耗时 | P95 **21.8 ms**，最大 33.8 ms（目标 ≤ 2 s） | 同上 |
| 笛卡尔直线运动精度 | 抓取下降 **0.061 mm**、放置下降 **0.154 mm**、抬升 **0.049 mm**（评审限值 2 mm） | `robotics/trajectory/cartesian.py` + `tests/unit/test_v21_improvements.py` |
| 双指抓取验证 | 左右手指各约 **1.0 N** 接触力、开度 0.02 m、无误触，`reasons=[]` | `robotics/manipulation/grasp_quality.py`；Grasp/Lift/Transport/Verify 输出 |
| 重复任务短路 | 目标已在容器内 → `already_satisfied=true`，**零运动**直接成功 | `intelligence/skills/precondition.py`；E2E 用例 |
| 视觉定位误差 | 平均 **3.24 mm**，最大 **3.77 mm**；末端定位误差约 0.6 mm（目标 ≤ 5 mm） | 同上 + E2E 测试 |
| 控制 / 物理频率 | 控制 100 Hz（每 5 个物理步），物理 500 Hz（dt=0.2 ms） | 配置与测试 |
| 取消与安全停止 | 取消/急停在控制周期内生效并保持姿态；急停锁存拒绝新任务 | `tests/integration/test_runtime_skills.py` |
| 固定种子可复现 | 同 seed 布局、技能序列、最终位置一致 | `tests/e2e/test_pick_and_place.py` |
| 30 分钟连续运行 | **1801.06 s 仿真时长**、75 个循环全部成功、无异常/无非有限状态（墙钟 56.3 s，约 32× 实时） | `experiments/soak_result.json` |
| V2 Web 工作台 | 8 个页面 + 18 个 REST/WS 端点；浏览器实测通过（含 UI 触发中文指令任务成功，`run_000005`） | `docs/execution_traces/web_workbench_verification.md` |
| V2.1 可解释图层 | Scene 页 4 个可切换图层（TCP 坐标系 / 物体坐标系 / 实际执行轨迹 / 视觉估计幽灵标记）+ 真值-估计差值面板 | `apps/web-console/src/{components/SceneView.tsx,pages/Scene.tsx}` |

完整进度、已知问题与验收对照见 [`docs/CHECKPOINT.md`](docs/CHECKPOINT.md)。

---

## 1. 快速开始

依赖：[uv](https://docs.astral.sh/uv/)、Python 3.11、macOS ARM64 / Linux（本仓库在 macOS ARM64 上验证）。

```bash
make setup       # 创建 .venv，安装锁定依赖（pyproject + uv.lock）
make test        # 运行全部测试（127 项）
make demo        # 中文自然语言指令 + 视觉 OCR-free 抓取放置全流程
make shell       # 交互终端（erl> 提示符），持续接收自然语言/结构化指令
make serve       # 构建前端并启动 FastAPI + Web 工作台：http://127.0.0.1:8000
make serve-fast  # 同上但关闭墙钟节拍（任务快进，便于测试）
make web-dev     # 启动 Vite 开发服务器（代理 /api 与 /ws 到 127.0.0.1:8000）
make run         # 结构化命令：抓取红色方块放入右侧容器
make benchmark   # 5 固定 + 20 随机基准（可自定义次数）
make soak        # 30 分钟（仿真时间）连续运行测试
make replay      # 查看最近一次运行记录的时间线
make lint        # Ruff 检查
```

> **环境说明（重要）**：在部分受限环境（包括本仓库的构建沙箱）中，setuptools 的 editable wheel 构建会以 `EEXIST` 失败。`make setup` 会自动回退为“依赖 + 普通 wheel 安装”，并且所有 `make` 目标都会把源码目录放到 `PYTHONPATH` 最前面，因此修改源码立即生效。正常本机/CI 环境下会直接 editable 安装。`erl` 控制台脚本在两种安装方式下都可用。

也可以直接调用 CLI（等价于 `make` 目标）：

```bash
source .venv/bin/activate
erl info
erl run --scene tabletop --task pick-and-place --object red_cube --target right_bin
erl run --task pick-and-place --object blue_cube --target left_bin --seed 7
erl run --task pick-and-place --object red_cube --target right_bin --randomize --seed 3 --no-record
erl instruction "把蓝色方块放到左边容器"
erl run --task move-pose --x 0.50 --y 0.10 --z 0.62 --no-record
erl replay recordings/run_000001 --timeline
erl benchmark --fixed-trials 20 --random-trials 100 --no-record --output experiments/benchmark_results.json
```

`--oracle` 仅用于调试（使用仿真真值替代视觉，输出标记 `source="oracle"`）；默认永远是 `vision`。

## 2. 实现范围（ERL-00 ～ ERL-18 + V2.1）

| 编号 | 模块 | 实现要点 |
| ---- | ---- | -------- |
| ERL-00 | 工程初始化 | `pyproject.toml` + `uv.lock`、Ruff、Pytest、Makefile、GitHub Actions（`.github/workflows/ci.yml`）、ADR 与许可证清单 |
| ERL-01 | 数据契约 | `robotics/core`：`Pose/JointState/RobotState/CameraFrame/ObjectState/SceneState/Trajectory/ControlCommand/TaskRequest/TaskResult/TraceEvent`；单位/坐标系/四元数 wxyz/时间戳约定 |
| ERL-02 | 物理仿真 | `MuJoCoBackend` + `assets/scenes/tabletop.xml`：Panda 力矩变体、桌面、红/蓝方块、障碍柱、左右容器、RGB-D 相机、固定/随机布局、重置与离线渲染 |
| ERL-03 | HAL | `RobotInterface/GripperInterface/CameraInterface` 等协议、能力发现与校验；`MuJoCoRobot/MuJoCoGripper/MuJoCoCamera`、`MockRobot/MockCamera` |
| ERL-04 | 运行时 | `RobotExecutor`、`ControlLoop`、`SafetySupervisor`（限位/速度/力矩/看门狗/急停锁存）、`EventBus`、`MultiRateScheduler`、`SimulationClock` |
| ERL-05 | 空间几何 | 旋转矩阵/四元数/欧拉角/Exp-Log/SE(3)/TransformTree（组合、求逆、任意坐标系查询） |
| ERL-06 | 运动学/动力学 | FK、几何雅可比、数值参考雅可比、阻尼最小二乘 IK（自适应阻尼、关节限位、奇异值诊断、多起点）、质量矩阵、重力、逆动力学 |
| ERL-07 | 运动控制 | PD/PID、关节 PD + 重力补偿、限位钳制、力矩限位、轨迹跟踪与误差/饱和记录 |
| ERL-08 | 碰撞与规划 | Allowed Collision Matrix、状态/边碰撞检查、RRT、RRT-Connect、随机捷径平滑、超时/取消、目标 IK 多解避障 |
| ERL-09 | 轨迹生成 | 线性/三次/五次插值、最小时间计算、速度/加速度限幅检查、时间缩放、折线路径梯形时间参数化、插值采样 |
| ERL-10 | 视觉感知 | RGB-D 采集、相机内参/外参、HSV 分割、连通域、深度反投影、相机系→基座系、物体三维中心与偏航估计、置信度与多目标管理；Oracle 独立模块 |
| ERL-11 | 世界模型 | 物体注册表、感知更新、可见性（visible/missing/held/placed）、持有状态、障碍物、版本号与快照（深拷贝） |
| ERL-12 | 操作技能 | 14 个技能：home/move_joint/move_pose/detect_object/open_gripper/close_gripper/check_goal/approach/grasp/lift/transport/place/verify/stop；抓取由接触力产生 |
| ERL-13 | 任务引擎 | 任务定义与参数替换、步骤参数预校验、状态机、超时、取消、可重试失败恢复（open → home → detect → 从 approach 重跑）、结果汇总 |
| ERL-14 | 自然语言 | 规则解析器（中英文）、可选 OpenAI 兼容 Provider（标准库实现，无需 Key 可运行）、结构化输出校验、任务/字段白名单、失败回退规则解析器 |
| ERL-15 | 端到端验收 | `make demo`、`erl run`、测试套件、基准、30 分钟浸泡、记录与回放、执行日志 |
| ERL-16 | 后端服务 | `apps/server`：FastAPI REST + WebSocket、单 worker 线程仿真、线程安全 pause/resume/cancel/E-STOP、任务队列、规划预览、相机帧、录制/追踪/回放 API、静态托管前端 |
| ERL-17 | 前端工作台 | `apps/web-console`（React + TypeScript + Three.js）：8 个核心页面（Overview / Scene / Robot Inspector / Perception / Motion Planning / Task Studio / Agent / Runs · Replay） |
| ERL-18 | 记录与回放 | `recording` 记录器 + 回放 API + Runs/Replay 页面（时间线、末端轨迹图、步骤与事件）；V2 记录/回放 UI 化 |
| V2.1 | 评审整改 | ① 笛卡尔直线运动（`robotics/trajectory/cartesian.py`，垂直偏差 ≤ 2 mm）；② 双指抓取质量评估（`robotics/manipulation/grasp_quality.py`）；③ 任务前置检查与 `already_satisfied` 短路（`intelligence/skills/precondition.py`）；④ 3D 视图改用物理真值位姿、删除夹持吸附 hack；⑤ 接近后视觉重定位；⑥ 合规放置与自适应停稳；⑦ 可解释可视化图层 |

**尚未实现**：V2 方案中的 Scene Editor（交互式场景编辑）、Kinematics、Transform、Controller、Dataset、Training、Settings 页面，SQLite 数据库表结构，以及 V3～V6 的自研算法替换、数据集/训练/VLA、ROS 2、Rust/C++ 迁移与真实硬件驱动。`learning/`、`integrations/`、`robotics/{dynamics,estimation,safety}` 等目录目前仅为架构占位，**不宣称已实现**。

## 3. 系统架构与关键设计

详见 [`docs/architecture/overview.md`](docs/architecture/overview.md)、[`docs/contracts/data_contracts.md`](docs/contracts/data_contracts.md) 与 [`docs/adr/`](docs/adr/)。

```
apps/cli  →  intelligence/agent (规则解析/LLM)
          →  intelligence/task_manager (任务引擎 + recovery)
          →  intelligence/skills (14 个技能)  ←→  intelligence/world_model
          →  robotics/{manipulation, planning, trajectory, control, kinematics, geometry, perception}
          →  runtime/executor (控制循环 + 安全监督 + 事件总线 + 记录)
          →  hardware HAL  →  simulation/mujoco_backend (MuJoCo 3.4)
```

- **物理单线程**：`MuJoCoBackend` 持有唯一 `MjModel/MjData` 与渲染器（`RLock` 保护），仿真步进由 `RobotExecutor` 单上下文推进；500 Hz 物理、100 Hz 控制（每 5 个物理步计算一次力矩命令）。
- **力矩级控制**：`tau = Kp(q_des-q) + Kd(qd_des-qd) + g(q)`，加上关节限位/力矩钳制；夹爪通过 MuJoCo tendon 位置伺服闭合到 0，靠真实接触产生 `is_grasping`。
- **抓取规划**：顶端抓取；在 0°/90° 抓取偏航中选择 IK 可达且碰撞检测通过的方案（解决靠近容器壁时手掌与容器碰撞的问题）；下降段逐点做碰撞边校验并允许手指↔目标物接触（ACM）。
- **笛卡尔直线运动（V2.1）**：下降/抬升/放置改为沿单一直线段执行（IK 路点 + 三次 Hermite(s) + 五次时间律），实测垂直偏差 ≤ 0.16 mm；直线不可解时回退到关节空间插值并在输出中显式标注，不静默降级。
- **双指抓取验证（V2.1）**：只有左右手指都与目标体接触、法向力达标、开度合理且无误触时才算抓取成功；单指或误抓在 Grasp/Lift/Transport/Verify 四处均判失败并给出原因枚举。
- **真值/估计分离（V2.1）**：状态快照同时给出视觉信念 `world` 与 MuJoCo 真值 `physics`；机器人决策只读视觉信念，3D 视图渲染真值并可选叠加视觉估计标记与误差。
- **视觉与 Oracle 隔离**：`robotics/perception/pipeline.py` 不持有任何仿真后端；E2E 测试在视觉模式下注入 `FailingOracle`（被调用即失败）证明未使用真值。
- **LLM 只做高层解析**：白名单任务 `pick_and_place/pick/detect/home/stop` + 字段白名单 `{object, destination, color}`；出现电机/关节字段直接拒绝并回退规则解析器；没有 API Key 全流程照常运行。
- **技能/任务白名单与预校验**：任何未知技能、未知参数、越界值在产生任何运动前以 `invalid_parameters` 拒绝。

## 4. 验证与证据

| 验收项（V1 完整闭环） | 状态 | 证据 |
| -------------------- | ---- | ---- |
| 仿真正常启动与重置 | ✅ | `tests/simulation/test_simulation_backend.py`；固定/随机布局可复现 |
| RGB-D 相机真实采集图像 | ✅ | 640×480 RGB + z-depth；深度与解析投影一致（误差 < 8 mm 校验，实测约 1 mm） |
| 视觉定位目标物体 | ✅ | HSV + 深度反投影，平均误差 3.24 mm（120 次基准） |
| 相机到基座坐标转换 | ✅ | `camera_pose` (world←optical) + `TransformTree` 测试 |
| IK 求解有效关节状态 | ✅ | 8 次迭代收敛到 1e-4 m；多抓取/放置位姿参数化测试 |
| 运动规划避开障碍物 | ✅ | RRT-Connect + 障碍柱场景；所有路径边按 0.02 rad 复检 |
| 轨迹满足关节约束 | ✅ | 五次/梯形轨迹边界条件与限幅报告测试 |
| 闭环控制跟踪轨迹 | ✅ | 末端定位约 0.6 mm；轨迹末误差 ≤ 0.02 rad（settle 0.45 s） |
| 夹爪通过物理接触抓取 | ✅ | 接触力 + `is_grasping` + 夹爪开度 0.02 m；无物体瞬移 |
| 完成搬运与放置 | ✅ | 物理真值落入容器（120/120） |
| 检测抓取失败并恢复 | ✅ | 故障注入测试：`grasp_failed` → open/home/detect/approach 重跑成功；`object_slipped` 物理检查 |
| 验证物体最终位置 | ✅ | 视觉重检测 + `in_bin()`；`observation_mode="vision"` |
| 支持取消与安全停止 | ✅ | 取消在轨迹执行中生效；急停锁存后一个控制周期内阻断新动作并刹车保持 |
| 固定随机种子重复测试 | ✅ | 同 seed 两次运行：布局、步骤、最终位置（≤ 2 mm）一致 |

**演示输出**（真实日志见 [`docs/execution_traces/demo_run.log`](docs/execution_traces/demo_run.log)）：

```text
=== Embodied Robotics Lab demo: tabletop pick-and-place (vision mode) ===
instruction: 找到桌面上的红色方块，绕开障碍物，将其抓取并放置到右侧容器中。
status=succeeded success=True failure_reason=None
sim_duration=16.49s wall_duration=0.76s recoveries=0 steps=10
  [STEP] detect_object  found red_cube at [0.503, 0.079, 0.42]
  [STEP] open_gripper   gripper opened
  [STEP] approach       at pregrasp above red_cube
  [STEP] grasp          grasped red_cube
  [STEP] verify         grasp of red_cube verified
  [STEP] lift           lifted red_cube
  [STEP] verify         grasp of red_cube verified
  [STEP] transport      above right_bin with red_cube
  [STEP] place          placed red_cube in right_bin
  [STEP] verify         red_cube verified inside right_bin
recording_dir=recordings/run_000001
ground-truth red_cube position: [0.551, -0.2997, 0.4279]
```

**记录产物** `recordings/run_000001/`：`manifest.json`、`task.json`、`events.jsonl`、`robot_state.h5`（100 Hz：`q, qd, tau, ee_pos, ee_quat, gripper_opening, object_*`）、`action/values (N,8)`、`metrics.json`、`result.json`。`recording.replay.load_run()` 可读取并回放时间线。

**基准报告**：[`experiments/benchmark_results.json`](experiments/benchmark_results.json)（20 固定 + 100 随机，vision 模式，`--no-record`）：

| 集合 | 成功 | 物理落入容器 | 验证不一致 | 规划 P95 | 定位平均误差 | 平均仿真时长 | 平均墙钟 |
| ---- | ---- | ------------ | ---------- | -------- | ------------ | ------------ | -------- |
| 全部 120 | 120（100%） | 120（100%） | 0 | 21.8 ms | 3.24 mm | 9.15 s | 0.47 s |
| 固定 20 | 20（100%） | 20（100%） | 0 | 22.4 ms | 3.70 mm | 9.59 s | 0.49 s |
| 随机 100 | 100（100%） | 100（100%） | 0 | 19.7 ms | 3.14 mm | 9.06 s | 0.47 s |

> V2.1 对比：平均仿真时长 16.18 s → **9.15 s**（笛卡尔连续下降 + 自适应停稳 + 合规释放），成功率保持 100%。

**测试构成**（127 项，`pytest` 实测）：

| 层级 | 文件 | 数量 |
| ---- | ---- | ---- |
| unit | `test_core_types.py` / `test_geometry.py` / `test_kinematics_control.py` / `test_modules_unit.py` / `test_planning_trajectory.py` / `test_runtime_parts.py` / `test_trajectory.py` / `test_v21_improvements.py` | 10 / 14 / 12 / 14 / 7 / 6 / 8 / 12 = **83** |
| simulation | `test_simulation_backend.py` | **9** |
| integration | `test_runtime_skills.py` | **7** |
| e2e | `test_pick_and_place.py` / `test_cli.py` / `test_server.py` | 11 + 8 + 9 = **28** |

**覆盖率**：`pytest --cov` 总覆盖率 **86%**（6339 条语句 / 861 条未覆盖；`robotics/*` 69–100%、`simulation/mujoco_backend` 88–97%、`runtime` 87–100%、`intelligence/*` 均 ≥ 90%，含 `apps/server` 后端接口测试）。**30 分钟浸泡测试**：`benchmarks/soak_test.py` 连续运行 1801.06 s 仿真时间（75 个抓取-放置循环 + 循环间 15 s 保持态空转），75/75 成功、无异常退出、无非有限状态，结果见 `experiments/soak_result.json`。

## 5. 已知问题与限制（如实声明）

1. **Linux/CI 未在本机验证**：`.github/workflows/ci.yml` 已编写（Ubuntu 使用 `MUJOCO_GL=egl` + 安装 `libegl1` 等），但当前环境无法运行 GitHub Actions；首次推送到 GitHub 时可能需要微调 GL 依赖。
2. **macOS 深度渲染警告**：MuJoCo offscreen 渲染输出 `ARB_clip_control unavailable ... depth accuracy will be limited`；实测深度误差约 1 mm，对当前 4 cm 方块足够，但高精度研究需换用更精确的深度图生成方式或 `MUJOCO_GL` 后端。
3. **视觉范围有限**：HSV 颜色分割 + 已知桌面高度/方块尺寸；仅支持红/蓝方块；遮挡、强反光或与背景同色的物体可能失败。视角固定（顶视 RGB-D 单相机），没有多视角/连续跟踪；感知按需在 `detect`/`verify` 步骤采样，不是 30 Hz 后台感知线程。
4. **抓取工作空间受限**：为稳定满足 IK + 防碰撞，随机布局范围限定在 `x∈[0.50, 0.62]、y∈[-0.18, 0.18]`（已验证的 Panda 顶端抓取包络）；该范围之外可能 `ik_failed` 或 `grasp_pose_in_collision`。对称方块抓取偏航仅尝试 0°/90°。
5. **搬运碰撞模型** 使用夹爪中心刚性夹持的对称方块近似，检查抬升、搬运和放置下降时的方块与环境接触。离散采样无法保证连续无碰撞，也未建模夹持滑移。
6. **控制器性能**：PD + 重力补偿（无积分项、无惯性前馈）；大幅运动时瞬时关节误差最大约 0.15 rad，依靠 0.45 s 稳态趋近到 ≤ 0.02 rad 容差；轨迹速度上限 0.8 rad/s、加速度 3.0 rad/s²。
7. **LLM Provider 未做实网调用验证**：`OpenAICompatibleProvider` 仅用标准库 HTTP 实现，无 Key 时的回退与校验逻辑已由单元测试覆盖；使用真实模型（OpenAI/兼容网关）解析中文指令尚未在本环境中验证。
8. **真实硬件/实时性**：未包含任何真实机械臂驱动；仿真按快进方式运行，不提供硬实时保证（V5/V6 范围）。
9. **`make setup` 沙箱回退**：见第 1 节说明；`uv.lock` 已生成并锁定依赖版本。wheel 现已包含 `assets/`（场景 XML 与 Panda 网格，约 5.2 MB 压缩后），因此单独调用 `.venv/bin/erl` 可在任意目录运行（已在仓库外目录验证）；`make` 目标则始终优先使用源码树。
10. **V2 未实现部分**：工作台已实现 8 个核心页面与 ERL-16 的 REST/WS 端点；方案中的 Scene Editor（交互式场景编辑）、Kinematics、Transform、Controller、Dataset、Training、Settings 页面，SQLite 数据库表结构，以及 V3+ 的 MoveIt/ROS 2、强化学习/VLA、Rust/C++、真实硬件均未实现。
11. **Web 运行依赖 `websockets`**：uvicorn 需要 `websockets`（或 `wsproto`）才能处理 `/ws/events`；已加入核心依赖与 `uv.lock`（缺失时 WS 会 404，已修复并验证）。
12. **Web 实时模式与相机刷新率**：默认 `realtime=True`，一次抓取放置约 16 s 墙钟时间（`--no-realtime` 为约 0.5 s 快进）；实时相机帧约 3 Hz（`camera_interval=0.35 s` 仿真时间，RGB JPEG + Depth PNG），提高频率会增加离屏渲染开销。
13. **前端兼容性**：仅在 Chromium 内核的内置浏览器（窄视口 628×462）与生产构建下实测，未做 Firefox/Safari 及移动端适配；构建产物 `dist/`（JS 694 KB / gzip 188 KB）已提交并打入 wheel，需 Node.js 仅在重新构建/开发时。
14. **页面功能边界**：Scene 页显示的是视觉世界模型而非仿真真值（初始为空需 Detect）；机器人三维外观加载真实 Panda OBJ 网格（56 个文件约 30 MB，首次进入 Scene 页需约 2–4 s 加载并显示进度，之后切换页面使用缓存）；回放页是数据时间线 + 末端轨迹图 + 步骤/事件，不是 3D 录制重放；Planning 预览不叠加 3D 路径；单机器人/单场景，机器人忙时提交返回 409，暂停中的任务阻塞在物理线程直至 Resume 或 Cancel。
15. **测试中部分覆盖**：`robotics/planning/rrt.py`（单树 RRT）约为 69%，`simulation/mujoco_backend/backend.py` 约 89%；部分异常分支（渲染器失败、WebSocket 断线重连并发等）未覆盖。

## 6. 许可证

项目代码采用 Apache-2.0（见 [`LICENSE`](LICENSE)）。机器人模型资产来自 MuJoCo Menagerie `franka_emika_panda`（commit `c78175e`），许可证与修改说明见 [`assets/THIRD_PARTY_LICENSES.md`](assets/THIRD_PARTY_LICENSES.md)。依赖锁定见 `uv.lock`。
