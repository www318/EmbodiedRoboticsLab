# 工程原则与红线（V0/V1）

这些原则直接对应实施方案“强制工程约束”，并由代码或测试强制执行。

1. **物理真实优先**：抓取必须由夹爪闭合产生接触力与摩擦完成；禁止直接改物体位姿。验收以仿真真值 `body_position` + `in_bin` 为准。
2. **视觉与 Oracle 隔离**：正式模式（默认 `vision`）仅使用 RGB-D；Oracle 仅用于调试，独立模块、独立标记（`source="oracle"`），并由 `FailingOracle` E2E 测试守护。
3. **不伪造成功**：任务成功必须同时满足技能链成功与视觉放置验证；基准额外统计 `physics_in_bin_rate` 与 `verification_mismatches`。
4. **物理单线程**：`MjModel/MjData` 只由 `MuJoCoBackend` 持有并以 `RLock` 保护；步进由 `RobotExecutor` 单上下文驱动。
5. **动作必检**：所有运动经过关节限位钳制、碰撞世界校验、ACM 预期接触放行、安全监督校验；急停锁存后一个控制周期内阻断新动作。
6. **LLM 仅作高层解析**：LLM 输出只能是白名单任务与允许字段，绝不生成力矩/关节/轨迹指令；解析失败回退规则解析器。
7. **明确的失败**：`TaskResult.failure_reason`、`SkillResult.failure_reason`、异常 `code` 必须可读且可用于恢复决策；禁止静默忽略（录制回调失败除外，且不影响控制）。
8. **无 API Key 可运行**：默认使用规则解析器；`make demo`、`erl run` 不依赖任何云服务。
9. **可替换边界**：算法层不依赖 MuJoCo 对象；V3 自研实现通过同一协议与同一测试替换。
10. **诚实报告**：未完成/未测试的能力必须在 README 与 `docs/CHECKPOINT.md` 明确标出；性能数字必须来自实际运行（`experiments/benchmark_results.json`、`docs/execution_traces/`）。
11. **确定性与可复现**：固定随机种子可重复同一布局与执行结果；记录 `uv.lock`、第三方资产 commit 与许可证。
12. **安全边界**：急停/取消/超时均返回可机器判定状态；安全测试覆盖限位、指令超限、watchdog、急停锁存与取消。
