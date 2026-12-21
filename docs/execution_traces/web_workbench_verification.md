# Web 工作台（V2）验证记录（2026-12-21）

## 1. 服务启动

```bash
PYTHONPATH="$PWD" .venv/bin/python -m apps.cli serve --host 127.0.0.1 --port 8123
# 等价正式入口： make serve  →  http://127.0.0.1:8000
```

- 服务端：FastAPI + uvicorn（realtime=True, record=True, 感知模式 vision），WebSocket `/ws/events` 正常连接。
- 前端：`apps/web-console`（React 18 + TypeScript + Three.js + Vite）构建产物由 FastAPI 在 `/` 托管，`/docs` 提供 OpenAPI 文档。
- 排障记录：首次启动时 uvicorn 日志提示 `No supported WebSocket library detected`，`/ws/events` 返回 404；安装 `websockets>=12` 并加入 `pyproject.toml` / `uv.lock` / Makefile 回退依赖后 WS 正常（日志出现 `WebSocket /ws/events [accepted]`）。前端状态栏从 `WS OFFLINE` 变为 `WS ONLINE`。
- 排障记录：在 HTTP 线程直接调用 `backend.capture_camera()` 会因 OpenGL 上下文属于物理线程而挂起；改为物理线程 `step_hooks` 周期捕获 + 缓存，`camera_frame`/`reset`/`plan_preview` 命令统一由 `SimulationWorker` 线程执行（见 ADR-0006）。

## 2. 浏览器实测（IDE 内置 Chromium，视口 628×462）

| 页面 | 验证操作 | 结果 |
| ---- | -------- | ---- |
| 全局顶栏 | 加载页面 | 标题 `Embodied Robotics Lab — Workbench`；状态 `SIM RUNNING`、仿真时间实时递增、`WS ONLINE`；Pause / Reset / E-STOP 可用 |
| Overview | 页面加载 | KPI（SIM TIME、ROBOT MODE、END EFFECTOR、WORLD MODEL）与快捷操作（Run demo task / Detect / Home / Reset / E-STOP）正常渲染 |
| Scene | 点击 Detect all objects | Three.js 三维场景渲染桌面、左右容器、障碍柱与 FK 机械臂；视觉检测后世界模型出现红/蓝方块（`red_cube [0.503,0.079,0.420]`、`blue_cube [0.462,-0.100,0.420]`）并同步显示在 3D 场景与侧栏列表 |
| Perception | 打开页面 | 实时显示 `rgbd` 相机 RGB 画面（640×480 JPEG，约 350 ms 轮询刷新）；可切换 RGB-D/Overview 相机与 RGB/Depth（TURBO colormap PNG） |
| Motion Planning | 默认 (0.50, 0.08, 0.60) 点击 Preview plan | 返回成功：路径规划展示 `trajectory duration 1.016 s`、`max waypoint step 0.600 rad`、`goal q [...]`，并绘制 7 关节归一化路径图 |
| Robot Inspector | 打开页面 | J1–J7 位置/速度/力矩、限位条、末端位姿、夹爪开度条、Safety 状态与急停按钮正常刷新（任务结束后显示实际终态关节与力矩） |
| Agent | 默认中文指令点击 Parse & Run | 202 提交 → 顶栏出现 `TASK task-b9b45ff6 · running` → 16.48 s 后 `succeeded`，10 步全部成功，生成 `recordings/run_000005`（vision 模式） |
| Runs / Replay | 打开页面 | 列出 5 条录制（含本次 `run_000005 · pick_and_place · seed fixed · vision · 16.48 s sim · succeeded`） |

## 3. 自动测试

- `tests/e2e/test_server.py`：9 项全部通过（元数据、任务生命周期与录制/追踪/回放、取消、急停与重启、规划预览、RGB/Depth 相机帧、暂停/恢复、WebSocket 状态与 ping/pong、前端页面托管）。
- 全量测试：**114 passed**；`pytest --cov` 总覆盖率 **88%**（4530 条语句 / 526 条未覆盖）。

## 4. 运行期任务记录（通过工作台触发）

```text
task_id: task-b9b45ff6
instruction: 找到桌面上的红色方块，绕开障碍物，将其抓取并放置到右侧容器中。
status: succeeded  success: true  failure_reason: null
steps: 10   sim_duration: 16.48 s
recording_dir: recordings/run_000005
```


## 5. 浏览器控制台 404 / 409 排障与修复（后续反馈）

现象：浏览器控制台出现一个 404 与两次 `POST /api/tasks` 409 Conflict。

