# CHECKPOINT — Embodied Robotics Lab

- 日期：2026-12-21
- 版本：`0.3.0`（V0 + V1 + V2 核心工作台 + V2.1 评审整改）
- 状态：**V0 / V1 完成并通过验收；V2（ERL-16 后端、ERL-17 核心页面、ERL-18 回放 UI）已完成；V2.1 评审整改（ERL-19 ～ ERL-28 的 P0/P1 子集）已完成；V3 及以后未开始**
- 记录原则：以下所有数字均来自本仓库当前代码的实际运行；未实现/未验证内容明确标注。

## 0. 本轮（V2.1 评审整改）摘要

评审提出的 6 个 P0 / 5 个 P1 问题中，**P0 全部落地**，P1 落地 4 项（剩余 1 项为多传感器连续跟踪，超出本仓库范围）。对应任务编号与实测结果：

| 任务 | 评审问题 | 状态 | 实测证据 |
| ---- | -------- | ---- | -------- |
| ERL-19 | 3D 视图"吸附"假象；物理真值/视觉估计混淆 | ✅ 完成 | 快照新增 `physics.objects`（MuJoCo 真值），Scene 页方块改由真值位姿驱动、删除夹持吸附 hack；新增「物理真值 vs 视觉估计」面板与差值显示；`tests/e2e/test_server.py` 断言真值与视觉分离 |
| ERL-20 | 单指/误抓也算成功 | ✅ 完成 | 新增 `robotics/manipulation/grasp_quality.py`；Grasp/Lift/Transport/Verify 全部走双指接触 + 法向力 + 开度 + 持续时间评估；实测左/右指各约 1.0 N，`reasons=[]` |
| ERL-21 | 重复任务仍然空跑 | ✅ 完成 | 新增 `check_goal` 前置检查技能 + 任务引擎 `precheck` 短路；目标已满足 → `already_satisfied=True` 直接成功且零运动；对象已握持 → 跳过 `open_gripper/detect_object/approach/grasp` |
| ERL-22 | 竖直下降不直、需 ≤ 2 mm | ✅ 完成 | 新增 `robotics/trajectory/cartesian.py`（Hermite(s)+五次时间律）；抓取下降实测 **0.061 mm**、放置下降 **0.154 mm**、抬升 **0.049 mm**（限值 2 mm） |
| ERL-23 | 轨迹割裂、停顿多 | ✅ 部分完成 | 下降/抬升/放置改为笛卡尔直线连续轨迹；执行器自适应停稳（误差 ≤ 0.008 rad 提前结束 settle）；合规释放（视觉观测到静止即提前返回）。任务平均仿真时长 **16.18 s → 9.15 s**（−43%） |
| ERL-24 | 放置精度与合规放置 | ✅ 完成 | `place` 新增 `place_clearance`（默认 4 mm）与 `compliant`（默认开）；`verify` 输出 `placement_error`（实测 3.0 mm）与 `placement_precise` |
| ERL-25 | 接近后不复核目标位置 | ✅ 完成 | Approach 到位后重新检测并重算抓取位姿，偏移 > 12 mm 时重规划并二次接近（`relocalisation` 诊断字段） |
| ERL-26 | 抓取中途滑落无监测 | ✅ 完成 | Lift/Transport 每步复核双指接触；滑落判定为 `object_slipped` 并可恢复 |
| ERL-27 | 3D 视图不可解释 | ✅ 完成 | Scene 页新增 4 个可切换图层：TCP 坐标系、物体坐标系、实际执行轨迹（TCP trail）、视觉估计幽灵标记（含与真值的连线） |
| ERL-28 | 失败原因不可读 | ✅ 部分完成 | 技能失败原因新增 `cartesian_deviation` / `grasp_unstable`，全部技能输出 `grasp_quality`（接触标志、力、开度、误触列表、原因枚举）；任务引擎在 E-STOP 时优先报 `safety_stop` |

## 1. 模块进度总览

