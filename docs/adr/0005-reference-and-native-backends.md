# ADR-0005: 参考实现与自研实现的可切换边界

- 状态：已采纳
- 日期：2026-12-21

## 背景

V3 阶段要逐个替换已运行模块（几何、运动学、动力学、规划、控制、感知）为自研实现，同时不破坏系统。

## 决策

1. 算法层通过协议消费能力：
   - `KinematicsModel`：`forward / jacobian / mass_matrix / gravity`（当前实现 `MuJoCoKinematics`）；
   - `CollisionWorld`：`colliding_pairs(q, opening)`（当前实现 `MuJoCoCollisionWorld`）；
   - `SimulationBackend` / `RobotInterface` / `GripperInterface` / `CameraInterface`。
2. NumPy 参考实现位于 `robotics/geometry`，IK 为阻尼最小二乘（`robotics/kinematics/inverse.py`，带自适应阻尼与奇异值诊断），规划为纯 Python RRT/RRT-Connect，轨迹与控制均为自研参考实现，不依赖外部机器人学 SDK。
3. `Checked` 层（Kinematics/Collision）负责 MuJoCo 加速，测试用数值雅可比、质量矩阵对称正定、逆动力学一致性等对参考实现做交叉校验。
4. 后续 V3 自研后端只要满足同一协议并通过同一组测试，即可通过构造注入替换，无需修改技能与任务层。

## 后果

- 当前“参考实现”与“自研实现”的分界是：MuJoCo 提供仿真/运动学查询/碰撞查询，其余算法均为项目内 Python 实现；V3 可将 `MuJoCoKinematics`/`MuJoCoCollisionWorld` 替换为自研动力学/几何后端并按相同测试验收。
