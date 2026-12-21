# 系统架构（V0/V1 已实现范围）

```
L7 应用交互:   apps/cli (erl CLI/shell) · apps/server (FastAPI+WS) · apps/web-console (React+TS+Three.js)
L6 智能决策:   intelligence/agent -> task_manager -> skills -> recovery
L5 感知/WM:    robotics/perception (vision pipeline / oracle)  +  intelligence/world_model
L4 算法层:     robotics/geometry | kinematics | control | planning | trajectory | manipulation
L3 运行时:     runtime/executor + control_loop + supervisor + event_bus + scheduler
L2 HAL:        hardware/interfaces + hardware/drivers/mujoco.py + hardware/mock
L1 仿真:       simulation/mujoco_backend (MuJoCo 3.4) + simulation/environments/tabletop
横向:          robotics/core (types/errors/clock/interfaces) · recording · configs · tests · docs
```

## 1. 单一抓取-放置任务的数据流

1. **指令解析**：`SimulationSession.run_instruction("找到桌面上的红色方块…")`
   → `RuleBasedTaskParser`（可选 LLM Provider，校验失败自动回退）
   → `TaskRequest(task_type="pick_and_place", parameters={"object":"red_cube","destination":"right_bin"})`。
2. **任务引擎**：`TaskEngine.execute()` 展开 `default_task_definitions()`，对每一步做 `{param}` 替换与 `SkillRegistry.validate_params` 预校验；任何非法任务在任何物理步进前被拒绝。
3. **技能执行**：
   - `detect_object`：`MuJoCoBackend.capture_camera("rgbd")` → `PerceptionPipeline`（HSV 分割 → 连通域 → 深度反投影 → 相机系→世界系 → 顶面点云定位 + 偏航）→ `WorldModel.update_from_detections()`。
   - `open_gripper`：设置夹爪开度 0.04 m。
   - `approach`：`plan_top_down_grasp()` 生成预抓取/抓取/抬升位姿；在 0° 与 90° 两种抓取偏航中选取第一个 IK 可达且碰撞检测通过的方案（靠近容器壁时 90° 抓取可避免手掌碰撞）。
   - `plan_and_move`：`MotionPlanner.plan_with_ik()` = 带重启的阻尼最小二乘 IK → RRT-Connect（`CollisionChecker` 采样检测 + ACM 放行预期接触）→ 随机捷径平滑 → 梯形时间参数化 → `ControlLoop` 100 Hz 跟踪。
   - `grasp`：从预抓取垂直下降到抓取位姿（IK + 五次多项式 + 沿边碰撞校验，ACM 允许手指↔目标物）→ 夹爪闭合到 0 → 等待接触（物理接触力）→ 检查 `is_grasping` 与开度 ∈ [0.006, 0.037] m → `WorldModel.mark_held()`。
   - `lift`：末端上移 0.10 m（ACM 允许手指↔被夹物）→ 再次确认接触/开度，失去则 `object_slipped` 触发恢复。
   - `transport`：`plan_place()` 计算容器上方预放置位姿 → 规划并执行。
   - `place`：下降到释放位姿（物体底部距容器底约 12 mm）→ 张开夹爪 → 等待落入 0.6 s → 抬升撤离 → `WorldModel.mark_placed()` 并同步碰撞世界。
   - `verify`：抓取验证 = 接触传感；放置验证 = 视觉重检测 + 容器内部区域几何判定。
4. **失败恢复**：可重试失败 → `RecoveryManager` 决定 → `open_gripper → home → detect_object` → 从 `approach` 重跑；超过预算则返回明确失败原因。
5. **记录**：`RunRecorder` 订阅全部事件，写出 `recordings/run_NNNNNN/`。
6. **物理真值验收**：测试/基准独立读取 `backend.body_position("red_cube")` 并用 `in_bin()` 判定物理成功，与任务自报结果正交对比。

## 2. 线程与时序模型

```
RobotExecutor.step_physics():
  step_index % 5 == 0  → _control_tick():
        state = backend.get_robot_state()
        if supervisor.estopped: backend.apply_control(brake)
        status = supervisor.validate(control_loop.compute(state, now), state)
        if status.ok: backend.apply_control(cmd) else backend.apply_control(brake)
        recorder.record_state()/record_action()
  backend.step()  (MjData 内部 500 Hz, dt=0.002)
  clock.advance(0.002)
```

- `MuJoCoBackend` 的 `MjModel/MjData` 和离屏渲染器由 `RLock` 保护，物理步进由执行器单一上下文驱动；相机在技能调用时按需采集（`detect` / `verify`），不启动独立 30 Hz 后台采集线程。
- `MultiRateScheduler` 已实现（100 Hz/25 Hz 计数与耗时统计经测试），预留给后续感知/Web 推送多频率任务。
- `EventBus` 提供通配符/kind/`kind.name` 订阅与历史查询，线程安全。

## 3. 关键工程约束如何被代码强制