| 编号 | 模块 | 状态 | 主要产物 / 证据 |
| ---- | ---- | ---- | -------------- |
| ERL-00 | 工程初始化 | ✅ | `pyproject.toml`、`uv.lock`、`Makefile`、`.github/workflows/ci.yml`、`docs/adr/0001`、`assets/THIRD_PARTY_LICENSES.md` |
| ERL-01 | 统一数据结构与接口 | ✅ | `robotics/core/{types,errors,clock,interfaces}.py`；`tests/unit/test_core_types.py`（10） |
| ERL-02 | MuJoCo 物理仿真 | ✅ | `simulation/mujoco_backend/{backend,model}.py`、`assets/scenes/tabletop.xml`、`panda_torque.xml`；`tests/simulation/test_simulation_backend.py`（9） |
| ERL-03 | HAL | ✅ | `hardware/drivers/mujoco.py`、`hardware/mock/robot.py`、`hardware/interfaces/__init__.py`；契约/能力校验测试 |
| ERL-04 | 运行时 | ✅ | `runtime/{executor,control_loop,supervisor,event_bus,scheduler}.py`；`tests/unit/test_runtime_parts.py`（6）+ 集成安全/取消测试 |
| ERL-05 | 空间几何/Transform Tree | ✅ | `robotics/geometry/{rotation,quaternion,se3,transform_tree}.py`；`tests/unit/test_geometry.py`（14） |
| ERL-06 | 运动学/动力学 | ✅ | `robotics/kinematics/{forward,inverse,jacobian}.py`、`simulation/mujoco_backend/kinematics.py`；FK/数值雅可比/IK/质量矩阵/逆动力学测试 |
| ERL-07 | 运动控制 | ✅ | `robotics/control/{pd,pid,joint_controller,cartesian_controller}.py`；轨迹跟踪回放与增益实测 |
| ERL-08 | 碰撞检测与规划 | ✅ | `robotics/planning/{collision,rrt,rrt_connect,planner}.py`、`simulation/mujoco_backend/collision_world.py`；ACM/RRT-Connect 避障测试 |
| ERL-09 | 轨迹生成 | ✅ | `robotics/trajectory/{interpolation,limits,time_parameterization}.py`；`tests/unit/test_trajectory.py`（8） |
| ERL-10 | 视觉感知 | ✅ | `robotics/perception/{camera,segmentation,detection,localization,pipeline,oracle}.py`；定位误差实测 3.24 mm（均值）/3.77 mm（最大） |
| ERL-11 | 世界模型 | ✅ | `intelligence/world_model/world_model.py`；`tests/unit/test_modules_unit.py` |
| ERL-12 | 操作技能 | ✅ | `intelligence/skills/{base,registry,motion,gripper,perception,pick_place,precondition,builtins}.py`；14 个技能（含 `check_goal` 前置检查） |
| ERL-13 | 任务执行引擎 | ✅ | `intelligence/task_manager/task_engine.py`、`intelligence/recovery/recovery.py`；恢复/取消/超时/校验测试 |
| ERL-14 | 自然语言与 Agent | ✅ | `intelligence/agent/{parser,providers,agent}.py`；中文/英文规则解析、Scripted LLM、无 Key 回退测试 |
| ERL-15 | 端到端与验收 | ✅ | `apps/simulator/session.py`、`apps/cli/main.py`、`recording/*`、`benchmarks/*`、`tests/e2e/*`；`make demo` 成功 |
| ERL-16 | 后端服务 | ✅ | `apps/server/{worker,app,main}.py`：FastAPI REST（全部 ERL-16 端点 + `/api/agent/parse`、`/api/events`、`/api/system`）+ `WS /ws/events`、单 worker 线程、GL 线程安全相机缓存；`tests/e2e/test_server.py`（9） |
| ERL-17 | 前端工作台 | ✅（核心 8 页） | `apps/web-console`（React 18 + TypeScript + Three.js + Vite）；Overview / Scene（真实 Panda 网格 + 阴影/PBR 渲染）/ Robot Inspector / Perception / Motion Planning / Task Studio / Agent / Runs · Replay；`dist/` 由 FastAPI 托管 |
| ERL-18 | 记录与回放 | ✅（数据回放） | `recording/*` 已有记录器；`/api/recordings*`、`/api/runs/{id}/trace` 与 Runs/Replay 页面（时间线滑块、末端轨迹图、步骤/事件列表）；不含 3D 录制重放 |
| V2.1 | 评审整改 ERL-19 ～ ERL-28 | ✅（P0 全量 + P1 4 项） | `robotics/trajectory/cartesian.py`、`robotics/manipulation/grasp_quality.py`、`intelligence/skills/precondition.py`、`apps/web-console` 可解释图层；`tests/unit/test_v21_improvements.py`（12） |
| ERL-17 剩余页面 / 数据库 | Scene Editor、Kinematics、Transform、Controller、Dataset、Training、Settings；SQLite 表 | ⛔ 未实现 | 仅文档/架构规划，不宣称存在 |
| V3+ | 自研参考实现替换、V4 学习、V5 ROS 2/Rust、V6 真机 | ⛔ 未开始 | 仅保留接口协议与 ADR-0005；V2.1 评审整改已占用 ERL-19 ～ ERL-28 编号 |

