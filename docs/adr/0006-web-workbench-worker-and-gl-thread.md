# ADR-0006: Web 工作台采用单 Worker 线程 + FastAPI + WebSocket + 前端轮询相机帧

- 状态：已采纳
- 日期：2026-12-21

## 背景

V2 需要浏览器端实时观察与操作机器人：任务提交、实时状态与事件流、RGB-D 相机画面、规划预览、记录回放。MuJoCo 物理状态与离屏渲染（OpenGL 上下文）都只能由创建它们的线程访问；HTTP 请求/WebSocket 位于 asyncio 线程。若在 HTTP 线程直接渲染或驱动仿真，会出现 GL 上下文跨线程挂死（实测相机端点会阻塞）。

## 决策

1. **`SimulationWorker` 单线程**：`apps/server/worker.py` 持有唯一 `SimulationSession`。命令（reset、task、plan_preview、camera_frame、parse_instruction）通过队列提交到该线程执行；同步命令使用 `threading.Event` 返回结果。
2. **中断类控制走线程安全标志**：pause / resume / cancel / emergency stop 由 HTTP 处理函数直接设置 `RobotExecutor` 的线程安全标志（`set_paused`、`request_cancel`、`supervisor.emergency_stop`），可在控制周期（10 ms 仿真步）内生效，无需等待 worker 队列。
3. **仿真节拍**：`RuntimeConfig.realtime` 控制物理步进是否按墙钟 pacer 运行（500 Hz）。默认 Web 服务 `realtime=True`，任务执行约 16 s 实时可见；`--no-realtime` 用于快速/自动化测试。
4. **GL 线程归属**：实时相机帧只在物理线程捕获。`RobotExecutor.step_hooks` 在每次物理步后调用 worker 的 `_on_step` 钩子，按 `camera_interval`（默认 0.35 s 仿真时间）编码 `rgbd` 的 RGB(JPEG) 与 Depth(PNG colormap) 并缓存；`GET /api/cameras/{id}/frame` 优先返回缓存，否则通过 worker 队列同步捕获（确保 OpenGL 始终在物理线程）。
5. **WebSocket `/ws/events`**：每个连接独立循环，以约 15 Hz 读取 `worker.snapshot()`（后端锁保护 + 运动学 FK 链接位姿）并通过 `worker.events_since()` 增量推送事件；支持 `{"type":"ping"}` → pong。事件来源是 `EventBus` 的 `*` 订阅，写入有界 deque。
6. **任务记录与查询**：`POST /api/tasks` 创建任务记录（202）并在 worker 上异步执行；`GET /api/tasks/{id}` 轮询/查询步骤与结果；运行结束后由 `RunRecorder` 写入 `recordings/run_NNNNNN`，`/api/recordings*` 与 `/api/runs/{id}/trace` 读取这些记录。
7. **前端**：React 18 + TypeScript + Vite + Three.js（`apps/web-console`）。生产构建产物 `dist/` 提交到仓库并作为包数据打入 wheel，由 FastAPI 以静态文件托管（`/`），同时提供 OpenAPI `/docs`。Vite 开发服务器代理 `/api`、`/ws` 到 `127.0.0.1:8000`。

## 后果

- 物理与渲染状态只在 worker 线程变更；HTTP/WS 只读取锁保护快照或提交命令。
- 依赖 `websockets`（uvicorn WebSocket 支持）已加入核心依赖与 `uv.lock`；缺失时 `/ws/events` 会返回 404（已修复并在测试/文档中记录）。
- 相机实时帧的默认刷新率约 3 Hz（`camera_interval=0.35 s` 仿真时间）；需要更高帧率可调小该参数，代价是更多离屏渲染开销。
- 工作台当前覆盖 8 个核心页面；方案中的 Scene Editor（交互式场景编辑）、Kinematics、Dataset、Training、Settings 等页面未实现（见 `docs/CHECKPOINT.md`）。
