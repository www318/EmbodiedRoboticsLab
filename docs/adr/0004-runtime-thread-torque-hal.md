# ADR-0004: 单线程物理运行时、100 Hz 控制环与硬件抽象层

- 状态：已采纳
- 日期：2026-12-21

## 背景

MuJoCo 不是线程安全的；LLM/Agent 不能直接下发电机指令；所有动作必须经过关节限位、碰撞与安全检查。

## 决策

1. **单线程物理所有权**：`MuJoCoBackend` 以 `RLock` 保护唯一一份 `MjModel/MjData` 与渲染器；`RobotExecutor` 在单一执行上下文中推进物理步进与控制节拍（500 Hz 物理、每 5 个物理步触发一次 100 Hz 控制）。
2. **力矩级 HAL**：`hardware/drivers/mujoco.py` 的 `MuJoCoRobot` 只接受 `mode="torque"`（7 关节力矩 + 夹爪归一化开度）；位置/速度模式必须先由 `JointController` 闭环为力矩。`hardware/mock/robot.py` 提供无物理后端的契约测试实现。
3. **控制律**：`JointController` 输出 `tau = Kp e + Kd e_dot + g(q) + tau_ff`（夹紧到执行器力矩限位）；`ControlLoop` 负责轨迹跟踪与保持，结束后继续调节到轨迹末点而非冻结误差。
4. **安全监督**：`SafetySupervisor` 检查奇异/非有限状态、关节位置软窗口、速度上限、力矩上限、指令超时（watchdog）；任一违规即**锁存**急停，之后控制节拍只下发重力+阻尼刹车指令，不再接受新动作；`TaskEngine` 在急停锁存时立即拒绝新任务。解除必须显式调用 `clear_stop()`。
5. **取消**：`threading.Event` 取消信号贯穿规划采样循环、轨迹跟踪（每 10 个物理步检查）与任务步骤之间；取消后控制环切回保持模式。
6. **高层决策边界**：Agent/LLM 只能通过任务白名单（`pick_and_place/pick/detect/home/stop`）与技能注册表（参数 schema 校验）驱动系统；LLM 输出中出现电机/关节命令字段会被直接拒绝并回退到规则解析器。

## 后果

- 不存在多个线程同时修改仿真状态的风险；异步控制/Web 推送可在后续版本中通过状态快照与命令队列接入（ERL-04 的设计目标）。
- 没有实时操作系统保证：macOS 上本系统以“快进仿真时间 + 固定物理步长”运行，不宣称硬实时；真实硬件实时性属于 V5/V6 范围。