## 2. 本轮验证结果

### 2.1 测试（`PYTHONPATH="$PWD" .venv/bin/python -m pytest`）

- **127 passed**，耗时约 16 s（含完整抓取-放置仿真、故障注入、CLI 子进程、FastAPI 接口与 WebSocket 测试）。
- 分项：unit 83、simulation 9、integration 7、e2e 28（pick_and_place 11、CLI 8、server 9）。
- 本轮新增：`tests/unit/test_v21_improvements.py`（12 项：笛卡尔偏差预算 2 mm、不可达目标、偏差超限拒绝、双指抓取评估 5 项、前置检查短路 2 项）、`tests/e2e/test_pick_and_place.py` 新增「重复任务短路」用例、`tests/e2e/test_server.py` 新增物理真值分离断言。

### 2.2 基准（`experiments/benchmark_results.json`）

命令：

```bash
PYTHONPATH="$PWD" .venv/bin/python -m apps.cli benchmark \
  --fixed-trials 20 --random-trials 100 --start-seed 0 --no-record \
  --output experiments/benchmark_results.json
```

| 集合 | 试验 | 成功 | 物理落入容器 | 验证不一致 | 规划 P95 / 最大 | 定位误差均值 / 最大 | 平均仿真 / 墙钟 |
| ---- | ---- | ---- | ------------ | ---------- | --------------- | ------------------- | --------------- |
| 全部 | 120 | 120 (100%) | 120 (100%) | 0 | 21.8 / 33.8 ms | 3.24 / 3.77 mm | **9.15 s** / 0.47 s |
| 固定场景 | 20 | 20 (100%) | 20 (100%) | 0 | 22.4 / 26.3 ms | 3.70 / 3.70 mm | 9.59 s / 0.49 s |
| 随机场景（seed 0..99） | 100 | 100 (100%) | 100 (100%) | 0 | 19.7 / 33.8 ms | 3.14 / 3.77 mm | 9.06 s / 0.47 s |

> V2.1 对比：平均仿真时长由 **16.18 s 降至 9.15 s（−43%）**，来自笛卡尔连续下降与自适应停稳/合规释放；成功率与物理落入容器率保持 100%，恢复次数仍为 0。

- 规划次数：360 次动作规划，均值 1.2 ms；恢复次数 0；失败 0。
- 视觉模式 `perception_mode="vision"`；「物理落入容器」由 `MuJoCoBackend.body_position` + `in_bin()` 独立判定。
- 随机布局范围：`x∈[0.50, 0.62]`，`y∈[-0.18, 0.18]`（经网格验证的 Panda 顶端抓取可行包络；详见限制说明）。

