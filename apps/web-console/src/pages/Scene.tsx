import { useEffect, useState } from "react";
import { api } from "../api";
import SceneView, { type SceneLayers } from "../components/SceneView";
import { Card } from "../components/ui";
import type { PageProps } from "./Overview";

const DEMO_INSTRUCTION = "找到桌面上的红色方块，绕开障碍物，将其抓取并放置到右侧容器中。";

const LAYER_LABELS: { key: keyof SceneLayers; label: string; hint: string }[] = [
  { key: "tcpAxes", label: "TCP 坐标系", hint: "末端夹爪坐标系（青点为夹持中心，绿点表示已夹持）" },
  { key: "objectAxes", label: "物体坐标系", hint: "每个方块的刚体坐标系（来自 MuJoCo 物理真值）" },
  { key: "tcpTrail", label: "实际轨迹", hint: "最近执行过的 TCP 轨迹（实际走过的路径）" },
  { key: "visionGhost", label: "视觉估计", hint: "橙色标记为视觉估计位置，虚线连接物理真值（估计误差）" },
];

export default function ScenePage({ state, scene, runTask, runTaskAndWait, notify, busy, simAction }: PageProps) {
  const objects = state?.world?.objects ?? [];
  const [viewMode, setViewMode] = useState<"three" | "mujoco">("three");
  const [autoLoop, setAutoLoop] = useState(false);
  const [layers, setLayers] = useState<SceneLayers>({
    tcpAxes: true,
    objectAxes: true,
    tcpTrail: true,
    visionGhost: false,
  });
  const [nonce, setNonce] = useState(Date.now());
  const simStopped = state?.simulation.state !== "running";

  useEffect(() => { if (state?.simulation.estopped) setAutoLoop(false); }, [state?.simulation.estopped]);

  // Poll MuJoCo overview render only while the MuJoCo view is shown
  useEffect(() => {
    if (viewMode !== "mujoco") return;
    const timer = window.setInterval(() => setNonce(Date.now()), 350);
    return () => window.clearInterval(timer);
  }, [viewMode]);

  // Continuous demo mode: reset -> pick_and_place -> repeat while enabled and on the Scene page
  useEffect(() => {
    if (!autoLoop || busy || simStopped) return;
    const timer = window.setTimeout(async () => {
      await simAction("reset", null);
      const detail = await runTaskAndWait({
        task_type: "pick_and_place",
        parameters: { object: "red_cube", destination: "right_bin" },
      });
      if (!detail || !detail.success) {
        setAutoLoop(false);
        notify(`自动演示已停止：${detail?.failure_reason || "任务未成功"}`, "error");
      }
    }, 900);
    return () => window.clearTimeout(timer);
  }, [autoLoop, busy, simStopped, runTaskAndWait, simAction, notify]);

  const detectAll = async () => {
    const first = await runTaskAndWait({ task_type: "detect", parameters: { object: "red_cube" } });
    if (first?.success) {
      const second = await runTaskAndWait({ task_type: "detect", parameters: { object: "blue_cube" } });
      if (second?.success) notify("视觉检测已更新世界模型", "success");
      else if (second) notify(`检测 blue_cube 失败：${second.failure_reason || second.message}`, "error");
    } else if (first) {
      notify(`检测 red_cube 失败：${first.failure_reason || first.message}`, "error");
    }
  };

  const physicsObjects = state?.physics?.objects ?? [];
  const physicsById = new Map(physicsObjects.map((o) => [o.id, o]));
  const toggleLayer = (key: keyof SceneLayers) =>
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="scene-layout">
      <div className="scene-stage">
        <div className="scene-toolbar">
          <div>
            <span className="overlay-title">{viewMode === "three" ? "WORLD MODEL VIEW" : "MUJOCO RENDER"}</span>
            <span className="overlay-sub">
              {viewMode === "three"
                ? "Panda mesh · robot_base frame · units m · drag to orbit · scroll to zoom"
                : "实时 MuJoCo 离屏渲染 · overview 相机 640×480 · 约 3 Hz 刷新"}
            </span>
          </div>
          <div className="scene-toolbar-right">
            <div className="seg">
              <button className={viewMode === "three" ? "active" : ""} onClick={() => setViewMode("three")}>3D 场景</button>
              <button className={viewMode === "mujoco" ? "active" : ""} onClick={() => setViewMode("mujoco")}>MuJoCo 渲染</button>
            </div>
            <div className="seg layer-seg" title="可解释可视化图层">
              {LAYER_LABELS.map((l) => (
                <button
                  key={l.key}
                  className={layers[l.key] ? "active" : ""}
                  onClick={() => toggleLayer(l.key)}
                  title={l.hint}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <span className="badge info">{state?.simulation.state ?? "—"}</span>
            <span className="badge muted">t = {state?.simulation.sim_time.toFixed(2) ?? "—"} s</span>
            <button
              className={`btn ${autoLoop ? "active" : ""}`}
              onClick={() => setAutoLoop((v) => !v)}
              title="连续执行抓取演示：复位 → 抓取 → 放置 → 复位 …（离开 Scene 页自动停止）"
            >
              自动演示: {autoLoop ? "开" : "关"}
            </button>
            <button
              className="btn primary"
              disabled={busy}
              onClick={() => runTask({ instruction: DEMO_INSTRUCTION })}
            >
              {busy ? "执行中…" : "运行抓取演示"}
            </button>
            <button className="btn" disabled={busy || state?.simulation.estopped} onClick={() => simAction("reset", state?.simulation.seed ?? null)}>复位</button>
          </div>
        </div>
        <div className="scene-viewport">
          <div className={`scene-view-layer ${viewMode === "three" ? "" : "hidden"}`}>
            <SceneView state={state} scene={scene} layers={layers} />
          </div>
          {viewMode === "mujoco" && (
            <div className="mujoco-view">
              <img src={api.cameraUrl("overview", "rgb", nonce)} alt="MuJoCo overview render" draggable={false} />
              <div className="mujoco-meta mono">MuJoCo offscreen · overview · sim_t = {state?.simulation.sim_time.toFixed(2) ?? "—"} s</div>
            </div>
          )}
        </div>
        <div className="scene-legend">
          <span><i className="dot robot" /> Panda mesh</span>
          <span><i className="dot red" /> Red cube</span>
          <span><i className="dot blue" /> Blue cube</span>
          <span><i className="dot green" /> Right bin</span>
          <span><i className="dot gray" /> Left bin / obstacle</span>
          {layers.tcpAxes && <span><i className="dot tcp" /> TCP frame</span>}
          {layers.tcpTrail && <span><i className="dot trail" /> Executed TCP trail</span>}
          {layers.visionGhost && <span><i className="dot ghost" /> Vision estimate</span>}
          {autoLoop && <span className="badge info">AUTO DEMO</span>}
        </div>
      </div>
      <aside className="scene-side">
        <Card title="Scene Objects" subtitle="Beliefs from vision pipeline (not ground truth)">
          {!busy && (
            <div className="hint" style={{ marginTop: 0, marginBottom: 10 }}>
              当前机器人处于空闲保持（home 位姿），不会自动运动。点击「运行抓取演示」或开启「自动演示」循环；也可切换到「MuJoCo 渲染」查看与仿真器一致的真实渲染画面。
            </div>
          )}
          {objects.length === 0 ? (
            <div className="empty">
              世界模型为空。点击下方按钮执行视觉检测，或运行任意抓取任务后查看物体。
            </div>
          ) : (
            <div className="object-list">
              {objects.map((o) => (
                <div className={`object-row status-${o.status}`} key={o.id}>
                  <div className="obj-head">
                    <span className={`swatch ${o.color || ""}`} />
                    <b>{o.id}</b>
                    <span className="badge muted">{o.status}</span>
                  </div>
                  <div className="mono tiny">
                    [{o.position.map((v) => v.toFixed(3)).join(", ")}] · conf {o.confidence.toFixed(3)} · {o.source}
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="btn-row">
            <button className="btn primary" onClick={detectAll} disabled={busy}>Detect all objects</button>
          </div>
        </Card>
        <Card title="物理真值 vs 视觉估计" subtitle="3D 渲染使用物理真值；决策只使用视觉估计">
          {physicsObjects.length === 0 ? (
            <div className="empty">暂无物理快照。</div>
          ) : (
            <div className="object-list">
              {physicsObjects.map((p) => {
                const belief = objects.find((o) => o.id === p.id);
                const delta = belief
                  ? Math.hypot(
                      belief.position[0] - p.position[0],
                      belief.position[1] - p.position[1],
                      belief.position[2] - p.position[2],
                    ) * 1000
                  : null;
                return (
                  <div className="object-row" key={p.id}>
                    <div className="obj-head">
                      <span className={`swatch ${p.color || ""}`} />
                      <b>{p.id}</b>
                      <span className="badge muted">physics</span>
                      {belief && <span className="badge info">vision</span>}
                    </div>
                    <div className="mono tiny">
                      truth [{p.position.map((v) => v.toFixed(3)).join(", ")}]
                      {belief && ` · est [${belief.position.map((v) => v.toFixed(3)).join(", ")}]`}
                      {delta !== null && ` · Δ ${delta.toFixed(1)} mm`}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <div className="hint">
            橙色标记（开启「视觉估计」图层）显示视觉估计位置，虚线连到物理真值，两者的差值即感知误差；机器人自身从不读取物理真值做决策。
          </div>
        </Card>
        <Card title="Bins">
          <div className="table-wrap">
            <table className="table compact">
              <thead><tr><th>Bin</th><th>Center (x, y, z)</th><th>Inner half</th></tr></thead>
              <tbody>
                {scene && Object.entries(scene.bins).map(([name, b]) => (
                  <tr key={name}>
                    <td>{name}</td>
                    <td className="mono">[{b.center.map((v) => v.toFixed(2)).join(", ")}]</td>
                    <td className="mono">{b.inner_half.toFixed(3)} m</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="hint">相机：{scene?.cameras.join(" / ") ?? "—"}；方块边长 {scene?.cube_size ?? 0.04} m。</div>
        </Card>
      </aside>
    </div>
  );
}
