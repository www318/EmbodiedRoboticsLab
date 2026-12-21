# 接口契约（ERL-01 / ERL-03 / ERL-13）

本文件是模块之间的“法律文本”。任何修改契约的变更都必须同步更新本文件与相关测试。

## 1. 单位与坐标约定

| 类型 | 约定 |
| ---- | ---- |
| 长度 | 米 (m) |
| 角度 | 弧度 (rad) |
| 时间 | 秒 (s)；`timestamp` 为仿真时间，`wall_time` 仅用于追踪日志 |
| 质量/力/力矩 | kg / N / N·m |
| 坐标系 | 右手系；世界坐标系 = 机器人基座坐标系 `robot_base`（Panda 固定于原点，z 向上） |
| 四元数 | 内部统一 `wxyz`（标量在前），必须单位化；scipy 的 `xyzw` 仅在几何库内部转换 |
| 齐次变换 | `T_{A,B}` 将 B 系坐标映射到 A 系：`p_A = T @ p_B`；`TransformTree.lookup(target, source)` 返回 `T_{target,source}` |
| 相机 | 光学系 `+x` 向右（图像列）、`+y` 向下（图像行）、`+z` 向前；深度为沿光轴的 z-depth (m) |
| 夹爪 | `opening` 为单指行程 (m)，0 闭合，0.04 全开；命令中的夹爪值为归一化开度 `opening/0.04 ∈ [0,1]` |
| 力矩命令 | `mode="torque"` 时 `values` 长度 8：`[tau1..tau7, gripper_normalized]` |

## 2. 核心数据结构（`robotics/core/types.py`）

| 类型 | 关键字段 | 说明 |
| ---- | -------- | ---- |
| `Pose` | `position(3)`, `quaternion(4,wxyz)`, `frame_id`, `timestamp` | 位姿 |
| `Transform` | `parent_frame`, `child_frame`, `position`, `quaternion`, `timestamp` | 刚体变换，`apply()` 变换点 |
| `JointState` | `position`, `velocity`, `effort`, `timestamp`, `names` | 7 关节（arm）向量 |
| `GripperState` | `opening`, `max_opening`, `effort`, `is_grasping` | 夹爪状态；`is_grasping` 由接触产生 |
| `RobotState` | `timestamp`, `joints`, `gripper`, `end_effector_pose` | 一次状态快照 |
| `CameraIntrinsics` / `CameraFrame` | `fx,fy,cx,cy,w,h`；`rgb(H,W,3 uint8)`, `depth(H,W float32)`, `camera_pose` | RGB-D 帧 |
| `ObjectState` | `object_id`, `category`, `color`, `position`, `orientation`, `confidence`, `status`, `source` | 物体信念；`source ∈ {vision, oracle, belief}` |
| `SceneState` / `WorldModel` | `objects`, `obstacles`, `robot{status, holding_object}`, `version` | 世界模型快照 |
| `Trajectory` | `times`, `positions(N,7)`, `velocities(N,7)`, `accelerations` | `sample(t)` 返回 Hermite 插值的 (位置, 速度) |
| `ControlCommand` | `mode ∈ {position, velocity, torque}`, `values` | 含 NaN 直接拒绝 |
| `TaskRequest` | `task_type`, `parameters`, `instruction` | 结构化任务请求 |
| `TaskResult` | `status ∈ {pending, running, succeeded, failed, cancelled}`, `success`, `failure_reason`, `steps`, `metrics` | 明确失败原因，禁止静默忽略 |
| `TraceEvent` | `timestamp(sim)`, `wall_time`, `kind`, `name`, `run_id`, `data` | 执行追踪/事件 |
| `SkillResult` | `skill`, `success`, `message`, `failure_reason`, `outputs`, `duration` | 技能返回 |

## 3. 模块协议（`robotics/core/interfaces.py`）

```python
class SimulationBackend(Protocol):
    initialize(); reset(seed); step(); get_robot_state(); apply_control(cmd); capture_camera(id); close()

class RobotInterface(Protocol):
    read_state() -> RobotState; write_command(cmd); stop(); capabilities()

class GripperInterface(Protocol): read_state(); set_opening(m); open(); close()
class CameraInterface(Protocol): capture() -> CameraFrame
class KinematicsModel(Protocol):
    dof; joint_low; joint_high; forward(q)->Pose; jacobian(q)->(6,7); mass_matrix(q); gravity(q)
class CollisionWorld(Protocol): colliding_pairs(q, opening)->list[(body_a, body_b)]
```