### 2.3 30 分钟浸泡测试（`experiments/soak_result.json`）

命令：`make soak`（`benchmarks/soak_test.py --duration 1800`）

- 仿真时长 **1801.06 s（约 30 分钟）**，75 个「随机场景抓取-放置 + 15 s 保持态空转」循环；
- 成功 **75/75**，`failures=[]`，`finite_state_ok=true`，`unexpected_exception=null`；
- 墙钟 56.3 s，仿真加速比约 32×（说明：这是无渲染快进，不是实时运行）；
- V2.1 对比：循环数由 58 提升到 75（单次任务更快：笛卡尔连续下降 + 自适应停稳 + 合规释放），成功率仍为 100%。

### 2.4 演示与记录

- `make demo` 真实日志：`docs/execution_traces/demo_run.log`（中文指令 → `status=succeeded`，10 步全成功，sim 16.49 s / wall 0.76 s；真值位置 `[0.551, -0.2997, 0.4279]` 位于右侧容器内）。
- 实际记录目录：`recordings/run_000001/`（约 628 KB，含 `manifest/task/result/metrics/events.jsonl/robot_state.h5`），`erl replay recordings --timeline` 可回放。
- 基准摘要：`docs/execution_traces/benchmark_summary.txt`。

### 2.5 Web 工作台（V2）验证

- 启动：`erl serve` / `make serve`（realtime=True，record=True，vision 模式，默认 `http://127.0.0.1:8000`）。
- 浏览器实测（IDE 内置 Chromium 628×462 视口）：Overview、Scene（Three.js 场景 + 视觉检测后显示红/蓝方块）、Robot Inspector、Perception（RGB-D 实时画面）、Motion Planning（默认目标规划成功，轨迹时长 1.016 s、max waypoint step 0.600 rad、关节路径图）、Agent、Runs / Replay 均正常；通过 Agent 页面提交默认中文指令生成任务 `task-b9b45ff6`，10 步全部成功，仿真 16.48 s，录制 `recordings/run_000005`。
- 接口自动化：`tests/e2e/test_server.py` 9 项全部通过（任务生命周期/录制/追踪/回放、取消、急停与重启、规划预览、RGB/Depth 相机帧、暂停恢复、WebSocket、前端托管）。
- 修复记录：① uvicorn 缺少 `websockets` 导致 `/ws/events` 404（已加入依赖并锁定）；② HTTP 线程直接渲染导致 OpenGL 跨线程挂死（改为物理线程 `step_hooks` 捕获 + 缓存，见 ADR-0006）。
- 详细记录：`docs/execution_traces/web_workbench_verification.md`（含第 5 节 404/409 修复、第 6 节真实 Panda 网格渲染与移除悬浮球、第 7 节空闲/运行状态说明、第 8 节环境反射/木纹桌面/MuJoCo 渲染视图/自动演示/检测框叠加）。
- 三维场景后续修复：移除末端青色悬浮标记球；新增 `/api/robots/panda_1/visual` + `/robot-assets/*`；快照 links 扩展为 11 刚体（含手指）；Scene 页加载真实 Panda OBJ 网格并按刚体位姿驱动，启用 ACES 色调映射、阴影、PBR 材质；标题/状态与图例移出画布避免遮挡（`task-d5ce049c` 实时任务中途/完成截图验证）。
- **V2.1 新增**：Scene 页方块改由 `/api/robots/panda_1/state` 的 `physics.objects`（MuJoCo 真值）驱动，删除"握持时吸附到夹爪"的显示 hack；新增 4 个可切换图层（TCP 坐标系 / 物体坐标系 / 实际执行轨迹 / 视觉估计幽灵标记）；侧栏新增「物理真值 vs 视觉估计」面板，逐物体显示真值坐标、视觉估计坐标与差值（mm）。

## 3. 关键实现决策速记

