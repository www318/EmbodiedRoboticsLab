import { useEffect, useState } from "react";
import { api } from "../api";
import { Badge, Card } from "../components/ui";
import type { PageProps } from "./Overview";

export default function PerceptionPage({ state, events, runTask, notify, busy }: PageProps) {
  const [camera, setCamera] = useState<"rgbd" | "overview">("rgbd");
  const [kind, setKind] = useState<"rgb" | "depth">("rgb");
  const [nonce, setNonce] = useState(Date.now());
  const [frameTime, setFrameTime] = useState<string>("—");
  const objects = state?.world?.objects ?? [];
  const perceptionEvents = events.filter((e) => e.kind === "perception").slice(-8).reverse();
  const lastDetect = events.filter((e) => e.kind === "perception" && e.name === "detect").slice(-1)[0];
  const detected = (lastDetect?.data?.objects as { object_id?: string; color?: string; bbox?: number[]; confidence?: number }[] | undefined) ?? [];
  const boxes = camera === "rgbd" && kind === "rgb" ? detected.filter((o) => Array.isArray(o.bbox) && o.bbox.length === 4) : [];

  useEffect(() => {
    const timer = window.setInterval(() => setNonce(Date.now()), 350);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const probe = async () => {
      try {
        const res = await fetch(api.cameraUrl(camera, kind, Date.now()));
        if (!cancelled && res.ok) setFrameTime(res.headers.get("X-Sim-Time") || "—");
      } catch {
        /* ignore transient fetch errors while server restarts */
      }
    };
    probe();
    return () => {
      cancelled = true;
    };
  }, [camera, kind, nonce]);

  const detect = async (object: string) => {
    const ok = await runTask({ task_type: "detect", parameters: { object } });
    if (ok) notify(`视觉检测 ${object} 完成`);
  };

  return (
    <div className="page-grid">
      <div className="two-col wide-left">
        <Card
          title="Camera Sensor"
          subtitle={`${camera} · ${kind === "rgb" ? "RGB 640×480" : "Depth (z-depth, 0.25–2.2 m colormap)"}`}
          actions={
            <>
              <div className="seg">
                <button className={camera === "rgbd" ? "active" : ""} onClick={() => setCamera("rgbd")}>RGB-D</button>
                <button className={camera === "overview" ? "active" : ""} onClick={() => setCamera("overview")}>Overview</button>
              </div>
              <div className="seg">
                <button className={kind === "rgb" ? "active" : ""} onClick={() => setKind("rgb")}>RGB</button>
                <button className={kind === "depth" ? "active" : ""} onClick={() => setKind("depth")}>Depth</button>
              </div>
            </>
          }
        >
          <div className="camera-frame">
            <img src={api.cameraUrl(camera, kind, nonce)} alt={`${camera} ${kind}`} draggable={false} />
            {boxes.length > 0 && (
              <div className="camera-overlay">
                {boxes.map((o, i) => {
                  const [x, y, w, h] = o.bbox as number[];
                  const color = o.color === "red" ? "#f87171" : o.color === "blue" ? "#60a5fa" : "#34d399";
                  return (
                    <div
                      key={`${o.object_id}-${i}`}
                      className="bbox"
                      style={{
                        left: `${(x / 640) * 100}%`,
                        top: `${(y / 480) * 100}%`,
                        width: `${(w / 640) * 100}%`,
                        height: `${(h / 480) * 100}%`,
                        borderColor: color,
                      }}
                    >
                      <span style={{ background: color }}>{o.object_id ?? o.color} {o.confidence !== undefined ? `${Math.round(o.confidence * 100)}%` : ""}</span>
                    </div>
                  );
                })}
              </div>
            )}
            <div className="camera-meta mono">sim_t = {frameTime} · live · {boxes.length ? `${boxes.length} detection(s)` : "no overlay"}</div>
          </div>
          <div className="hint">
            RGB-D 相机光心位于 (1.02, 0.00, 1.02) 俯视工作区；正式模式全部感知来自该相机（无仿真真值）。
          </div>
        </Card>

        <div className="stack">
          <Card title="Detections" subtitle="World model beliefs (vision)">
            <div className="btn-row">
              <button className="btn" onClick={() => detect("red_cube")} disabled={busy}>Detect red cube</button>
              <button className="btn" onClick={() => detect("blue_cube")} disabled={busy}>Detect blue cube</button>
            </div>
            {objects.length === 0 ? (
              <div className="empty">尚未检测到物体。</div>
            ) : (
              <div className="object-list">
                {objects.map((o) => (
                  <div className="object-row" key={o.id}>
                    <div className="obj-head">
                      <span className={`swatch ${o.color || ""}`} />
                      <b>{o.id}</b>
                      <Badge text={o.status} />
                      <Badge text={o.source} tone="info" />
                    </div>
                    <div className="mono tiny">center = [{o.position.map((v) => v.toFixed(4)).join(", ")}]</div>
                    <div className="mono tiny dim">confidence {o.confidence.toFixed(3)} · category {o.category}</div>
                  </div>
                ))}
              </div>
            )}
          </Card>
          <Card title="Perception Events">
            {perceptionEvents.length === 0 ? (
              <div className="empty">暂无感知事件。</div>
            ) : (
              <div className="event-list">
                {perceptionEvents.map((ev, i) => (
                  <div className="event-row" key={i}>
                    <span className="event-t">{ev.timestamp.toFixed(2)}s</span>
                    <span className="badge info">{String(ev.data?.mode ?? "vision")}</span>
                    <span className="event-desc">{JSON.stringify(ev.data?.objects ?? ev.data?.detections ?? "").slice(0, 130)}</span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
