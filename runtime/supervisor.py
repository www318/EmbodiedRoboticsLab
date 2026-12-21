"""Safety supervisor: joint limits, velocity/torque checks, watchdog and latching e-stop."""

from __future__ import annotations

from dataclasses import dataclass, field

import numpy as np

from robotics.core.types import ControlCommand, RobotState


@dataclass
class SafetyStatus:
    ok: bool
    reason: str | None = None
    details: dict = field(default_factory=dict)


class SafetySupervisor:
    """Latches a stop on any violation. Once tripped, no new motion commands are dispatched
    until ``reset_stop`` is called explicitly."""

    def __init__(
        self,
        joint_low: np.ndarray,
        joint_high: np.ndarray,
        torque_limit: np.ndarray,
        *,
        position_window: float = 0.15,
        max_velocity: float = 6.0,
        watchdog_timeout: float = 0.25,
    ) -> None:
        self.joint_low = np.asarray(joint_low, dtype=np.float64).reshape(7)
        self.joint_high = np.asarray(joint_high, dtype=np.float64).reshape(7)
        self.torque_limit = np.asarray(torque_limit, dtype=np.float64).reshape(7)
        self.position_window = float(position_window)
        self.max_velocity = float(max_velocity)
        self.watchdog_timeout = float(watchdog_timeout)
        self._estopped = False
        self._reason: str | None = None
        self._last_command_time: float | None = None
        self.stop_count = 0
        self.events: list[dict] = []
        self._on_trip = []

    # ------------------------------------------------------------------ registration
    def on_trip(self, callback) -> None:
        self._on_trip.append(callback)

    # ------------------------------------------------------------------ checks
    @property
    def estopped(self) -> bool:
        return self._estopped

    @property
    def stop_reason(self) -> str | None:
        return self._reason

    def _trip(self, reason: str, timestamp: float, details: dict | None = None) -> SafetyStatus:
        if not self._estopped:
            self._estopped = True
            self._reason = reason
            self.stop_count += 1
            self.events.append({"time": float(timestamp), "reason": reason, "details": details or {}})
            for cb in self._on_trip:
                cb(reason, details or {})
        return SafetyStatus(False, reason, details or {})

    def check_state(self, state: RobotState) -> SafetyStatus:
        q = state.joints.position
        qd = state.joints.velocity
        if not (np.all(np.isfinite(q)) and np.all(np.isfinite(qd))):
            return self._trip("non_finite_state", state.timestamp)
        if np.any(q < self.joint_low - self.position_window) or np.any(q > self.joint_high + self.position_window):
            return self._trip(
                "joint_limit_violation",
                state.timestamp,
                {"q": q.tolist(), "low": self.joint_low.tolist(), "high": self.joint_high.tolist()},
            )
        if float(np.max(np.abs(qd))) > self.max_velocity:
            return self._trip("velocity_limit_violation", state.timestamp, {"max_velocity": float(np.max(np.abs(qd)))})
        return SafetyStatus(True)

    def check_command(self, command: ControlCommand, state: RobotState) -> SafetyStatus:
        if self._estopped:
            return SafetyStatus(False, self._reason or "estopped")
        if command.mode == "torque":
            tau = command.values[:7]
            if not np.all(np.isfinite(tau)):
                return self._trip("non_finite_command", state.timestamp)
            if np.any(np.abs(tau) > self.torque_limit + 1e-6):
                return self._trip("torque_limit_violation", state.timestamp, {"tau": tau.tolist()})
        if command.mode == "position":
            q = command.values[:7]
            if np.any(q < self.joint_low) or np.any(q > self.joint_high):
                return self._trip("position_command_out_of_limits", state.timestamp, {"q_des": q.tolist()})
        return SafetyStatus(True)

    def validate(self, command: ControlCommand, state: RobotState) -> SafetyStatus:
        """Check state and command; latches stop on violation."""
        status = self.check_state(state)
        if not status.ok:
            return status
        status = self.check_command(command, state)
        if status.ok:
            self._last_command_time = state.timestamp
        return status

    def check_watchdog(self, now: float) -> SafetyStatus:
        if self._estopped:
            return SafetyStatus(False, self._reason or "estopped")
        if self._last_command_time is not None and now - self._last_command_time > self.watchdog_timeout:
            return self._trip("watchdog_timeout", now, {"age": now - self._last_command_time})
        return SafetyStatus(True)

    # ------------------------------------------------------------------ control
    def trip(self, reason: str = "manual_stop", timestamp: float = 0.0) -> None:
        self._trip(reason, timestamp)

    def emergency_stop(self, timestamp: float = 0.0, reason: str = "emergency_stop") -> None:
        self._trip(reason, timestamp)

    def reset_stop(self) -> None:
        self._estopped = False
        self._reason = None
        self._last_command_time = None