| 约束 | 强制方式 |
| ---- | -------- |
| 不允许瞬移物体伪造抓取 | `PlaceSkill` 只控制夹爪与机械臂；物体仅受重力/接触/摩擦运动；验收测试读取 `body_position` 判 `in_bin()` |
| 正式视觉不得用真值 | `PerceptionPipeline` 无后端引用；E2E 用 `FailingOracle` 哨兵证明未调用 Oracle |
| Oracle 明确隔离 | 独立模块 `robotics/perception/oracle.py`，仅 `perception_mode="oracle"` 启用并带 `source="oracle"` 标记 |
| 物理单线程 | 全部仿真步进经由 `MuJoCoBackend._lock` + `RobotExecutor` |
| 动作经过限位/碰撞/安全检查 | `JointController` 目标限位钳制 + 力矩限位；规划强制碰撞检查与 ACM；`SafetySupervisor` 在派发前校验指令并锁存急停 |
| LLM 只能调验证过的高层技能 | 任务白名单 + 参数 schema + LLM 输出字段白名单 + 规则回退 |
| 缺 LLM Key 可运行 | 默认无 Provider；`OpenAICompatibleProvider(api_key="")` 自动回退规则解析器（已测试） |
| 失败明确原因 | 所有 `SkillResult`/`TaskResult`/异常携带 `failure_reason`/`code`；禁止裸 `except` 静默吞错（录制回调除外，且仅影响记录） |
| 参考/自研可切换 | `KinematicsModel` / `CollisionWorld` / `SimulationBackend` / HAL 协议注入 |

## 4. 目录职责速览

| 目录 | 职责 |
| ---- | ---- |
| `robotics/core` | 数据契约、错误层级、时钟、接口协议 |
| `robotics/geometry` | 旋转/四元数/SE(3)/TransformTree 参考实现（NumPy） |
| `robotics/kinematics` | FK 包装、数值参考雅可比、DLS IK 与奇异诊断 |
| `robotics/control` | PD/PID、关节 PD+重力补偿、Cartesian→IK 包装 |
| `robotics/planning` | ACM/碰撞检查器、RRT、RRT-Connect、MotionPlanner |
| `robotics/trajectory` | 线性/三次/五次插值、限幅检查、梯形时间参数化 |
| `robotics/perception` | 相机投影反投影、HSV 分割、检测、3D 定位、流水线、Oracle |
| `robotics/manipulation` | 顶抓/放置位姿规划、容器判定 |
| `simulation` | MuJoCo 后端、运动学/动力学查询、碰撞世界、桌面场景与布局采样 |
| `hardware` | HAL 适配器（MuJoCo/Mock） |
| `runtime` | 执行器、控制环、安全监督、事件总线、调度器 |
| `intelligence` | Agent/解析器/Provider、世界模型、技能库、任务引擎、恢复策略 |
| `recording` | RunRecorder、Replay、指标聚合 |
| `apps` | CLI（含交互终端 `erl shell`）与会话工厂；`apps/server` 为 V2 预留 |
| `benchmarks` | 试验基准与长时运行（soak） |
| `tests` | unit / simulation / integration / e2e |


## 5. V2 Web 专业工作台实现

```
浏览器 (React/TS/Three.js, apps/web-console)
   │  REST (/api/*)  轮询状态/提交任务/相机帧/规划预览/记录
   │  WebSocket (/ws/events)  约 15 Hz 状态快照 + 实时事件
   ▼
FastAPI (apps/server/app.py)
   │  线程安全标志: pause/resume/cancel/emergency stop
   ▼
SimulationWorker 线程 (apps/server/worker.py) ── 拥有唯一 SimulationSession / MuJoCo / GL 渲染器
   │  命令队列: reset / task / plan_preview / camera_frame / parse_instruction
   │  物理线程 step_hooks → 每 0.35 s 仿真时间捕获 rgbd RGB(JPEG) + Depth(PNG) 缓存
   ▼
RobotExecutor / TaskEngine / Skills / Perception / WorldModel / RunRecorder
```

- 任务在 worker 线程同步执行（默认 realtime 节拍：500 Hz 物理、100 Hz 控制、约 16 s 完成一次抓取放置），期间 WebSocket 持续推送实时状态与 `task.*`/`skill.*`/`planning`/`control`/`perception` 事件。
- HTTP 任务提交返回 202，任务完成后由 `RunRecorder` 落盘；`/api/recordings` 与 `/api/runs/{id}/trace` 读取录制用于回放。
- 前端 8 个页面：Overview（KPI/快捷操作/事件流）、Scene（Three.js 三维视图 + 世界模型）、Robot Inspector（关节/末端/夹爪/安全）、Perception（RGB/Depth 实时帧 + 检测结果）、Motion Planning（IK+RRT-Connect 预览 + 关节路径图）、Task Studio（结构化任务与实时步骤）、Agent（自然语言解析/执行）、Runs / Replay（录制列表 + 回放时间线 + 末端轨迹图 + 步骤/事件）。
- 方案中但未实现的页面：Scene Editor（交互编辑场景）、Kinematics、Transform、Controller、Dataset、Training、Settings —— 见 `docs/CHECKPOINT.md` 已知问题。
