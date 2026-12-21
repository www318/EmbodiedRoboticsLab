"""Multi-rate periodic task scheduler driven by simulation time."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass


@dataclass
class ScheduledTask:
    name: str
    period: float
    callback: Callable[[float], None]
    next_time: float = 0.0
    count: int = 0
    total_time: float = 0.0
    max_time: float = 0.0

    @property
    def frequency(self) -> float:
        return 1.0 / self.period if self.period > 0 else float("inf")


@dataclass
class SchedulerStats:
    name: str
    target_hz: float
    calls: int = 0
    mean_ms: float = 0.0
    max_ms: float = 0.0


class MultiRateScheduler:
    """Runs each task whenever simulation time crosses its next due time."""

    def __init__(self) -> None:
        self._tasks: dict[str, ScheduledTask] = {}
        self._order: list[str] = []

    def add(self, name: str, frequency_hz: float, callback: Callable[[float], None], *, start: float = 0.0) -> None:
        if frequency_hz <= 0:
            raise ValueError("frequency must be positive")
        if name in self._tasks:
            raise ValueError(f"task '{name}' already registered")
        period = 1.0 / float(frequency_hz)
        self._tasks[name] = ScheduledTask(name=name, period=period, callback=callback, next_time=float(start) + period)
        self._order.append(name)

    def remove(self, name: str) -> None:
        self._tasks.pop(name, None)
        if name in self._order:
            self._order.remove(name)

    def reset(self, now: float = 0.0) -> None:
        for task in self._tasks.values():
            task.next_time = now + task.period
            task.count = 0
            task.total_time = 0.0
            task.max_time = 0.0

    def run_due(self, now: float) -> list[str]:
        """Execute all tasks due at ``now`` (each at most once per call). Returns executed names."""
        import time

        executed: list[str] = []
        for name in self._order:
            task = self._tasks[name]
            if now + 1e-12 >= task.next_time:
                t0 = time.perf_counter()
                task.callback(now)
                elapsed = time.perf_counter() - t0
                task.count += 1
                task.total_time += elapsed
                task.max_time = max(task.max_time, elapsed)
                executed.append(name)
                # Advance in whole periods; skip missed slots rather than bursting
                while task.next_time <= now + 1e-12:
                    task.next_time += task.period
        return executed

    def stats(self) -> list[SchedulerStats]:
        out = []
        for name in self._order:
            task = self._tasks[name]
            out.append(
                SchedulerStats(
                    name=name,
                    target_hz=task.frequency,
                    calls=task.count,
                    mean_ms=1000.0 * (task.total_time / task.count) if task.count else 0.0,
                    max_ms=1000.0 * task.max_time,
                )
            )
        return out
