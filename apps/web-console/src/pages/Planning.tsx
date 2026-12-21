import { useState } from "react";
import { api, type PlanPreviewResult } from "../api";
import { Badge, Card, KV, fmtMs, fmtNum } from "../components/ui";
import type { PageProps } from "./Overview";

const JOINT_COLORS = ["#5b8def", "#22d3ee", "#34d399", "#f59e0b", "#f472b6", "#a78bfa", "#f87171"];

function JointPathChart({ path }: { path: number[][] }) {
  if (path.length < 2) return null;
  const W = 560;
  const H = 190;
  const pad = 12;
  const dof = path[0].length;
  const lines = [];
  for (let j = 0; j < dof; j++) {
    const vals = path.map((p) => p[j]);
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const span = Math.max(1e-6, max - min);
    const pts = vals
      .map((v, i) => {
        const x = pad + (i / (vals.length - 1)) * (W - 2 * pad);
        const y = pad + (1 - (v - min) / span) * (H - 2 * pad);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
    lines.push(<polyline key={j} points={pts} fill="none" stroke={JOINT_COLORS[j % JOINT_COLORS.length]} strokeWidth={2} />);
  }
  return (
    <div className="chart-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} className="chart-svg" preserveAspectRatio="none">
        <rect x={0} y={0} width={W} height={H} fill="#0c141d" rx={8} />
        {lines}
      </svg>
      <div className="chart-legend">
        {JOINT_COLORS.map((c, i) => (
          <span key={i}><i style={{ background: c }} />J{i + 1}</span>
        ))}
      </div>
    </div>
  );
}

export default function PlanningPage({ notify, busy }: PageProps) {
  const [x, setX] = useState("0.50");
  const [y, setY] = useState("0.08");
  const [z, setZ] = useState("0.60");
  const [topDown, setTopDown] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PlanPreviewResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const preview = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.planPreview({ x: Number(x), y: Number(y), z: Number(z), top_down: topDown, opening: 0.04 });
      setResult(res);
      notify(res.success ? `规划成功：${res.waypoints} 个路点，${fmtMs(res.planning_time)}` : `规划失败：${res.message}`, res.success ? "success" : "error");
    } catch (exc) {
      const message = exc instanceof Error ? exc.message : String(exc);
      setError(message);
      notify(message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-grid">
      <div className="two-col">
        <Card title="Motion Planning Preview" subtitle="IK (multi-start DLS) + RRT-Connect + shortcut smoothing + collision checks">
          <div className="form-grid">
            <label>x (m)<input value={x} onChange={(e) => setX(e.target.value)} /></label>
            <label>y (m)<input value={y} onChange={(e) => setY(e.target.value)} /></label>
            <label>z (m)<input value={z} onChange={(e) => setZ(e.target.value)} /></label>
            <label className="check"><input type="checkbox" checked={topDown} onChange={(e) => setTopDown(e.target.checked)} /> top-down orientation</label>
          </div>
          <div className="btn-row">
            <button className="btn primary" onClick={preview} disabled={loading || busy}>{loading ? "Planning…" : "Preview plan"}</button>
            <button className="btn ghost" onClick={() => { setX("0.50"); setY("0.08"); setZ("0.60"); setResult(null); setError(null); }}>Reset</button>
            <button className="btn ghost" onClick={() => { setX("0.60"); setY("-0.30"); setZ("0.56"); setResult(null); }}>Place pose above bin</button>
          </div>
          {busy && <div className="hint warn">当前有任务运行中，规划预览仅在机器人空闲时可用。</div>}
          {error && <div className="error-text">{error}</div>}
          <div className="hint">
            预览只计算路径，不驱动电机。触发成功的任务后，规划事件会实时出现在全局事件流中；执行阶段由 100 Hz 关节控制环跟踪。
          </div>
        </Card>

        <div className="stack">
          <Card title="Plan Result" subtitle="latest preview">
            {!result ? (
              <div className="empty">尚未预览。设置目标位姿后点击 Preview plan。</div>
            ) : (
              <>
                <div className="kv-row">
                  <Badge text={result.success ? "plan found" : "no plan"} tone={result.success ? "good" : "bad"} />
                  <Badge text={`${result.waypoints} waypoints`} tone="muted" />
                  {result.edges_valid !== undefined && <Badge text={result.edges_valid ? "edges valid" : "edge collision"} tone={result.edges_valid ? "good" : "bad"} />}
                </div>
                <KV label="message" value={result.message} mono={false} />
                <KV label="planning time" value={`${fmtMs(result.planning_time)} (wall ${fmtMs(result.planning_wall_time)})`} />
                <KV label="iterations" value={String(result.iterations)} />
                <KV label="tree nodes" value={String(result.tree_nodes)} />
                {result.trajectory_duration !== undefined && <KV label="trajectory duration" value={`${fmtNum(result.trajectory_duration, 3)} s`} />}
                {result.max_waypoint_step !== undefined && <KV label="max waypoint step" value={`${fmtNum(result.max_waypoint_step, 3)} rad`} />}
                {result.goal_q && <KV label="goal q" value={`[${result.goal_q.map((v) => v.toFixed(3)).join(", ")}]`} />}
              </>
            )}
          </Card>
        </div>
      </div>

      {result?.success && result.path.length > 1 && (
        <Card title="Joint-Space Path" subtitle="normalised joint values across path waypoints (rad)">
          <JointPathChart path={result.path} />
        </Card>
      )}
      {result?.path && result.path.length > 0 && (
        <Card title="Waypoints" subtitle="rad per joint">
          <div className="table-wrap">
            <table className="table compact">
              <thead>
                <tr><th>#</th><th>j1</th><th>j2</th><th>j3</th><th>j4</th><th>j5</th><th>j6</th><th>j7</th></tr>
              </thead>
              <tbody>
                {result.path.map((p, i) => (
                  <tr key={i}>
                    <td className="mono">{i}</td>
                    {p.map((v, j) => <td key={j} className="mono">{v.toFixed(3)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
