import type { ReactNode } from "react";
import type { TraceEvent } from "../types";

export function fmtNum(value: number | null | undefined, digits = 3): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return Number(value).toFixed(digits);
}

export function fmtMs(seconds: number | null | undefined): string {
  if (seconds === null || seconds === undefined || Number.isNaN(seconds)) return "—";
  if (seconds < 1) return `${(seconds * 1000).toFixed(1)} ms`;
  return `${seconds.toFixed(2)} s`;
}

export function shortTime(ts: number | null | undefined): string {
  if (!ts) return "—";
  const d = new Date(ts * 1000);
  return d.toLocaleTimeString("zh-CN", { hour12: false });
}

export function statusTone(status: string | null | undefined): string {
  switch ((status || "").toLowerCase()) {
    case "succeeded":
    case "success":
    case "ok":
    case "running":
      return "good";
    case "failed":
    case "error":
    case "stopped":
    case "estopped":
      return "bad";
    case "paused":
    case "cancelled":
    case "missing":
      return "warn";
    default:
      return "muted";
  }
}

export function Badge({ text, tone }: { text: string; tone?: string }) {
  return <span className={`badge ${tone || statusTone(text)}`}>{text}</span>;
}

export function Card({
  title,
  subtitle,
  actions,
  children,
  className,
}: {
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`card ${className || ""}`}>
      {(title || actions) && (
        <header className="card-head">
          <div>
            {title && <h3>{title}</h3>}
            {subtitle && <p className="card-sub">{subtitle}</p>}
          </div>
          {actions && <div className="card-actions">{actions}</div>}
        </header>
      )}
      <div className="card-body">{children}</div>
    </section>
  );
}

export function KV({ label, value, mono = true }: { label: string; value: ReactNode; mono?: boolean }) {
  return (
    <div className="kv">
      <span className="kv-label">{label}</span>
      <span className={`kv-value ${mono ? "mono" : ""}`}>{value}</span>
    </div>
  );
}

export function describeEvent(ev: TraceEvent): string {
  const d = ev.data || {};
  const parts: string[] = [];
  if (d.success !== undefined) parts.push(`success=${d.success}`);
  if (d.failure_reason) parts.push(`reason=${String(d.failure_reason)}`);
  if (d.skill) parts.push(`skill=${String(d.skill)}`);
  if (d.status) parts.push(`status=${String(d.status)}`);
  if (d.time !== undefined) parts.push(`plan=${fmtMs(Number(d.time))}`);
  if (d.waypoints !== undefined) parts.push(`waypoints=${String(d.waypoints)}`);
  if (d.message) parts.push(String(d.message).slice(0, 80));
  return parts.join(" · ");
}

export function eventTone(ev: TraceEvent): string {
  if (ev.kind === "safety") return "bad";
  if (ev.kind === "task") {
    if (ev.name === "finished" || ev.name === "step_finished") return ev.data?.success ? "good" : ev.data?.failure_reason === "cancelled" ? "warn" : "bad";
    return "info";
  }
  if (ev.kind === "skill") return ev.data?.success ? "good" : "bad";
  return "muted";
}
