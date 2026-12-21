import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError, api, connectEvents, type TaskDetail } from "./api";
import AgentPage from "./pages/Agent";
import OverviewPage, { type PageProps } from "./pages/Overview";
import PerceptionPage from "./pages/Perception";
import PlanningPage from "./pages/Planning";
import RobotPage from "./pages/Robot";
import RunsPage from "./pages/Runs";
import ScenePage from "./pages/Scene";
import TaskStudioPage from "./pages/TaskStudio";
import type { AppState, SceneInfo, SystemInfo, TaskSummary, TraceEvent } from "./types";

type TabId = "overview" | "scene" | "robot" | "perception" | "planning" | "studio" | "agent" | "runs";

const TABS: { id: TabId; label: string; hint: string }[] = [
  { id: "overview", label: "Overview", hint: "系统概览与实时事件" },
  { id: "scene", label: "Scene", hint: "三维工作区与世界模型" },
  { id: "robot", label: "Robot Inspector", hint: "关节、末端与安全状态" },
  { id: "perception", label: "Perception", hint: "RGB-D 相机与检测" },
  { id: "planning", label: "Motion Planning", hint: "IK + RRT-Connect 预览" },
  { id: "studio", label: "Task Studio", hint: "结构化任务与步骤" },
  { id: "agent", label: "Agent", hint: "自然语言指令" },
  { id: "runs", label: "Runs / Replay", hint: "记录、追踪与回放" },
];

interface Toast {
  id: number;
  message: string;
  kind: "info" | "success" | "error";
}

