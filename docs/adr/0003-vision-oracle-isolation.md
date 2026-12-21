# ADR-0003: 正式视觉模式与 Oracle 调试模式的强制隔离

- 状态：已采纳
- 日期：2026-12-21

## 背景

硬性约束要求：正式视觉模式不得用仿真物体真实位姿代替感知；Oracle 模式必须与正式模式明确隔离。否则视觉算法错误会被“作弊”掩盖。

## 决策

1. 正式感知链路 `robotics/perception/pipeline.py` 只接受 `CameraFrame`（RGB-D、内参、相机位姿），构造函数不持有仿真后端引用，从设计上无法访问仿真真值。
2. 目标定位采用 HSV 颜色分割 + 连通域检测 + 深度反投影 + 顶面点云质心估计中心与偏航，输出 `ObjectState(source="vision")`；相机到基座的坐标变换显式经由 `camera_pose` 完成。
3. Oracle 感知被放在独立模块 `robotics/perception/oracle.py`，输出 `source="oracle"`，只有显式设置 `SessionConfig(perception_mode="oracle")` 时才会被 `DetectObjectSkill` / `VerifySkill` 调用。
4. 默认 `perception_mode="vision"`；CLI 中 `--oracle` 帮助文本标注 `DEBUG ONLY`。
5. 测试保障：
   - E2E 视觉任务中把 `context.oracle` 替换为 `FailingOracle`（调用即抛错），完整任务仍必须成功；
   - 视觉定位误差必须 < 8 mm（实测约 3 mm），且以仿真真值为独立对照；
   - 放置验证使用视觉重检测，且 `VerifySkill` 输出 `observation_mode="vision"`。

## 后果

- 视觉失败会真实暴露为任务失败或恢复尝试，而不会被真值掩盖。
- Oracle 模式仍可用于隔离规划/控制问题与感知问题。
