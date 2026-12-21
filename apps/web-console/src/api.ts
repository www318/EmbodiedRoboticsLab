import type {
  AppState,
  PlanPreviewResult,
  RecordingInfo,
  SceneInfo,
  SystemInfo,
  TaskSummary,
  TraceEvent,
} from "./types";

export class ApiError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
  });
  if (!res.ok) {
    let code = "http_error";
    let message = `${res.status} ${res.statusText}`;
    try {
      const body = await res.json();
      const detail = body?.detail;
      if (typeof detail === "string") {
        message = detail;
      } else if (detail && typeof detail === "object") {
        code = detail.code || code;
        message = detail.message || message;
      } else if (body?.message) {
        message = body.message;
      }
    } catch {
      /* keep default */
    }
    throw new ApiError(res.status, code, message);
  }
  return (await res.json()) as T;
}

export interface TaskDetail extends TaskSummary {
  steps: TaskStepLike[];
  metrics: Record<string, unknown>;
  recording_dir?: string | null;
}
type TaskStepLike = NonNullable<TaskSummary["steps"]>[number];

export const api = {
  getState: () => request<AppState>("/api/robots/panda_1/state"),
  getScenes: () => request<SceneInfo[]>("/api/scenes"),
  getRobotVisual: () =>
    request<{
      asset_base: string;
      bodies: string[];
      geoms: { body: string; mesh: string; pos: number[]; quat: number[]; color: number[] }[];
    }>("/api/robots/panda_1/visual"),
  getSystem: () => request<SystemInfo>("/api/system"),
  getTask: (id: string) => request<TaskDetail>(`/api/tasks/${id}`),
  listTasks: () => request<TaskSummary[]>("/api/tasks"),
  submitTask: (body: { task_type?: string; parameters?: Record<string, unknown>; instruction?: string; record?: boolean | null }) =>
    request<TaskSummary>("/api/tasks", { method: "POST", body: JSON.stringify(body) }),
  cancelTask: (id: string) => request<{ id: string; cancel_requested: boolean; status: string }>(`/api/tasks/${id}/cancel`, { method: "POST" }),
  clearStop: () => request<AppState>("/api/simulation/clear-stop", { method: "POST" }),
  simStart: () => request<AppState>("/api/simulation/start", { method: "POST" }),
  simPause: () => request<AppState>("/api/simulation/pause", { method: "POST" }),
  simReset: (seed: number | null) =>
    request<AppState>("/api/simulation/reset", { method: "POST", body: JSON.stringify({ seed }) }),
  stopRobot: (reason?: string) =>
    request<AppState>("/api/robots/panda_1/stop", { method: "POST", body: JSON.stringify({ reason: reason || "api_emergency_stop" }) }),
  planPreview: (body: { x: number; y: number; z: number; top_down?: boolean; opening?: number }) =>
    request<PlanPreviewResult>("/api/planning/preview", { method: "POST", body: JSON.stringify(body) }),
  parseInstruction: (instruction: string) =>
    request<{ task_type: string; parameters: Record<string, unknown>; instruction: string; parse_source: string }>(
      "/api/agent/parse",
      { method: "POST", body: JSON.stringify({ instruction }) },
    ),
  getRecordings: () => request<RecordingInfo[]>("/api/recordings"),
  recordingDetail: (name: string) =>
    request<{ run: RecordingInfo; trace: { events: TraceEvent[]; steps: TaskStepLike[]; result: Record<string, unknown> } }>(`/api/recordings/${name}`),
  recordingReplay: (name: string, maxSamples = 300) =>
    request<{
      run: Record<string, unknown>;
      total_samples: number;
      samples: { t: number; q?: number[]; ee_pos?: number[]; gripper?: number; red_cube?: number[]; blue_cube?: number[] }[];
      events: TraceEvent[];
      result: Record<string, unknown> | null;
    }>(`/api/recordings/${name}/replay?max_samples=${maxSamples}`),
  getRunsTrace: (runId: string) => request<{ events: TraceEvent[]; steps: TaskStepLike[]; result: Record<string, unknown> }>(`/api/runs/${runId}/trace`),
  cameraUrl: (cameraId: string, kind: "rgb" | "depth", nonce: number) => `/api/cameras/${cameraId}/frame?kind=${kind}&t=${nonce}`,
};

export interface EventSocketHandlers {
  onState: (state: AppState) => void;
  onEvent: (event: TraceEvent) => void;
  onConnection: (connected: boolean) => void;
}

export function connectEvents(handlers: EventSocketHandlers): () => void {
  let closed = false;
  let ws: WebSocket | null = null;
  let retryTimer: number | undefined;

  const connect = () => {
    if (closed) return;
    const protocol = window.location.protocol === "https:" ? "wss" : "ws";
    ws = new WebSocket(`${protocol}://${window.location.host}/ws/events`);
    ws.onopen = () => handlers.onConnection(true);
    ws.onmessage = (msg) => {
      try {
        const payload = JSON.parse(msg.data);
        if (payload.type === "state") handlers.onState(payload.data as AppState);
        else if (payload.type === "event") handlers.onEvent(payload.data as TraceEvent);
      } catch {
        /* ignore malformed frame */
      }
    };
    ws.onclose = () => {
      handlers.onConnection(false);
      if (!closed) retryTimer = window.setTimeout(connect, 1500);
    };
    ws.onerror = () => {
      try {
        ws?.close();
      } catch {
        /* noop */
      }
    };
  };
  connect();
  return () => {
    closed = true;
    if (retryTimer) window.clearTimeout(retryTimer);
    try {
      ws?.close();
    } catch {
      /* noop */
    }
  };
}

export type { PlanPreviewResult, RecordingInfo, SceneInfo, SystemInfo, TaskSummary, TraceEvent };
