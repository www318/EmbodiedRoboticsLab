import { Badge, Card, KV, fmtNum } from "../components/ui";
import type { PageProps } from "./Overview";

const JOINT_LIMITS: [number, number][] = [
  [-2.8973, 2.8973],
  [-1.7628, 1.7628],
  [-2.8973, 2.8973],
  [-3.0718, -0.0698],
  [-2.8973, 2.8973],
  [-0.0175, 3.7525],
  [-2.8973, 2.8973],
];
const TORQUE_LIMITS = [87, 87, 87, 87, 12, 12, 12];

export default function RobotPage({ state, stopRobot }: PageProps) {
  const robot = state?.robot;
  const sim = state?.simulation;
  const q = robot?.q ?? [];
  const qd = robot?.qd ?? [];
  const tau = robot?.tau ?? [];

  return (
    <div className="page-grid">
      <div className="two-col">
        <Card title="Joint Inspector" subtitle="q / qd / tau @ 100 Hz control snapshot">
          <div className="joint-list">
            {(robot?.joint_names?.length ? robot.joint_names : ["joint1", "joint2", "joint3", "joint4", "joint5", "joint6", "joint7"]).map((name, i) => {
              const [lo, hi] = JOINT_LIMITS[i] ?? [-3, 3];
              const val = q[i] ?? 0;
              const pct = Math.min(1, Math.max(0, (val - lo) / (hi - lo)));
              const tauRatio = Math.min(1, Math.abs(tau[i] ?? 0) / (TORQUE_LIMITS[i] || 1));
              return (
                <div className="joint-row" key={name}>
                  <div className="joint-name">J{i + 1}<span>{name}</span></div>
                  <div className="joint-bar">
                    <div className="joint-track">
                      <div className="joint-fill" style={{ left: `${pct * 100}%` }} />
                    </div>
                    <div className="joint-scale mono"><span>{lo.toFixed(2)}</span><span>{hi.toFixed(2)}</span></div>
                  </div>
                  <div className="joint-nums mono">
                    <span className="val">{fmtNum(val, 4)}<small>rad</small></span>
                    <span className="dim">{fmtNum(qd[i], 3)} rad/s</span>
                    <span className={`tau ${tauRatio > 0.8 ? "hot" : ""}`}>{fmtNum(tau[i], 2)} N·m</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="stack">
          <Card title="End Effector" subtitle="gripper pinch centre">
            {robot?.ee ? (
              <>
                <KV label="position" value={`[${robot.ee.position.map((v) => v.toFixed(4)).join(", ")}]`} />
                <KV label="quaternion (wxyz)" value={`[${robot.ee.quaternion.map((v) => v.toFixed(4)).join(", ")}]`} />
                <KV label="frame" value={robot.ee.frame_id} mono={false} />
              </>
            ) : (
              <div className="empty">end-effector pose unavailable</div>
            )}
          </Card>
          <Card title="Gripper" subtitle="Franka hand · tendon position servo">
            <div className="gripper-row">
              <div className="gripper-gauge">
                <div className="gauge-fill" style={{ width: `${((robot?.gripper.opening ?? 0) / 0.04) * 100}%` }} />
              </div>
              <div className="mono">{fmtNum(robot?.gripper.opening, 4)} m / 0.04 m</div>
            </div>
            <div className="chip-grid three">
              <div className="chip"><span>grasping</span><b>{robot?.gripper.is_grasping ? "true" : "false"}</b></div>
              <div className="chip"><span>effort</span><b>{fmtNum(robot?.gripper.effort, 2)}</b></div>
              <div className="chip"><span>holding</span><b>{state?.world?.robot?.holding_object ?? "none"}</b></div>
            </div>
          </Card>
          <Card title="Safety" subtitle="latched on violation">
            <div className="kv-row">
              <Badge text={sim?.estopped ? "E-STOP LATCHED" : sim?.state === "paused" ? "PAUSED" : "NORMAL"} tone={sim?.estopped ? "bad" : sim?.state === "paused" ? "warn" : "good"} />
              <Badge text={`stop_count ${sim?.stop_count ?? 0}`} tone="muted" />
            </div>
            {sim?.stop_reason && <div className="error-text">stop reason: {sim.stop_reason}</div>}
            <div className="btn-row">
              <button className="btn danger" onClick={() => stopRobot()}>Emergency stop</button>
            </div>
            <div className="hint">安全监督检查关节位置软窗口、速度上限、力矩上限、指令 watchdog；急停锁存后控制周期内切换为重力+阻尼刹车并拒绝新任务。</div>
          </Card>
        </div>
      </div>
    </div>
  );
}
