"""Thread-safe publish/subscribe event bus for runtime events and tracing."""

from __future__ import annotations

import threading
from collections import deque
from collections.abc import Callable

from robotics.core.types import TraceEvent


class EventBus:
    def __init__(self, history_limit: int = 20000) -> None:
        self._lock = threading.RLock()
        self._subscribers: dict[str, list[Callable[[TraceEvent], None]]] = {}
        self._history: deque[TraceEvent] = deque(maxlen=history_limit)
        self._event_id = 0

    def subscribe(self, topic: str, handler: Callable[[TraceEvent], None]) -> None:
        with self._lock:
            self._subscribers.setdefault(topic, []).append(handler)

    def unsubscribe(self, topic: str, handler: Callable[[TraceEvent], None]) -> None:
        with self._lock:
            handlers = self._subscribers.get(topic, [])
            if handler in handlers:
                handlers.remove(handler)

    def publish(self, event: TraceEvent) -> TraceEvent:
        with self._lock:
            self._event_id += 1
            event.event_id = self._event_id
            self._history.append(event)
            handlers = list(self._subscribers.get("*", []))
            handlers += list(self._subscribers.get(event.kind, []))
            handlers += list(self._subscribers.get(f"{event.kind}.{event.name}", []))
        for handler in handlers:
            handler(event)
        return event

    def history(self, kind: str | None = None, name: str | None = None) -> list[TraceEvent]:
        with self._lock:
            events = list(self._history)
        if kind is not None:
            events = [e for e in events if e.kind == kind]
        if name is not None:
            events = [e for e in events if e.name == name]
        return events

    def clear(self) -> None:
        with self._lock:
            self._history.clear()
