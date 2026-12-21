"""Single-tree RRT (reference implementation) and shared tree helpers."""

from __future__ import annotations

import time
from collections.abc import Callable
from dataclasses import dataclass, field

import numpy as np


@dataclass
class PlannerConfig:
    step_size: float = 0.25  # max joint-space step (radians, Euclidean)
    max_iterations: int = 1500
    goal_bias: float = 0.1
    timeout: float = 5.0
    collision_resolution: float = 0.05  # rad per collision sample along an edge
    shortcut_iterations: int = 80
    simplify: bool = True
    seed: int = 0


@dataclass
class PlanResult:
    success: bool
    path: list[np.ndarray] = field(default_factory=list)
    iterations: int = 0
    time: float = 0.0
    message: str = ""
    tree_nodes: int = 0


class Tree:
    """Simple kinematic tree stored as growable arrays."""

    def __init__(self, root: np.ndarray) -> None:
        self.nodes: list[np.ndarray] = [np.asarray(root, dtype=np.float64).copy()]
        self.parents: list[int] = [-1]

    def __len__(self) -> int:
        return len(self.nodes)

    def add(self, q: np.ndarray, parent: int) -> int:
        self.nodes.append(np.asarray(q, dtype=np.float64).copy())
        self.parents.append(int(parent))
        return len(self.nodes) - 1

    def nearest_index(self, q: np.ndarray) -> int:
        arr = np.asarray(self.nodes)
        d = np.linalg.norm(arr - q, axis=1)
        return int(np.argmin(d))

    def trace(self, index: int) -> list[np.ndarray]:
        chain = []
        cur = index
        while cur != -1:
            chain.append(self.nodes[cur])
            cur = self.parents[cur]
        chain.reverse()
        return chain


def steer(q_from: np.ndarray, q_to: np.ndarray, step_size: float) -> np.ndarray:
    delta = q_to - q_from
    dist = float(np.linalg.norm(delta))
    if dist <= step_size or dist < 1e-12:
        return q_to.copy()
    return q_from + delta * (step_size / dist)


def shortcut_path(
    path: list[np.ndarray],
    edge_valid: Callable[[np.ndarray, np.ndarray], bool],
    rng: np.random.Generator,
    iterations: int,
) -> list[np.ndarray]:
    """Randomised shortcut smoothing while preserving collision validity."""
    pts = [p.copy() for p in path]
    if len(pts) <= 2:
        return pts
    for _ in range(int(iterations)):
        n = len(pts)
        if n <= 2:
            break
        i = int(rng.integers(0, n - 2))
        j = int(rng.integers(i + 2, n))
        if edge_valid(pts[i], pts[j]):
            pts = pts[: i + 1] + pts[j:]
    # Deterministic greedy pass
    out = [pts[0]]
    idx = 0
    while idx < len(pts) - 1:
        far = idx + 1
        for j in range(len(pts) - 1, idx + 1, -1):
            if edge_valid(pts[idx], pts[j]):
                far = j
                break
        out.append(pts[far])
        idx = far
    return out


def rrt(
    start: np.ndarray,
    goal: np.ndarray,
    low: np.ndarray,
    high: np.ndarray,
    *,
    is_state_valid: Callable[[np.ndarray], bool],
    is_edge_valid: Callable[[np.ndarray, np.ndarray], bool],
    config: PlannerConfig | None = None,
    cancel_event=None,
) -> PlanResult:
    cfg = config or PlannerConfig()
    t0 = time.perf_counter()
    rng = np.random.default_rng(cfg.seed)
    start = np.asarray(start, dtype=np.float64)
    goal = np.asarray(goal, dtype=np.float64)
    if not is_state_valid(start):
        return PlanResult(False, iterations=0, time=time.perf_counter() - t0, message="start state is in collision")
    if not is_state_valid(goal):
        return PlanResult(False, iterations=0, time=time.perf_counter() - t0, message="goal state is in collision")
    tree = Tree(start)
    for it in range(1, cfg.max_iterations + 1):
        if cancel_event is not None and cancel_event.is_set():
            return PlanResult(False, iterations=it, time=time.perf_counter() - t0, message="planning cancelled")
        if time.perf_counter() - t0 > cfg.timeout:
            return PlanResult(False, iterations=it, time=time.perf_counter() - t0, message="planning timed out")
        if rng.random() < cfg.goal_bias:
            q_rand = goal
        else:
            q_rand = rng.uniform(low, high)
        near_idx = tree.nearest_index(q_rand)
        q_new = steer(tree.nodes[near_idx], q_rand, cfg.step_size)
        if not np.all((q_new >= low) & (q_new <= high)):
            continue
        if is_edge_valid(tree.nodes[near_idx], q_new):
            new_idx = tree.add(q_new, near_idx)
            if float(np.linalg.norm(q_new - goal)) < 1e-6:
                path = tree.trace(new_idx)
                if cfg.simplify:
                    path = shortcut_path(path, is_edge_valid, rng, cfg.shortcut_iterations)
                return PlanResult(True, path=path, iterations=it, time=time.perf_counter() - t0,
                                  message="connected", tree_nodes=len(tree))
    return PlanResult(False, iterations=cfg.max_iterations, time=time.perf_counter() - t0,
                      message="max iterations reached", tree_nodes=len(tree))