- 能力发现：`capabilities()` 返回 `frozenset[str]`，如 `{"physics","rgbd_camera","gripper","torque_control"}`。
- 接口校验：`validate_backend`、`require_capability`、`check_robot_contract`，缺失时抛 `InterfaceError`。
- 约束：算法层（`robotics/*`、`intelligence/*`）不得 import `mujoco`；仅 `simulation/mujoco_backend/*` 与 `hardware/drivers/mujoco.py` 接触 MuJoCo 对象。

## 4. 技能注册表与参数校验（ERL-12/13）

每个技能声明 `name` 与 `params: dict[str, ParamSpec]`。`SkillRegistry.validate_params` 在任何运动前完成校验：

- 未知技能 → 失败原因 `unknown_skill`（任务级表现为 `invalid_parameters`）；
- 未知参数、缺失必填参数、类型错误、枚举越界、数值越界 → `invalid_parameters`；
- 技能白名单：`approach, close_gripper, detect_object, grasp, home, lift, move_joint, move_pose, open_gripper, place, stop, transport, verify`。

任务定义（`intelligence/task_manager/task_engine.py`）：

| task_type | 必需参数 | 步骤摘要 |
| --------- | -------- | -------- |
| `pick_and_place` | `object`, `destination` | detect → open_gripper → approach → grasp → verify(grasp) → lift → verify(grasp) → transport → place → verify(placement) |
| `pick` | `object` | detect → open_gripper → approach → grasp → verify → lift → verify |
| `detect` | `object` | detect_object |
| `home` | — | home |
| `stop` | — | stop |
| `move_pose` | `x,y,z` | move_pose（结构化命令，Agent 不允许从自然语言直接生成） |
| `move_joint` | `q:[7]` | move_joint（同上） |

失败原因（机器可读）：`invalid_parameters`、`unknown_task`、`invalid_task`、`object_not_found`、`object_not_known`、`precondition_failed`、`ik_failed`、`grasp_pose_in_collision`、`planning_failed`、`grasp_failed`、`object_slipped`、`grasp_lost`、`tracking_failed`、`placement_not_verified`、`cancelled`、`safety_stop`、`timeout`、`recovery_failed`、`internal_error`、`nothing_held`。

可恢复失败（`RecoveryManager.RETRYABLE`）：`grasp_failed, object_slipped, object_not_found, grasp_pose_in_collision, planning_failed, ik_failed, tracking_failed, grasp_lost`。恢复序列固定为 `open_gripper → home → detect_object`，随后从 `approach` 步骤重新执行；每个任务最多恢复 `max_recoveries`（默认 2）次。

## 5. 自然语言与 Agent 契约（ERL-14）

- `RuleBasedTaskParser.parse(text) -> TaskRequest`，无法理解时抛 `TaskParseError`（任务结果为 `failure_reason="invalid_task"`）。
- LLM Provider 接口：`parse_instruction(instruction, context) -> {"task_type": str, "parameters": dict}`。
- LLM 输出校验（`TaskAgent._validate_request`）：
  - `task_type` 必须属于白名单 `{pick_and_place, pick, detect, home, stop}`；
  - 顶层只允许 `task_type`、`parameters`；
  - `parameters` 只允许 `{object, destination, color}`；出现电机/关节/轨迹等字段直接拒绝；
  - `object` 必须在场景物体表中，`destination` 必须在容器表中。
- 任何 LLM 不可用/格式错误/校验失败都会回退到规则解析器；没有 API Key 也能完整运行任务。

## 6. 运行时事件契约（`Executor.emit(kind, name, **data)`）

| kind | name | 关键 data |
| ---- | ---- | --------- |
| `runtime` | `started`, `reset`, `run_started`, `cancel_requested` | `seed`, `layout`, `perception_mode` |
| `task` | `started`, `step_started`, `step_finished`, `recovery`, `finished`, `rejected` | `skill`, `params`, `success`, `failure_reason`, `recoveries` |
| `skill` | 技能名（`approach` 等） | `success`, `message`, `failure_reason`, `duration` |
| `planning` | `motion_plan` | `success`, `time`, `wall_time`, `waypoints`, `message` |
| `control` | `trajectory_started`, `trajectory_finished` | `duration`, `status`, `max_joint_error`, `final_joint_error` |
| `perception` | `detect` | `mode`, `objects`（每项含 `object_id, color, position, confidence, source, bbox[x,y,w,h], centroid_px[u,v], pixels`）, `frame_timestamp` |
| `gripper` | `command` | `opening` |
| `safety` | `stop` | `reason`, `details` |