- **404**：服务端日志显示为 `/favicon.ico`（以及 Chrome DevTools 探针 `/.well-known/appspecific/com.chrome.devtools.json`）。修复：新增 `apps/web-console/public/favicon.svg` 并在 `index.html` 引用；FastAPI 在静态托管前增加 `/favicon.ico`（返回 SVG/ICO 或 204）与 `/.well-known/appspecific/com.chrome.devtools.json`（返回 204）路由。重启后日志为 `GET /favicon.ico 200 OK`、devtools 探针 `204 No Content`。
- **409 Conflict**：发生在同一时间窗口内连续提交任务（例如快速连点快捷按钮，或 Scene 页 “Detect all objects” 依次提交红/蓝两次检测时，第二次提交在前一次仍为活跃任务时发出）。后端返回 `409 robot_busy` 属于正确的互斥保护；修复在前端：
  - `App.runTask` 增加同步提交锁与本地乐观任务状态（POST 成功立即置为 `queued`，按钮立即禁用，不等 WebSocket 快照）；
  - 所有页面按钮统一使用 `busy`（活动任务 / 当前任务 queued|running / 提交中）；
  - 若仍收到 `robot_busy`（如其他客户端在占用），提示当前活动任务并自动跟踪，而不是报错；
  - Scene 页 “Detect all objects” 改为 `runTaskAndWait` 顺序执行两个检测任务，确认第一个完成后再提交第二个。
- 复测：刷新页面后快速点击 “Run demo task” → 所有任务按钮立即禁用，服务器日志只出现 1 次 `POST /api/tasks 202`；重启后日志中无新的 404/409。随后 Scene 页 “Detect all objects” 产生两次顺序 `202 Accepted`（`task-c7e1f5cb`、`task-4e82e900` 均 succeeded），无 409。
- 新增/更新测试：`test_events_endpoint_and_frontend_served` 断言 `/favicon.ico` 200、`/favicon.svg` 200、devtools 探针 204。


## 6. 三维场景逼真度改进（用户反馈“球悬浮在半空、仿真不够逼真”）

- 现象：原有 Three.js 场景用球+圆柱画机械臂骨架，并在末端位置绘制了一个青色标记球（悬浮在半空），看起来不真实。
- 修复：
  - 移除末端悬浮标记球；
  - 新增 `GET /api/robots/panda_1/visual`：从 MuJoCo 模型读取 58 个 visual geom（56 个 OBJ 文件、5 种材质颜色、局部 pos/quat），`/robot-assets/*` 托管网格；
  - 快照 `robot.links` 扩展为 11 个刚体（link0..link7、hand、left_finger、right_finger），每个带位置与 wxyz 四元数；
  - 前端用 `OBJLoader` 加载真实 Panda 网格并按刚体位姿驱动（坐标变换 `(x,y,z)->(x,z,-y)`，旋转用四元数共轭转换；OBJ 顶点一次性应用同一变换），带材质缓存与加载进度；仅在加载失败时回退简化骨架；
  - 升级渲染：ACES Filmic 色调映射、sRGB 输出、PCFSoft 阴影（2048 shadow map）、三点光照、地面与网格、PBR 材质；
  - 将标题/状态从画布覆盖层移到顶部工具栏，图例移到画布下方，避免遮挡机械臂；
  - 调整默认相机与目标，使机器人底座、整臂与桌面完整入镜。
- 复测（浏览器实测）：Scene 页加载后显示完整真实的 Franka Panda（白色/黑色/蓝色 LED 材质）站立在桌后，阴影投射在地面与桌面；无任何悬浮标记球。通过 API 触发中文指令任务 `task-d5ce049c`（实时 16.48 s，10 步成功），中途截图显示机械臂真实运动到方块上方抓取，完成后截图显示红色方块位于绿色右侧容器内、机械臂位于容器上方。
- 新增测试断言：`robot.links` 含 11 个刚体（含左右手指）；`/api/robots/panda_1/visual` 返回 58 个 geom；`/robot-assets/link1.obj` 返回 200 且 > 1000 字节。


## 7. 用户反馈“为什么不动”的处理

- 原因：`SIM RUNNING` 只表示仿真循环在实时运行（500 Hz 物理 + 100 Hz 控制）；机器人空闲时在 home 位姿做重力补偿保持，**只有提交任务后才会运动**。检查时服务端状态为 `sim running / active_task None / t=23.18 s`，上一次任务 `task-d5ce049c` 已完成，之后没有新任务，因此画面静止属于正常空闲态。
- 改进：
  - 顶栏状态徽章区分 `SIM LIVE · IDLE`、`TASK RUNNING`、`PAUSED`、`E-STOP`；
  - Scene 页工具栏直接提供「运行抓取演示」与「复位」按钮，空闲时不再需要切换到 Overview/Agent/Task Studio；
  - Scene Objects 卡片在空闲时显示说明文字：“当前机器人处于空闲保持（home 位姿），不会自动运动。点击画布上方「运行抓取演示」…”。
  - 额外修正三维显示：物体被夹持（status=held）期间世界模型位置不会实时更新，SceneView 当时改为将 held 物体绘制在夹爪捏合中心（`ee.position - 0.006 m`）。**该做法在 V2.1 中已被移除**（见第 9 节）：现在 3D 视图直接使用 MuJoCo 物理真值位姿，方块随夹爪运动是物理结果而非显示 hack。
- 复测：新建 panda 页面加载后停留在 Scene 页，`SIM LIVE · IDLE` 且时间实时递增；点击「运行抓取演示」后状态变为 `TASK RUNNING`，按钮变为“执行中…”，机械臂实时运动完成抓取放置（`task-439c4c87`、`task-39c8a1f1` 均 succeeded）。