- 力矩控制变体 `panda_torque.xml`（手臂 7 关节为 `<motor>`，夹爪保持位置伺服）；控制器 PD + 重力补偿，默认 `Kp=[180,180,140,100,60,45,25]`、`Kd=[24,28,22,15,8,6,4]`，settle 0.45 s，关节容差 0.02 rad。
- 抓取偏航候选 `(0°, 90°)`：当方块靠近容器壁时 90° 抓取避免手掌碰撞。
- 运动规划：`plan_with_ik` 多起点 IK（8 次随机重启）+ RRT-Connect（step 0.25 rad、碰撞分辨率 0.05 rad、捷径平滑、超时 3 s）。
- 抓取失败恢复：故障注入测试验证 `grasp_failed` 后 `open_gripper → home → detect_object → approach…` 重跑成功且最终物理落入容器。
- 取消/安全停止：取消事件在 `execute_trajectory` 每 10 个物理步检查；`emergency_stop()` 同步锁存，控制节拍改为下发重力+阻尼刹车，新任务立即被拒绝；`clear_stop()` 后恢复。
- 视觉/感知隔离：`DetectObjectSkill` 仅当 `perception_mode=="oracle"` 才访问 `OraclePerception`；E2E 用 `FailingOracle` 哨兵验证。
- **V2.1 · 笛卡尔直线运动**：`plan_cartesian_line` 在直线段上按 6 mm 间距 + 5% 旋转步长采样 IK 路点，关节空间用三次 Hermite（对路径参数 s）插值，轨迹用五次时间律（rest-to-rest），按关节速度/加速度限幅自动拉长时间；执行后用 FK 逐点测量垂直于直线的偏差，超出 `max_line_deviation`（默认 2 mm）即拒绝该路径。直线无法求解时回退到关节空间五次插值，并在输出中显式标记 `motion_mode="joint_fallback"`（不静默降级）。
- **V2.1 · 双指抓取评估**：`MuJoCoBackend.grasp_contacts(target)` 汇总左右手指与目标体的接触标志、各自法向力（`mj_contactForce` 的法向分量）、以及手指触碰的非目标刚体；`evaluate_grasp` 输出 `stable / reasons / left_force / right_force / opening / other_contacts`，失败原因枚举：`target_mismatch`、`left_finger_no_contact`、`left_finger_low_force`、`right_finger_no_contact`、`right_finger_low_force`、`gripper_opening_out_of_range`、`unintended_contacts`、`contact_not_sustained`。
- **V2.1 · 任务前置检查**：`TaskDefinition.precheck` 指定前置技能；引擎在执行计划前先跑一次 `check_goal`（仅视觉/预言机观测，不读物理真值），若目标已在容器内则直接返回 `status="succeeded"`、`metrics.already_satisfied=True` 且零运动；若对象已在夹爪中则按 `SKIP_WHEN_HELD` 过滤掉 `open_gripper/detect_object/approach/grasp` 步骤。
- **V2.1 · 真值/估计分离**：状态快照同时携带 `world`（视觉世界模型信念）与 `physics`（MuJoCo 真值，仅用于可视化与物理断言）；机器人决策链只读 `world`/感知，Scene 页同时渲染两者并显示差值。
- **V2.1 · 自适应停稳**：轨迹执行结束后进入 settle 阶段，一旦关节误差 ≤ 0.008 rad（`RuntimeConfig.trajectory_settle_tolerance`）立即结束等待；`place` 的释放等待改为"视觉观测到物体静止即返回"（`compliant=true`），上限仍为 `settle_time`。

## 4. 已知问题清单（与 README 一致）