## 7. 记录格式（`recordings/run_NNNNNN/`）

| 文件 | 内容 |
| ---- | ---- |
| `manifest.json` | schema_version, request_id, task_type, perception_mode, seed, layout, scene, robot_model, runtime 频率 |
| `task.json` | request_id, task_type, parameters, instruction |
| `events.jsonl` | 每行一个 `TraceEvent.to_dict()` |
| `robot_state.h5` | `time, q, qd, tau, ee_pos, ee_quat, gripper_opening` 以及 `object_<name>`（100 Hz 采样） |
| `action/`（同一 HDF5 内） | `time`, `values(N,8)` 力矩 + 夹爪开度 |
| `metrics.json` | 运行统计（事件数、状态样本数、动作样本数、结果） |
| `result.json` | TaskResult 摘要（status/success/failure_reason/steps/metrics） |

读取：`recording.replay.load_run(dir)` 返回 `RecordedRun`，支持 `state_at(t)`、`action_at(t)`、`events_by_kind(kind)`、`summary()`。


## 8. REST / WebSocket API 契约（V2，ERL-16）

服务：`erl serve` / `make serve`，默认 `http://127.0.0.1:8000`，OpenAPI 文档 `/docs`。

| 方法与路径 | 请求 | 响应 / 说明 |
| ---------- | ---- | ----------- |
| `GET /api/health` | — | `{status, ready, error}` |
| `GET /api/system` | — | 版本、技能、任务定义、感知模式、录制配置、机器人能力 |
| `GET /api/robots` | — | `[{id:"panda_1", name, model, dof:7, type, simulated}]` |
| `GET /api/robots/{id}/state` | — | `{ready, simulation, robot{q,qd,tau,ee,gripper,links[]}, world, physics, active_task, tasks[], server_time}`；未知机器人 404。`world` 为**视觉信念**（机器人决策依据），`physics` 为 **MuJoCo 物理真值**（仅可视化/物理断言），二者严格分离 |
| `GET /api/robots/{id}/visual` | — | 机器人视觉网格清单：`{asset_base:"/robot-assets", bodies[11], geoms[{body, mesh, pos, quat(wxyz), color}]}`（来自 MuJoCo visual geoms，group=2）；`/robot-assets/{mesh}` 提供 OBJ 文件（`GET /robot-assets/link1.obj` 200） |
| `GET /api/scenes` / `GET /api/scenes/{id}` | — | 场景目录（对象、容器、障碍、相机、桌面高度、方块边长） |
| `POST /api/simulation/start` | — | 恢复运行，急停锁存时返回 409 |
| `POST /api/simulation/clear-stop` | — | 任务终止后解除急停并保持暂停，需单独调用 start。锁存时 reset 返回 409 |
| `POST /api/simulation/pause` | — | 暂停仿真（任务步进阻塞在物理线程，可 Resume/Cancel） |
| `POST /api/simulation/reset` | `{ "seed": int \| null }` | 重置场景；`seed` 非空时采样随机布局，返回状态快照 |
| `POST /api/robots/{id}/stop` | `{ "reason": str }` | 急停：锁存 safety stop、取消当前任务；返回状态快照（`simulation.state="stopped"`, `estopped=true`） |
| `POST /api/tasks` | `{ "instruction": str }` 或 `{ "task_type": str, "parameters": {...}, "record": bool\|null }` | 202 + 任务摘要（`queued`）；非法任务/参数 400 `{detail:{code,message}}`；忙、暂停或急停时返回 409 `robot_busy` / `robot_paused` / `robot_stopped` |
| `GET /api/tasks/{id}` | — | 任务记录：状态、成功标志、失败原因、步骤列表（运行中为实时步骤）、`sim_duration`、`recording_dir`、`metrics`；未知 404 |
| `POST /api/tasks/{id}/cancel` | — | `{id, cancel_requested, status}`；任务已结束时 `cancel_requested=false` |
| `POST /api/agent/parse` | `{ "instruction": str }` | 仅解析不执行：`{task_type, parameters, instruction, parse_source}`；无法理解 400 `invalid_task` |
| `POST /api/planning/preview` | `{ "x": float, "y": float, "z": float, "top_down": bool=true, "quat": [w,x,y,z]?, "opening": float=0.04, "seed": int=1 }` | 仅规划不执行：`success, message, iterations, planning_time, planning_wall_time, waypoints, tree_nodes, path[N,7], goal_q, target, trajectory_duration?, edges_valid?, max_waypoint_step?`；机器人忙 409 |
| `GET /api/cameras` | — | `[{id:"rgbd"|"overview", ...}]` |
| `GET /api/cameras/{id}/frame?kind=rgb\|depth` | — | `image/jpeg`（RGB）或 `image/png`（深度 TURBO colormap）；响应头 `X-Sim-Time, X-Image-Width, X-Image-Height, X-Focal-Length`；未知相机 404，非法 kind 400 |
| `GET /api/recordings` | — | 录制列表（`name, run_id, task_type, status, success, failure_reason, seed, perception_mode, sim_duration, steps, events, states, recording_dir`） |
| `GET /api/recordings/{name}` | — | `{run, trace}` |
| `GET /api/recordings/{name}/replay?max_samples=300` | — | 下采样状态样本 `samples[{t,q,ee_pos,gripper,red_cube,blue_cube}]`、事件、结果 |
| `GET /api/runs/{run_id}/trace` | — | 以录制目录名或任务/请求 ID 查询：manifest/task/result/metrics/events/steps；未知 404 |
| `GET /api/events?limit=100` | — | 最近运行时事件 |
| `WS /ws/events` | 客户端可发送 `{"type":"ping"}` | 服务端推送 `{"type":"state","data":{...}}`（约 15 Hz）与 `{"type":"event","data":TraceEvent}`；对 ping 回 `{"type":"pong"}` |