## 8. 持续优化（逼真度 / 可视化交互 / 自动演示）

1. **三维场景材质与光照升级**：
   - 引入 `RoomEnvironment` + `PMREMGenerator` 环境贴图，Panda 白色塑料/金属材质反射更自然；绿色状态 LED 使用自发光材质。
   - 程序化木纹 + 金属桌腿/裙边的工作台（顶面 z=0.40、占用范围与物理桌面一致），容器/方块/障碍改用 `RoundedBoxGeometry` 圆角几何与 PBR 材质；地面与网格对比度调整。
2. **Scene 页视图模式**：新增「3D 场景 / MuJoCo 渲染」切换；MuJoCo 渲染模式显示 overview 相机离屏渲染图（640×480 JPEG，约 3 Hz 轮询），可与 Three.js 场景对照验证 FK 同步。
   - Permission/算法说明：Three.js 的 11 个刚体位姿来自 `/api/robots/panda_1/state` 的 `robot.links`（MuJoCo FK），与 MuJoCo 渲染保持一致。
3. **自动演示循环**：Scene 工具栏新增「自动演示: 开/关」；开启后在 Robot 空闲时自动执行「复位 → pick_and_place(red_cube → right_bin)」，成功后自动开始下一轮（失败或暂停/急停时停止；离开 Scene 页组件卸载即停止）。实测开启后自动触发 `task-c66e95f3`（running），关闭后当前任务继续完成、不再开启下一轮。
4. **感知检测框叠加**：`PerceptionResult.summary()` 增加 `bbox`、`centroid_px`、`pixels`；Perception 页在 RGB-D RGB 画面上按 640×480 比例叠加检测框与标签。实测检测事件 `2 detection(s)`：蓝色框 `blue_cube 100%`、红色框 `red_cube 100%`。
5. **工具栏响应式**：窄视口下工具栏右侧按钮组自动换行，分段切换按钮不换行，修复按钮文字被挤压的问题。
6. 验证：Ruff 零告警；单元/集成/E2E 共 114 项测试通过；浏览器实测 3D 场景（木纹桌面 + 真实 Panda 网格）、MuJoCo 渲染视图、检测框叠加、自动演示开关均正常。


## 9. V2.1 评审整改（ERL-19 ～ ERL-28）

### 9.1 服务端

- 状态快照新增 `physics`（`{"source": "mujoco_ground_truth", "objects": [{id, color, position, quaternion}]}`），与 `world`（视觉信念）并列输出。实测：
  `red_cube truth [0.55113, -0.29823, 0.42789]` / `est [0.5541, -0.2974, 0.4284]`（Δ 3.1 mm）、`blue_cube truth [0.46, -0.1, 0.41989]` / `est [0.4624, -0.1003, 0.4204]`（Δ 2.5 mm）。
- 任务链路新增 `check_goal` 前置步骤与 `metrics.already_satisfied`。通过 REST 实测：
  - 首次 `pick_and_place(red_cube→right_bin)`：`task-54b9d665` succeeded，11 步（含 `check_goal`），sim 9.594 s；
  - 立即重复同一任务：`succeeded`，**steps = ["check_goal"]**、`sim_duration = 0.0`、`metrics.already_satisfied = true` → 目标已满足，机器人**零运动**。
- 版本号统一为 `0.3.0`（`pyproject.toml` / FastAPI / `/api/system` / 前端侧栏）。

### 9.2 前端（Scene 页）

- 新增 4 个可切换图层（工具栏分段控件）：**TCP 坐标系**（夹爪坐标系 + 夹持中心点，夹持时变绿）、**物体坐标系**（每个方块的刚体坐标系，来自物理真值四元数）、**实际轨迹**（最近执行过的 TCP 折线）、**视觉估计**（橙色八面体标记 + 到物理真值的虚线连线）。
- 新增侧栏卡片「物理真值 vs 视觉估计」：逐物体列出 `truth / est / Δ`。
- 删除"握持时吸附到夹爪"的显示 hack：3D 视图的方块位姿一律来自 `physics.objects`。
- 窄视口（< 1180 px）下 `.scene-viewport` 增加 `min-height: 320px`，修复 3D 画布被工具栏挤压到 58 px 的问题。

### 9.3 浏览器实测

- Scene 页：真实 Panda 网格 + 木纹桌面 + 绿/灰容器 + 障碍柱；红色方块**物理落入绿色右侧容器**（截图确认），蓝色方块留在桌面；物体坐标系轴、TCP 轨迹线、视觉估计图层均可见。
- 点击「运行抓取演示」→ `task-a81e00ab` succeeded，仿真 9.594 s（V2.1 前约 16.5 s）。
- 视觉估计图层开启后，图例出现「Vision estimate」条目；侧栏显示 `truth [0.551, -0.298, 0.428] · est [0.554, -0.297, 0.428] · Δ 3.1 mm`。
- 回归：Ruff 零告警；127 项测试全部通过；120 次基准 120/120 成功（物理落入容器 100%，0 次恢复）；30 分钟浸泡 1801.06 s / 75 个循环全部成功。