1. **CI 未在 GitHub 实际运行**：workflow 已提供（Ubuntu EGL 依赖、macOS 任务）；首次推送可能需要调整系统 GL 库。
2. **深度渲染警告**：macOS offscreen 渲染提示 `ARB_clip_control unavailable`；实测深度误差约 1 mm，满足 V1 但高精度任务需注意。
3. **感知能力边界**：HSV 颜色 + 固定顶视相机 + 已知方块尺寸/桌面高度；仅红/蓝方块；遮挡/同色背景/反光会失败；无连续感知线程。
4. **抓取包络限制**：随机采样限定在可行包络内；包络外目标可能 `ik_failed` 或 `grasp_pose_in_collision`（例如 `x≈0.63, y≈-0.16` 在调试中因预抓取 IK 不可达失败——随后据此收紧了采样范围，而非隐藏问题）。
5. **搬运碰撞模型** 使用夹爪中心刚性夹持的对称方块近似，检查抬升、搬运和放置下降时的方块与环境接触。离散采样无法保证连续无碰撞，也未建模夹持滑移。
6. **控制器**：无积分/惯性前馈，运动过程瞬时误差可达约 0.15 rad，依赖稳态趋近；更高速运动需参考轨迹前馈或 MPC（V3）。
7. **LLM Provider**：`OpenAICompatibleProvider` 未对真实 API 做联网验证；仅验证了接口、空 Key 回退、非法输出拒绝与 `ScriptedLLMProvider`。
8. **`make setup` 回退**：受限沙箱中 editable 安装失败时自动使用标准 wheel 安装，`make` 目标通过 `PYTHONPATH` 指向源码；wheel 已打包 `assets/` 作为包数据，`.venv/bin/erl` 可独立于当前目录运行（已从 `/tmp` 验证）。若修改源码后继续使用 `erl` 控制台脚本，需要重新安装 wheel（`make setup` 或 `pip install .`），或改用 `make` / `python -m apps.cli`。
9. **未覆盖的分支**：`rrt.py` 单树 RRT 69%、渲染器异常/竞态等分支未纳入测试。
10. **V2 未实现部分**：工作台已完成 ERL-16 后端与 8 个核心页面；Scene Editor/Kinematics/Transform/Controller/Dataset/Training/Settings 页面、SQLite 数据库表、V3+ 的学习/VLA、ROS 2、Rust/C++、真实硬件未实现。
11. **Web 细节**：`websockets` 已加入核心依赖；默认实时节拍下一次抓取放置约 9 s 墙钟（V2.1 优化前约 16 s），`--no-realtime` 可快进；实时相机帧约 3 Hz；单机器人，机器人忙返回 409；仅 Chromium 实测；回放为数据时间线而非 3D 重放；Scene 页 3D 视图渲染物理真值，视觉估计需开启「视觉估计」图层才能看到幽灵标记。
12. **性能声明边界**：基准与浸泡性能为"仿真快进"下测得；Web 默认 realtime 模式受墙钟节拍与系统调度影响；macOS 非硬实时环境，不构成实时控制保证。
13. **V2.1 遗留**：① 连续多传感器跟踪（评审 P1 中唯一未落地项）需要新的感知线程，当前仍是"按需单帧检测"；② `physics.objects` 目前只覆盖两个方块，未覆盖夹爪/容器等刚体的真值姿态；③ 抓取质量评估依赖 MuJoCo 接触力，跨到真实硬件时需替换为力矩传感器接口（当前 `grasp_contacts` 仍是后端扩展点而非 `RobotInterface` 标准协议）。

## 5. 下一里程碑（V3 / V2 剩余项，未开始）

1. V2 剩余页面与数据层：Scene Editor、Kinematics、Transform、Controller、Dataset、Training、Settings、SQLite 表结构。
2. 工作台增强：3D 录制重放、规划路径 3D 叠加、多机器人/多场景、前端单元/端到端（Playwright）测试与 Firefox/Safari 兼容。
3. V3：按协议替换自研参考实现（几何/运动学/动力学/控制/感知/规划）并保持相同测试与基准门槛。
4. V2.1 遗留：连续多传感器跟踪线程、`physics.objects` 扩展到全部刚体、`grasp_contacts` 提升为标准 `RobotInterface` 能力。
5. 持续以 `make test`（127 项）、`make benchmark`、`make soak` 作为回归门槛。
