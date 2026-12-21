import type { TaskDetail } from "../api";
import type { AppState, SceneInfo, SystemInfo, TaskSummary, TraceEvent } from "../types";
import { Badge, Card, describeEvent, eventTone, fmtNum, shortTime } from "../components/ui";

export interface PageProps {
  state: AppState | null;
  events: TraceEvent[];
  system: SystemInfo | null;
  scene: SceneInfo | null;
  notify: (message: string, kind?: "info" | "success" | "error") => void;
  refresh: () => Promise<void>;
  runTask: (body: { task_type?: string; parameters?: Record<string, unknown>; instruction?: string; record?: boolean | null }) => Promise<TaskSummary | null>;
  runTaskAndWait: (body: { task_type?: string; parameters?: Record<string, unknown>; instruction?: string; record?: boolean | null }) => Promise<TaskDetail | null>;
  busy: boolean;
  stopRobot: () => Promise<void>;
  simAction: (action: "start" | "pause" | "reset", seed?: number | null) => Promise<void>;
  trackTask: (id: string) => void;
  currentTask: TaskDetail | null;
}

export default function OverviewPage({ state, events, system, runTask, stopRobot, simAction, busy }: PageProps) {
  const sim = state?.simulation;
  const robot = state?.robot;
  const tasks = state?.tasks ?? [];
  const objects = state?.world?.objects ?? [];
  const latestEvents = [...events].slice(-14).reverse();

  return (
    <div className="page-grid">
      <div className="kpi-grid">
        <div className="kpi">
          <span className="kpi-label">SIM TIME</span>
          <span className="kpi-value mono">{fmtNum(sim?.sim_time, 2)}<small>s</small></span>
          <span className="kpi-foot">{sim?.realtime ? "realtime pacing" : "fast-forward"} · {sim?.physics_hz ?? 500} Hz physics / {sim?.control_hz ?? 100} Hz control</span>
        </div>
        <div className="kpi">
          <span className="kpi-label">ROBOT MODE</span>
          <span className="kpi-value">{state?.world?.robot?.status ?? "idle"}</span>
          <span className="kpi-foot">
            {state?.world?.robot?.holding_object ? `holding ${state.world.robot.holding_object}` : "gripper empty"} · opening {fmtNum(robot?.gripper.opening, 4)} m
          </span>
        </div>
        <div className="kpi">
          <span className="kpi-label">END EFFECTOR</span>
          <span className="kpi-value mono small">
            {robot?.ee ? robot.ee.position.map((v) => v.toFixed(3)).join("  ") : "—"}
          </span>
          <span className="kpi-foot">pinch centre · robot_base frame (m)</span>
        </div>
        <div className="kpi">
          <span className="kpi-label">WORLD MODEL</span>
          <span className="kpi-value">{objects.length}<small> objects</small></span>
          <span className="kpi-foot">
            {objects.length ? objects.map((o) => `${o.id}:${o.status}`).join(" · ") : "empty — run detection to populate"}
          </span>
        </div>
      </div>

      <div className="two-col">
        <Card title="Quick Actions" subtitle="Vision mode · no LLM key required">
          <div className="btn-row">
            <button className="btn primary" onClick={() => runTask({ instruction: "找到桌面上的红色方块，绕开障碍物，将其抓取并放置到右侧容器中。" })} disabled={busy}>
              Run demo task (中文指令)
            </button>
            <button className="btn" onClick={() => runTask({ task_type: "detect", parameters: { object: "red_cube" } })} disabled={busy}>
              Detect red cube
            </button>
            <button className="btn" onClick={() => runTask({ task_type: "detect", parameters: { object: "blue_cube" } })} disabled={busy}>
              Detect blue cube
            </button>
            <button className="btn" onClick={() => runTask({ task_type: "home" })} disabled={busy}>
              Home
            </button>
            <button className="btn ghost" onClick={() => simAction("reset", null)}>Reset scene</button>
            <button className="btn danger" onClick={() => stopRobot()}>E-STOP</button>
          </div>
          <div className="hint">
            当前感知模式 <b>{system?.perception_mode ?? sim?.perception_mode ?? "vision"}</b>；LLM Provider 可选，默认使用本地规则解析器。
            抓取放置成功后工作台不会自动复位场景，可点击 Reset scene 重新开始。
          </div>
        </Card>

        <Card title="System" subtitle={system ? `${system.name} v${system.version}` : "connecting…"}>
          <div className="chip-grid">
            <div className="chip"><span>Skills</span><b>{system?.skills.length ?? 0}</b></div>
            <div className="chip"><span>Tasks</span><b>{system?.task_types.length ?? 0}</b></div>
            <div className="chip"><span>Scene</span><b>{sim?.scene ?? "tabletop"}</b></div>
            <div className="chip"><span>Recording</span><b>{system?.record ? "on" : "off"}</b></div>
            <div className="chip"><span>Perception</span><b>{sim?.perception_mode ?? "vision"}</b></div>
            <div className="chip"><span>Layout seed</span><b>{sim?.seed === null || sim?.seed === undefined ? "fixed" : sim.seed}</b></div>
          </div>
          <div className="mono tiny dim wrap">{system?.skills.join(" · ") ?? ""}</div>
        </Card>
      </div>

      <div className="two-col">
        <Card title="Recent Tasks" subtitle="Last 8 tasks from the runtime">
          {tasks.length === 0 ? (
            <div className="empty">No tasks yet. Run a task from Task Studio, Agent or Quick Actions.</div>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr><th>Task</th><th>Type</th><th>Status</th><th>Sim</th><th>Steps</th><th>Reason</th></tr>
                </thead>
                <tbody>
                  {tasks.map((t) => (
                    <tr key={t.id}>
                      <td className="mono tiny">{t.id}</td>
                      <td>{t.task_type}</td>
                      <td><Badge text={t.status} /></td>
                      <td className="mono">{t.sim_duration != null ? `${fmtNum(t.sim_duration, 2)} s` : "—"}</td>
                      <td className="mono">{t.steps_count ?? "—"}</td>
                      <td className="tiny">{t.failure_reason || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <Card title="Live Event Stream" subtitle="WebSocket /ws/events">
          {latestEvents.length === 0 ? (
            <div className="empty">等待事件——提交任务后会实时显示。</div>
          ) : (
            <div className="event-list">
              {latestEvents.map((ev, i) => (
                <div className="event-row" key={`${ev.event_id ?? i}-${ev.wall_time}`}>
                  <span className="event-t">{fmtNum(ev.timestamp, 2)}s</span>
                  <span className={`badge ${eventTone(ev)}`}>{ev.kind}.{ev.name}</span>
                  <span className="event-desc">{describeEvent(ev)}</span>
                  <span className="event-wall">{shortTime(ev.wall_time)}</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
