"""Clock abstractions. Simulation time and wall time are tracked separately."""

from __future__ import annotations

import time
from typing import Protocol


class Clock(Protocol):
    def now(self) -> float:
        """Current time in seconds (simulation or wall time)."""
        ...

    def wall_time(self) -> float:
        """Wall-clock epoch seconds, for tracing only."""
        ...


class WallClock:
    """Monotonic wall clock starting at construction."""

    def __init__(self) -> None:
        self._start = time.monotonic()

    def now(self) -> float:
        return time.monotonic() - self._start

    def wall_time(self) -> float:
        return time.time()


class SimulationClock:
    """Deterministic simulation clock advanced explicitly by the engine."""

    def __init__(self, start: float = 0.0) -> None:
        self._t = float(start)
        self._start_wall = time.time()

    def now(self) -> float:
        return self._t

    def wall_time(self) -> float:
        return time.time()

    def advance(self, dt: float) -> float:
        if dt < 0:
            raise ValueError("simulation clock cannot go backwards")
        self._t += float(dt)
        return self._t

    def set_time(self, t: float) -> None:
        self._t = float(t)

    def reset(self) -> None:
        self._t = 0.0