错误响应统一为 `{"detail": {"code": "...", "message": "..."}}`。

## 9. V2.1 新增契约（ERL-19 ～ ERL-28）

### 9.1 物理真值快照（`state.physics`）

```json
{
  "source": "mujoco_ground_truth",
  "objects": [
    {"id": "red_cube", "color": "red", "position": [0.5, 0.08, 0.42], "quaternion": [1, 0, 0, 0]}
  ]
}
```

- 单位 m，四元数 `wxyz`；与 `state.world.objects`（视觉信念）**并列但互不混用**。
- 机器人决策链只读取视觉信念；真值仅供 3D 渲染与"物理落入容器"类外部断言。

### 9.2 双指抓取质量（`robotics/manipulation/grasp_quality.py`）

```json
{
  "stable": true, "target": "red_cube", "reasons": [],
  "left_contact": true, "right_contact": true,
  "left_force": 1.0, "right_force": 0.99,
  "other_contacts": [], "opening": 0.02, "contact_duration": 0.2
}
```

- `reasons` 枚举：`target_mismatch`、`left_finger_no_contact`、`left_finger_low_force`、`right_finger_no_contact`、`right_finger_low_force`、`gripper_opening_out_of_range`、`unintended_contacts`、`contact_not_sustained`。
- `stable == (reasons 为空)`；Grasp/Lift/Transport/Verify 四个技能的 `outputs.grasp_quality` 字段统一暴露该结构。

### 9.3 笛卡尔直线运动诊断（`robotics/trajectory/cartesian.py`）

```json
{
  "motion_mode": "cartesian",
  "cartesian_success": true,
  "cartesian_path_length": 0.18,
  "cartesian_max_line_deviation": 0.000061,
  "cartesian_waypoints": 25,
  "cartesian_ik_position_error": 5e-05,
  "max_line_deviation_limit": 0.002
}
```

- `cartesian_max_line_deviation` 为执行后 FK 路径到理想直线的**垂直偏差**（m），限值默认 2 mm。
- 直线不可解时 `motion_mode="joint_fallback"` 且带 `cartesian_fallback_reason`，绝不静默降级。

### 9.4 任务前置检查（`check_goal` 技能与任务结果）

- 技能输出：`{already_satisfied, object_already_held, observed_inside_bin, observation_mode, confidence, observed_position, skip_skills}`。
- 任务结果新增 `metrics.already_satisfied`（布尔）：为 `true` 表示目标已满足，任务直接成功且**不产生任何运动**。
- 前置检查只用视觉观测（vision）或预言机位姿（oracle），不读物理真值。
