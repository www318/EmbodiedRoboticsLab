import { useState } from "react";
import { api } from "../api";
import { Badge, Card, fmtNum } from "../components/ui";
import type { PageProps } from "./Overview";

const EXAMPLES = [
  "找到桌面上的红色方块，绕开障碍物，将其抓取并放置到右侧容器中。",
  "把蓝色方块放到左边容器",
  "pick the red cube and put it in the right bin",
  "检测红色方块",
  "回到初始位置",
  "帮我把天花板刷成蓝色",
];

export default function AgentPage({ currentTask, notify, runTask, busy: appBusy }: PageProps) {
  const [text, setText] = useState(EXAMPLES[0]);
  const [lastError, setLastError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [parsed, setParsed] = useState<{ task_type: string; parameters: Record<string, unknown>; parse_source: string; instruction: string } | null>(null);
  const busy = appBusy || (!!currentTask && ["queued", "running"].includes(currentTask.status));

  const run = async () => {
    if (!text.trim()) return;
    setSubmitting(true);
    setLastError(null);
    try {
      const res = await runTask({ instruction: text });
      if (!res) setLastError("指令被拒绝或提交失败（详见通知）");
    } finally {
      setSubmitting(false);
    }
  };

  const parseOnly = async () => {
    setLastError(null);
    setParsed(null);
    try {
      const res = await api.parseInstruction(text);
      setParsed(res);
      notify(`解析成功：${res.task_type} (${res.parse_source})`, "success");
    } catch (exc) {
      setLastError(exc instanceof Error ? exc.message : String(exc));
    }
  };

  return (
    <div className="page-grid">
      <div className="two-col">
        <Card title="Natural Language Agent" subtitle="Rule parser + optional LLM provider (whitelisted tasks only)">
          <textarea className="agent-input" rows={4} value={text} onChange={(e) => setText(e.target.value)} />
          <div className="chip-row">
            {EXAMPLES.map((ex, i) => (
              <button className="chip-btn" key={i} onClick={() => setText(ex)}>{ex.length > 22 ? `${ex.slice(0, 20)}…` : ex}</button>
            ))}
          </div>
          <div className="btn-row">
            <button className="btn primary" onClick={run} disabled={submitting || busy}>{submitting ? "Submitting…" : "Parse & Run"}</button>
            <button className="btn" onClick={parseOnly} disabled={submitting || busy}>Parse only (no motion)</button>
          </div>
          {lastError && <div className="error-text">{lastError}</div>}
          {parsed && (
            <div className="parse-preview box">
              <div className="kv-row"><Badge text={`parse: ${parsed.parse_source}`} tone="info" /><Badge text={parsed.task_type} tone="good" /></div>
              <div className="mono tiny">parameters = {JSON.stringify(parsed.parameters)}</div>
              <div className="hint">仅解析，未驱动机器人。点击 Parse & Run 执行。</div>
            </div>
          )}
          <div className="hint">
            支持中英文指令。LLM 输出仅允许任务白名单 <span className="mono">pick_and_place / pick / detect / home / stop</span> 与字段{" "}
            <span className="mono">object / destination / color</span>；无法提供 API Key 时自动回退本地规则解析器，非法指令返回{" "}
            <span className="mono">invalid_task</span> 且不产生任何运动。
          </div>
          <div className="hint dim">
            API 文档：<a href="/docs" target="_blank" rel="noreferrer">/docs</a>
          </div>
        </Card>

        <Card
          title="Parse & Execution Result"
          subtitle={currentTask ? `${currentTask.id}` : "no task yet"}
          actions={currentTask ? <Badge text={currentTask.status} /> : undefined}
        >
          {!currentTask ? (
            <div className="empty">输入自然语言指令并点击 Parse & Run。</div>
          ) : (
            <>
              <div className="kv-row">
                <Badge text={currentTask.status} />
                <Badge text={`parse: ${currentTask.parse_source || "—"}`} tone="info" />
                {currentTask.sim_duration != null && <Badge text={`sim ${fmtNum(currentTask.sim_duration, 2)} s`} tone="muted" />}
                {currentTask.failure_reason && <Badge text={currentTask.failure_reason} tone="bad" />}
              </div>
              {currentTask.instruction && <div className="instruction box">“{currentTask.instruction}”</div>}
              <div className="parse-grid">
                <div><span className="dim">task_type</span><b className="mono">{currentTask.task_type || "—"}</b></div>
                <div><span className="dim">parameters</span><b className="mono">{JSON.stringify(currentTask.parameters)}</b></div>
              </div>
              {currentTask.message && <div className="hint">{currentTask.message}</div>}
              <div className="step-list">
                {(currentTask.steps ?? []).map((step, i) => (
                  <div className={`step-row ${step.success ? "ok" : "fail"}`} key={i}>
                    <span className="step-idx">{String(i + 1).padStart(2, "0")}</span>
                    <span className="step-skill">{step.skill}</span>
                    <span className="step-ok">{step.success ? "OK" : "FAIL"}</span>
                    <span className="step-time mono">{fmtNum(step.sim_duration, 2)}s</span>
                    <span className="step-msg">{step.message}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