export default function App() {
  const [tab, setTab] = useState<TabId>("overview");
  const [state, setState] = useState<AppState | null>(null);
  const [system, setSystem] = useState<SystemInfo | null>(null);
  const [scene, setScene] = useState<SceneInfo | null>(null);
  const [events, setEvents] = useState<TraceEvent[]>([]);
  const [connected, setConnected] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [currentTask, setCurrentTask] = useState<TaskDetail | null>(null);
  const [trackedId, setTrackedId] = useState<string | null>(null);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const toastId = useRef(0);
  const submitInFlight = useRef(false);
  const stateRef = useRef<AppState | null>(null);
  const currentTaskRef = useRef<TaskDetail | null>(null);
  const currentTaskBusy = !!currentTask && (currentTask.status === "queued" || currentTask.status === "running");
  const mainRef = useRef<HTMLElement | null>(null);

  const notify = useCallback((message: string, kind: "info" | "success" | "error" = "info") => {
    const id = ++toastId.current;
    setToasts((prev) => [...prev.slice(-4), { id, message, kind }]);
    window.setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4500);
  }, []);

  const refresh = useCallback(async () => {
    try {
      const st = await api.getState();
      setState(st);
    } catch {
      /* status bar reflects disconnected websocket */
    }
  }, []);

  useEffect(() => {
    api.getSystem().then(setSystem).catch(() => undefined);
    api.getScenes().then((scenes) => setScene(scenes[0] || null)).catch(() => undefined);
    refresh();
    const disconnect = connectEvents({
      onState: (st) => setState(st),
      onEvent: (ev) => setEvents((prev) => [...prev.slice(-199), ev]),
      onConnection: setConnected,
    });
    return disconnect;
  }, [refresh]);

  useEffect(() => {
    if (mainRef.current) mainRef.current.scrollTop = 0;
  }, [tab]);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    currentTaskRef.current = currentTask;
  }, [currentTask]);

  // Follow tasks started by this client or any other client / CLI
  useEffect(() => {
    const activeId = state?.active_task?.id;
    if (activeId && activeId !== trackedId) setTrackedId(activeId);
  }, [state?.active_task?.id, trackedId]);

  useEffect(() => {
    if (!trackedId) return;
    let cancelled = false;
    let timer: number | undefined;
    const tick = async () => {
      try {
        const detail = await api.getTask(trackedId);
        if (cancelled) return;
        currentTaskRef.current = detail;
        setCurrentTask(detail);
        if (detail.status === "queued" || detail.status === "running") {
          timer = window.setTimeout(tick, 250);
        } else {
          void refresh();
        }
      } catch {
        if (!cancelled) timer = window.setTimeout(tick, 700);
      }
    };
    tick();
    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
    };
  }, [trackedId, refresh]);

  const runTask = useCallback(
    async (body: { task_type?: string; parameters?: Record<string, unknown>; instruction?: string; record?: boolean | null }): Promise<TaskSummary | null> => {
      const activeTaskId = stateRef.current?.active_task?.id;
      const tracked = currentTaskRef.current;
      const trackedBusy = !!tracked && (tracked.status === "queued" || tracked.status === "running");
      // The WebSocket snapshot may lag behind a task that has just reached a terminal state locally,
      // so ignore a stale active_task entry that refers to the already-finished tracked task.
      const staleActive = !!activeTaskId && !!tracked && tracked.id === activeTaskId && !trackedBusy;
      const effectiveActiveId = staleActive ? null : activeTaskId;
      if (submitInFlight.current || effectiveActiveId || trackedBusy) {
        notify(
          activeTaskId || (trackedBusy ? tracked?.id : null)
            ? `机器人正在执行任务 ${activeTaskId || tracked?.id}，请等待完成或先取消`
            : "任务提交中，请稍候",
          "info",
        );
        return null;
      }
      submitInFlight.current = true;
      setSubmitting(true);
      try {
        const summary = await api.submitTask(body);
        setTrackedId(summary.id);
        // Immediately reflect the queued task locally so buttons lock without waiting for the WS snapshot
        setCurrentTask((prev) => {
          const next = {
            ...(prev && prev.id === summary.id ? prev : {}),
            ...summary,
            steps: [],
            metrics: {},
          } as TaskDetail;
          currentTaskRef.current = next;
          return next;
        });
        notify(`任务 ${summary.id} 已提交 · ${summary.task_type}${summary.parse_source ? ` (${summary.parse_source})` : ""}`, "info");
        return summary;
      } catch (exc) {
        if (exc instanceof ApiError && exc.code === "robot_busy") {
          const active = stateRef.current?.active_task;
          if (active?.id) setTrackedId(active.id);
          notify(`机器人正忙${active?.id ? `（当前任务 ${active.id}）` : ""}，请等待完成或取消后再提交`, "info");
        } else {
          const msg = exc instanceof ApiError ? `${exc.code}: ${exc.message}` : exc instanceof Error ? exc.message : String(exc);
          notify(msg, "error");
        }
        return null;
      } finally {
        submitInFlight.current = false;
        setSubmitting(false);
      }
    },
    [notify],
  );

  const runTaskAndWait = useCallback(
    async (body: { task_type?: string; parameters?: Record<string, unknown>; instruction?: string; record?: boolean | null }): Promise<TaskDetail | null> => {
      const summary = await runTask(body);
      if (!summary) return null;
      for (let i = 0; i < 1500; i++) {
        const detail = await api.getTask(summary.id);
        setCurrentTask(detail);
        currentTaskRef.current = detail;
        if (detail.status === "succeeded" || detail.status === "failed" || detail.status === "cancelled") {
          void refresh();
          return detail;
        }
        await new Promise((resolve) => window.setTimeout(resolve, 120));
      }
      return null;
    },
    [runTask, refresh],
  );

  const stopRobot = useCallback(async () => {
    try {
      const st = await api.stopRobot();
      setState(st);
      notify("急停已触发并锁存；请先解除急停，再单独恢复运行", "error");
    } catch (exc) {
      notify(exc instanceof Error ? exc.message : String(exc), "error");
    }
  }, [notify]);

  const simAction = useCallback(
    async (action: "clear" | "start" | "pause" | "reset", seed?: number | null) => {
      setBusyAction(action);
      try {
        let st: AppState;
        if (action === "clear") st = await api.clearStop();
        else if (action === "start") st = await api.simStart();
        else if (action === "pause") st = await api.simPause();
        else {
          st = await api.simReset(seed === undefined ? (state?.simulation.seed ?? null) : seed);
          setEvents([]);
        }
        setState(st);
        if (action === "clear") notify("急停已解除，仿真保持暂停", "info");
        if (action === "reset") notify(`场景已重置（seed=${st.simulation.seed ?? "fixed"}）`, "success");
        if (action === "pause") notify("仿真已暂停，可点击 Resume 继续", "info");
        if (action === "start") notify("仿真运行中", "success");
      } catch (exc) {
        notify(exc instanceof Error ? exc.message : String(exc), "error");
      } finally {
        setBusyAction(null);
      }
    },
    [notify, state?.simulation.seed],
  );

  const busy = !!state?.active_task || currentTaskBusy || submitting || busyAction !== null;

  const pageProps: PageProps = {
    state,
    events,
    system,
    scene,
    notify,
    refresh,
    runTask,
    runTaskAndWait,
    busy,
    stopRobot,
    simAction,
    trackTask: setTrackedId,
    currentTask,
  };

  const sim = state?.simulation;
  const stopped = !!sim?.estopped;
  const paused = !!sim?.paused;
  const activeTask = state?.active_task ?? null;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">ERL</div>
          <div>
            <div className="brand-name">Embodied Robotics Lab</div>
            <div className="brand-sub">Workbench · V2.1</div>
          </div>
        </div>
        <nav className="nav">
          {TABS.map((t) => (
            <button key={t.id} className={`nav-item ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
              <span className="nav-label">{t.label}</span>
              <span className="nav-hint">{t.hint}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="mono tiny">ERL {system?.version ?? "0.3.0"}</div>
          <div className="tiny dim">{system?.robot?.name ?? "Franka Panda"} · 7-DoF · MuJoCo</div>
          <div className="tiny dim">mode: {system?.perception_mode ?? "vision"} · record: {system?.record ? "on" : "off"}</div>
          <a className="tiny link" href="/docs" target="_blank" rel="noreferrer">REST / OpenAPI docs</a>
        </div>
      </aside>

      <header className="topbar">
        <div className="crumbs">
          <span className="crumb-dim">Workspace</span>
          <span className="crumb-sep">/</span>
          <span>Tabletop</span>
          <span className="crumb-sep">/</span>
          <span className="crumb-active">{TABS.find((t) => t.id === tab)?.label}</span>
        </div>
        <div className="status-cluster">
          <span className={`pill ${stopped ? "bad" : paused ? "warn" : activeTask || currentTaskBusy ? "info" : "good"}`}>
            <i className="dot-live" />{" "}
            {stopped ? "E-STOP" : paused ? "PAUSED" : activeTask || currentTaskBusy ? "TASK RUNNING" : "SIM LIVE · IDLE"}
          </span>
          <span className="pill mono">t = {sim?.sim_time.toFixed(2) ?? "—"} s</span>
          {activeTask && (
            <span className="pill info mono">TASK {activeTask.id} · {activeTask.status}</span>
          )}
          <span className={`pill ${connected ? "good" : "bad"}`}>{connected ? "WS ONLINE" : "WS OFFLINE"}</span>
        </div>
        <div className="controls">
          {stopped && <button className="btn" disabled={busy} onClick={() => simAction("clear")}>Clear Stop</button>}
          <button className="btn primary" disabled={busyAction !== null || stopped || !paused} onClick={() => simAction("start")}>Resume</button>
          <button className="btn" disabled={busyAction !== null || stopped || paused} onClick={() => simAction("pause")}>Pause</button>
          <button className="btn" disabled={stopped || busyAction !== null} onClick={() => simAction("reset", sim?.seed ?? null)}>Reset</button>
          <button className="btn danger" onClick={stopRobot}>E-STOP</button>
        </div>
      </header>

      <main className="main" ref={mainRef}>
        {!state ? (
          <div className="loading-screen">
            <div className="spinner" />
            <div>连接仿真服务中…</div>
            <div className="tiny dim">如果长时间停留在此，请确认后端是否运行（make serve / erl serve）</div>
          </div>
        ) : (
          <>
            {tab === "overview" && <OverviewPage {...pageProps} />}
            {tab === "scene" && <ScenePage {...pageProps} />}
            {tab === "robot" && <RobotPage {...pageProps} />}
            {tab === "perception" && <PerceptionPage {...pageProps} />}
            {tab === "planning" && <PlanningPage {...pageProps} />}
            {tab === "studio" && <TaskStudioPage {...pageProps} />}
            {tab === "agent" && <AgentPage {...pageProps} />}
            {tab === "runs" && <RunsPage {...pageProps} />}
            {tab !== "scene" && (
              <footer className="page-foot tiny dim">
                <span>Embodied Robotics Lab · vision-only perception · deterministic physics · REST + WebSocket API</span>
                <span className="mono">workspace: apps/web-console</span>
              </footer>
            )}
          </>
        )}
        <div className="toast-stack">
          {toasts.map((t) => (
            <div key={t.id} className={`toast ${t.kind}`}>{t.message}</div>
          ))}
        </div>
      </main>
    </div>
  );
}
