import { useEffect, useMemo, useState } from "react";
import { api, type RecordingInfo, type TraceEvent } from "../api";
import { Badge, Card, KV, describeEvent, eventTone, fmtNum, shortTime } from "../components/ui";
import type { PageProps } from "./Overview";

interface ReplaySample {
  t: number;
  q?: number[];
  ee_pos?: number[];
  gripper?: number;
  red_cube?: number[];
  blue_cube?: number[];
}

interface ReplayPayload {
  run: Record<string, unknown>;
  total_samples: number;
  samples: ReplaySample[];
  events: TraceEvent[];
  result: Record<string, unknown> | null;
}

const EE_COLORS = { x: "#5b8def", y: "#34d399", z: "#f59e0b" };

function EeChart({ samples, current }: { samples: ReplaySample[]; current: number }) {
  const valid = samples.filter((s) => s.ee_pos && s.ee_pos.length === 3);
  if (valid.length < 2) return <div className="empty">该记录不包含末端轨迹样本。</div>;
  const W = 640;
  const H = 200;
  const pad = 14;
  const t0 = valid[0].t;
  const t1 = valid[valid.length - 1].t || 1;
  const vals = valid.flatMap((s) => s.ee_pos as number[]);
  const min = Math.min(...vals) - 0.02;
  const max = Math.max(...vals) + 0.02;
  const span = Math.max(1e-6, max - min);
  const px = (t: number) => pad + ((t - t0) / Math.max(1e-6, t1 - t0)) * (W - 2 * pad);
  const py = (v: number) => pad + (1 - (v - min) / span) * (H - 2 * pad);
  const axes = [0, 1, 2].map((axis) => {
    const key = ["x", "y", "z"][axis];
    const pts = valid.map((s) => `${px(s.t).toFixed(1)},${py((s.ee_pos as number[])[axis]).toFixed(1)}`).join(" ");
    return <polyline key={key} points={pts} fill="none" stroke={(EE_COLORS as Record<string, string>)[key]} strokeWidth={2} />;
  });
  const cur = samples[current];
  const curT = cur ? px(cur.t) : 0;
  const curPos = cur?.ee_pos;
  return (
    <div className="chart-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} className="chart-svg" preserveAspectRatio="none">
        <rect x={0} y={0} width={W} height={H} fill="#0c141d" rx={8} />
        {axes}
        <line x1={curT} x2={curT} y1={pad} y2={H - pad} stroke="#e5edf7" strokeDasharray="4 4" strokeWidth={1} />
        {curPos && [0, 1, 2].map((axis) => (
          <circle key={axis} cx={curT} cy={py(curPos[axis])} r={4} fill={(EE_COLORS as Record<string, string>)[["x", "y", "z"][axis]]} />
        ))}
      </svg>
      <div className="chart-legend">
        <span><i style={{ background: EE_COLORS.x }} />EE x</span>
        <span><i style={{ background: EE_COLORS.y }} />EE y</span>
        <span><i style={{ background: EE_COLORS.z }} />EE z</span>
        <span className="mono dim">range [{min.toFixed(2)}, {max.toFixed(2)}] m</span>
      </div>
    </div>
  );
}

