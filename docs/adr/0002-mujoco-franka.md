# ADR-0002: 第一版采用 MuJoCo + Franka Panda（力矩控制变体）

- 状态：已采纳
- 日期：2026-12-21

## 背景

第一版需要在本机（macOS ARM64，无需 GPU、无需真实机械臂）完成真实的物理抓取闭环，包括重力、碰撞、摩擦、夹爪接触与 RGB-D 渲染。

## 决策

1. 物理引擎采用 MuJoCo 3.4，Python 优先。
2. 机器人模型来自 MuJoCo Menagerie 的 `franka_emika_panda`（Apache-2.0，commit `c78175e250ba36b0c131b8886bdce64eb77bb22a`），资产完整保存在 `assets/robots/franka_emika_panda/`，并在 `assets/THIRD_PARTY_LICENSES.md` 记录来源与许可证。
3. 原始 `panda.xml` 的执行器为位置伺服。为支持 ERL-06/07 要求的 FK/IK、雅可比、动力学与关节 PD + 重力补偿闭环，生成派生文件 `panda_torque.xml`：
   - `joint1..joint7` 改为 `<motor>` 力矩执行器（±87 N·m，关节 5–7 为 ±12 N·m，与官方 forcerange 一致）；
   - 保留夹爪原始 tendon 位置伺服（ctrl 0..255，0 闭合 / 255 全开）；
   - 模型质量、惯量、关节限位、摩擦与几何均未改动。
4. 场景位于 `assets/scenes/tabletop.xml`：桌面、红/蓝方块（freejoint）、障碍柱、左右容器、RGB-D 相机（`rgbd`）与总览相机（`overview`）。世界坐标系即机器人基座坐标系 `robot_base`。
5. 算法层不直接持有 `mujoco.MjModel/MjData`：通过 `KinematicsModel`、`CollisionWorld`、`SimulationBackend` 协议访问，具体实现位于 `simulation/mujoco_backend/`。

## 后果

- 夹爪抓取通过真实接触与摩擦实现；测试与基准从仿真真值独立验证物体位置，杜绝“瞬移物体伪造成功”。
- 仿真后端、运动学、规划等均可被其他后端替换（V5+ 真实硬件 / Rust 实现只需实现协议）。
- 相机为 640×480，`fovy=50°`，深度为沿光轴的 z-depth（米）；macOS 上深度渲染有 `ARB_clip_control` 警告，但实测深度误差约 1 mm，满足 V1 需求。

## 替代方案

- Isaac Lab / Gazebo：首版安装与资产成本高，Mac 本地体验差，未采用。
- 保留位置伺服执行器：无法满足关节力矩/重力补偿/动力学接口的验收要求，未采用。
