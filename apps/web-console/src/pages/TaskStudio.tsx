import { useEffect, useState } from "react";
import { api } from "../api";
import { Badge, Card, fmtNum } from "../components/ui";
import type { PageProps } from "./Overview";

const DEFAULTS: Record<string, Record<string, string>> = {
  pick_and_place: { object: "red_cube", destination: "right_bin" },
  pick: { object: "red_cube" },
  detect: { object: "red_cube" },
  move_pose: { x: "0.50", y: "0.10", z: "0.62" },
  move_joint: { q: "0, -0.9, 0, -1.9, 0, 1.0, -0.785" },
  home: {},
  stop: {},
};

export default function TaskStudioPage({ state, system, notify, runTask, trackTask, currentTask, busy }: PageProps) {
  const [taskType, setTaskType] = useState("pick_and_place");
  const [fields, setFields] = useState<Record<string, string>>(DEFAULTS.pick_and_place);
  const [record, setRecord] = useState(true);
  const definition = system?.task_definitions?.[taskType];

  useEffect(() => {
    setFields(DEFAULTS[taskType] ?? {});
  }, [taskType]);

  const onTaskTypeChange = (value: string) => {
    setTaskType(value);
    setFields(DEFAULTS[value] ?? {});
  };

  const submit = async () => {
    const parameters: Record<string, unknown> = {};
    for (const [key, raw] of Object.entries(fields)) {
      if (key === "x" || key === "y" || key === "z") parameters[key] = Number(raw);
      else if (key === "q") {
        const q = raw.split(",").map((v) => Number(v.trim()));
        if (q.length !== 7 || q.some(Number.isNaN)) {
          notify("move_joint 需要 7 个以逗号分隔的数值", "error");
          return;
        }
        parameters.q = q;
      } else {
        parameters[key] = raw;
      }
    }
    await runTask({ task_type: taskType, parameters, record });
  };

  const cancel = async () => {
    if (!currentTask) return;
    try {
      const res = await api.cancelTask(currentTask.id);
      notify(res.cancel_requested ? `已请求取消 ${currentTask.id}` : `任务状态为 ${res.status}，无法取消`);
    } catch (exc) {
      notify(exc instanceof Error ? exc.message : String(exc), "error");
    }
  };

  const liveSteps = currentTask?.steps ?? [];

  return (
    <div className="page-grid">
      <div className="two-col">
        <Card title="Task Studio" subtitle="Structured task definition → skill pipeline">
          <div className="form-grid">
            <label>
              task type
              <select value={taskType} onChange={(e) => onTaskTypeChange(e.target.value)}>
                {(system?.task_types ?? ["pick_and_place", "pick", "detect", "home", "move_pose", "move_joint", "stop"]).map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </label>
            {Object.entries(fields).map(([key, value]) => (
              <label key={key}>
                {key}
                {key === "object" || key === "destination" ? (
                  <select value={value} onChange={(e) => setFields({ ...fields, [key]: e.target.value })}>
                    {(key === "object" ? ["red_cube", "blue_cube"] : ["right_bin", "left_bin"]).map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                ) : (
                  <input value={value} onChange={(e) => setFields({ ...fields, [key]: e.target.value })} />
                )}
              </label>
            ))}
            <label className="check">
              <input type="checkbox" checked={record} onChange={(e) => setRecord(e.target.checked)} /> record run to disk
            </label>
          </div>
          <div className="btn-row">
            <button className="btn primary" onClick={submit} disabled={busy}>{busy ? "Robot busy…" : "Submit task"}</button>
            <button className="btn danger" onClick={cancel} disabled={!currentTask || !["queued", "running"].includes(currentTask.status)}>Cancel active task</button>
          </div>
          {definition && (
            <div className="hint">
              {definition.description}<br />
              <span className="mono">{definition.steps.join(" → ")}</span>
            </div>
          )}
        </Card>

        <Card
          title="Active Task"
          subtitle={currentTask ? `${currentTask.id} · ${currentTask.task_type}` : "no task selected"}
          actions={currentTask ? <Badge text={currentTask.status} /> : undefined}
        >
          {!currentTask ? (
            <div className="empty">提交任务后这里实时显示技能步骤。也可从 Recent Tasks 选择历史任务查看。</div>
          ) : (
            <>
              <div className="kv-row">
                <Badge text={currentTask.status} />
                {currentTask.parse_source && <Badge text={`parsed: ${currentTask.parse_source}`} tone="muted" />}
                {currentTask.sim_duration != null && <Badge text={`sim ${fmtNum(currentTask.sim_duration, 2)} s`} tone="muted" />}
                {currentTask.failure_reason && <Badge text={currentTask.failure_reason} tone="bad" />}
              </div>
              {currentTask.instruction && <div className="instruction box">{currentTask.instruction}</div>}
              <div className="mono tiny dim wrap">params: {JSON.stringify(currentTask.parameters)}</div>
              {currentTask.message && <div className="hint">{currentTask.message}</div>}
              <div className="step-list">
                {liveSteps.length === 0 && <div className="empty">等待步骤执行…</div>}
                {liveSteps.map((step, i) => (
                  <div className={`step-row ${step.success ? "ok" : "fail"}`} key={i}>
                    <span className="step-idx">{String(i + 1).padStart(2, "0")}</span>
                    <span className="step-skill">{step.recovery ? `${step.skill} (recovery)` : step.skill}</span>
                    <span className="step-ok">{step.success ? "OK" : "FAIL"}</span>
                    <span className="step-time mono">{fmtNum(step.sim_duration, 2)}s</span>
                    <span className="step-msg">{step.message}</span>
                  </div>
                ))}
              </div>
              {currentTask.metrics && Object.keys(currentTask.metrics).length > 0 && (
                <div className="mono tiny dim">metrics: {JSON.stringify(currentTask.metrics)}</div>
              )}
            </>
          )}
        </Card>
      </div>

      <Card title="Recent Tasks" subtitle="Click a task to inspect its steps">
        {(state?.tasks ?? []).length === 0 ? (
          <div className="empty">尚无任务。</div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Task</th><th>Type</th><th>Status</th><th>Sim</th><th>Reason</th><th /></tr></thead>
              <tbody>
                {(state?.tasks ?? []).map((t) => (
                  <tr key={t.id}>
                    <td className="mono tiny">{t.id}</td>
                    <td>{t.task_type}</td>
                    <td><Badge text={t.status} /></td>
                    <td className="mono">{t.sim_duration != null ? `${fmtNum(t.sim_duration, 2)} s` : "—"}</td>
                    <td className="tiny">{t.failure_reason || "—"}</td>
                    <td><button className="btn tiny-btn" onClick={() => trackTask(t.id)}>Inspect</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
