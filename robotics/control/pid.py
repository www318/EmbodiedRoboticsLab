"""PID controller with derivative-on-measurement and clamping anti-windup."""

from __future__ import annotations

from dataclasses import dataclass, field


@dataclass
class PIDController:
    kp: float
    ki: float = 0.0
    kd: float = 0.0
    output_limit: tuple[float, float] = (-1e9, 1e9)
    integral_limit: float = 1e9
    dt: float = 0.01
    _integral: float = field(default=0.0, init=False)
    _prev_error: float | None = field(default=None, init=False)

    def reset(self) -> None:
        self._integral = 0.0
        self._prev_error = None

    def compute(self, error: float, dt: float | None = None) -> float:
        step = self.dt if dt is None else float(dt)
        if step <= 0:
            raise ValueError("dt must be positive")
        # Clamp integral before integrating to prevent wind-up
        self._integral = float(
            max(-self.integral_limit, min(self.integral_limit, self._integral + error * step))
        )
        derivative = 0.0 if self._prev_error is None else (error - self._prev_error) / step
        self._prev_error = error
        out = self.kp * error + self.ki * self._integral + self.kd * derivative
        lo, hi = self.output_limit
        return float(max(lo, min(hi, out)))