export default function RunsPage({ state, notify, refresh }: PageProps) {
  const [recordings, setRecordings] = useState<RecordingInfo[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [replay, setReplay] = useState<ReplayPayload | null>(null);
  const [events, setEvents] = useState<TraceEvent[]>([]);
  const [steps, setSteps] = useState<{ skill: string; success: boolean; message: string; sim_duration: number }[]>([]);
  const [loading, setLoading] = useState(false);
  const [sampleIdx, setSampleIdx] = useState(0);

  const loadList = async () => {
    try {
      const list = await api.getRecordings();
      setRecordings(list);
      if (list.length && (!selected || !list.some((r) => r.name === selected))) {
        setSelected(list[0].name);
      }
      if (!list.length) notify("暂无记录：确保服务端开启录制并运行过任务", "info");
    } catch (exc) {
      notify(exc instanceof Error ? exc.message : String(exc), "error");
    }
  };

  useEffect(() => {
    loadList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state?.tasks?.[0]?.id, state?.tasks?.[0]?.status]);

  useEffect(() => {
    if (!selected) return;
    let cancelled = false;
    setLoading(true);
    Promise.all([api.recordingDetail(selected), api.recordingReplay(selected, 300)])
      .then(([detail, rep]) => {
        if (cancelled) return;
        setEvents(detail.trace.events || []);
        setSteps(detail.trace.steps || []);
        setReplay(rep);
        setSampleIdx(Math.max(0, rep.samples.length - 1));
      })
      .catch((exc) => {
        if (!cancelled) notify(exc instanceof Error ? exc.message : String(exc), "error");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selected, notify]);

  const currentInfo = recordings.find((r) => r.name === selected) || null;
  const samples = replay?.samples ?? [];
  const cur = samples[sampleIdx];
  const timelineEvents = useMemo(() => events.filter((e) => ["task", "safety"].includes(e.kind)).slice(0, 80), [events]);

  return (
    <div className="runs-layout">
      <aside className="runs-side">
        <Card title="Recordings" subtitle={`${recordings.length} runs · recordings/`} actions={<button className="btn tiny-btn" onClick={loadList}>Refresh</button>}>
          {recordings.length === 0 ? (
            <div className="empty">还没有录制。运行任务（Task Studio / Agent）后即可在这里回放。</div>
          ) : (
            <div className="rec-list">
              {recordings.map((r) => (
                <button key={r.name} className={`rec-item ${selected === r.name ? "active" : ""}`} onClick={() => setSelected(r.name)}>
                  <div className="rec-head">
                    <b className="mono">{r.name}</b>
                    <Badge text={r.status || "unknown"} />
                  </div>
                  <div className="rec-sub">{r.task_type} · seed {r.seed ?? "fixed"} · {r.perception_mode}</div>
                  <div className="rec-sub mono">{r.sim_duration > 0 ? `${r.sim_duration.toFixed(2)} s sim` : ""} · {shortTime(r.created_wall_time)}</div>
                </button>
              ))}
            </div>
          )}
        </Card>
      </aside>

      <div className="runs-main">
        {!currentInfo ? (
          <Card title="Run Trace & Replay">
            <div className="empty">从左侧选择一个录制。</div>
          </Card>
        ) : (
          <>
            <Card
              title={`${currentInfo.name} · ${currentInfo.task_type}`}
              subtitle={currentInfo.instruction || "structured task"}
              actions={<Badge text={currentInfo.status || "unknown"} />}
            >
              <div className="kpi-grid four">
                <div className="kpi"><span className="kpi-label">SUCCESS</span><span className="kpi-value">{currentInfo.success ? "true" : "false"}</span><span className="kpi-foot">{currentInfo.failure_reason || "no failure"}</span></div>
                <div className="kpi"><span className="kpi-label">SIM DURATION</span><span className="kpi-value mono">{fmtNum(currentInfo.sim_duration, 2)}<small>s</small></span><span className="kpi-foot">{currentInfo.steps} steps · {currentInfo.events ?? 0} events</span></div>
                <div className="kpi"><span className="kpi-label">SAMPLES</span><span className="kpi-value mono">{replay?.total_samples ?? "—"}</span><span className="kpi-foot">100 Hz robot state</span></div>
                <div className="kpi"><span className="kpi-label">LAYOUT / MODE</span><span className="kpi-value mono small">{currentInfo.seed === null || currentInfo.seed === undefined ? "fixed" : `seed ${currentInfo.seed}`}</span><span className="kpi-foot">{currentInfo.perception_mode} · {currentInfo.recording_dir}</span></div>
              </div>
            </Card>

            <Card title="Replay Timeline" subtitle={loading ? "loading…" : `${samples.length} of ${replay?.total_samples ?? 0} samples (downsampled)`}>
              {samples.length === 0 ? (
                <div className="empty">正在加载回放数据…</div>
              ) : (
                <>
                  <input
                    className="slider"
                    type="range"
                    min={0}
                    max={Math.max(0, samples.length - 1)}
                    value={sampleIdx}
                    onChange={(e) => setSampleIdx(Number(e.target.value))}
                  />
                  <div className="replay-strip">
                    <div className="replay-readout">
                      <KV label="t" value={`${fmtNum(cur?.t, 2)} s`} />
                      <KV label="EE position" value={cur?.ee_pos ? `[${cur.ee_pos.map((v) => v.toFixed(3)).join(", ")}]` : "—"} />
                      <KV label="gripper" value={cur?.gripper !== undefined ? `${fmtNum(cur.gripper, 4)} m` : "—"} />
                      <KV label="red cube" value={cur?.red_cube ? `[${cur.red_cube.map((v) => v.toFixed(3)).join(", ")}]` : "—"} />
                      <KV label="blue cube" value={cur?.blue_cube ? `[${cur.blue_cube.map((v) => v.toFixed(3)).join(", ")}]` : "—"} />
                      <KV label="q" value={cur?.q ? `[${cur.q.map((v) => v.toFixed(2)).join(", ")}]` : "—"} />
                    </div>
                    <EeChart samples={samples} current={sampleIdx} />
                  </div>
                </>
              )}
            </Card>

            <div className="two-col">
              <Card title="Execution Steps" subtitle="from result.json">
                {steps.length === 0 ? (
                  <div className="empty">无步骤记录。</div>
                ) : (
                  <div className="step-list">
                    {steps.map((step, i) => (
                      <div className={`step-row ${step.success ? "ok" : "fail"}`} key={i}>
                        <span className="step-idx">{String(i + 1).padStart(2, "0")}</span>
                        <span className="step-skill">{step.skill}</span>
                        <span className="step-ok">{step.success ? "OK" : "FAIL"}</span>
                        <span className="step-time mono">{fmtNum(step.sim_duration, 2)}s</span>
                        <span className="step-msg">{step.message}</span>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
              <Card title="Task / Safety Events" subtitle="trace events.jsonl">
                {timelineEvents.length === 0 ? (
                  <div className="empty">无事件。</div>
                ) : (
                  <div className="event-list tall">
                    {timelineEvents.map((ev, i) => (
                      <div className="event-row" key={i}>
                        <span className="event-t">{fmtNum(ev.timestamp, 2)}s</span>
                        <span className={`badge ${eventTone(ev)}`}>{ev.kind}.{ev.name}</span>
                        <span className="event-desc">{describeEvent(ev)}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="hint">原始记录位于 <span className="mono">{currentInfo.recording_dir}</span>（manifest.json / task.json / events.jsonl / robot_state.h5 / result.json）。</div>
              </Card>
            </div>
          </>
        )}
        {!currentInfo && <button className="btn" onClick={() => refresh()}>Refresh state</button>}
      </div>
    </div>
  );
}
