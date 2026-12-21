"""Bi-directional RRT-Connect motion planning."""

from __future__ import annotations

import time
from collections.abc import Callable

import numpy as np

from robotics.planning.rrt import PlannerConfig, PlanResult, Tree, shortcut_path, steer


def rrt_connect(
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
    """RRT-Connect (Kuffner & LaValle) with shortcut smoothing."""
    cfg = config or PlannerConfig()
    t0 = time.perf_counter()
    rng = np.random.default_rng(cfg.seed)
    start = np.asarray(start, dtype=np.float64)
    goal = np.asarray(goal, dtype=np.float64)
    if not is_state_valid(start):
        return PlanResult(False, iterations=0, time=time.perf_counter() - t0, message="start state is in collision")
    if not is_state_valid(goal):
        return PlanResult(False, iterations=0, time=time.perf_counter() - t0, message="goal state is in collision")

    tree_start, tree_goal = Tree(start), Tree(goal)

    def timed_out() -> bool:
        return time.perf_counter() - t0 > cfg.timeout

    def extend(tree: Tree, q_target: np.ndarray) -> int | None:
        idx = tree.nearest_index(q_target)
        q_new = steer(tree.nodes[idx], q_target, cfg.step_size)
        if not np.all((q_new >= low) & (q_new <= high)):
            return None
        if np.allclose(tree.nodes[idx], q_new, atol=1e-12):
            return None
        if not is_edge_valid(tree.nodes[idx], q_new):
            return None
        return tree.add(q_new, idx)

    def connect(tree: Tree, q_target: np.ndarray) -> tuple[int | None, bool]:
        last: int | None = None
        for _ in range(1000):
            new_idx = extend(tree, q_target)
            if new_idx is None:
                return last, False
            last = new_idx
            if float(np.linalg.norm(tree.nodes[new_idx] - q_target)) < 1e-9:
                return new_idx, True
        return last, False

    for it in range(1, cfg.max_iterations + 1):
        if cancel_event is not None and cancel_event.is_set():
            return PlanResult(False, iterations=it, time=time.perf_counter() - t0, message="planning cancelled")
        if timed_out():
            return PlanResult(False, iterations=it, time=time.perf_counter() - t0, message="planning timed out")

        q_rand = rng.uniform(low, high)
        growing, other = (tree_start, tree_goal) if it % 2 == 1 else (tree_goal, tree_start)
        new_idx = extend(growing, q_rand)
        if new_idx is not None:
            q_new = growing.nodes[new_idx]
            other_idx, reached = connect(other, q_new)
            if reached:
                if growing is tree_start:
                    path_start = tree_start.trace(new_idx)
                    path_goal = tree_goal.trace(other_idx)  # goal -> q_new
                    path = path_start + list(reversed(path_goal))[1:]
                else:
                    path_start = tree_start.trace(other_idx)  # start -> q_new
                    path_goal = tree_goal.trace(new_idx)
                    path = path_start + list(reversed(path_goal))[1:]
                path[0] = start.copy()
                path[-1] = goal.copy()
                if cfg.simplify:
                    path = shortcut_path(path, is_edge_valid, rng, cfg.shortcut_iterations)
                return PlanResult(
                    True,
                    path=path,
                    iterations=it,
                    time=time.perf_counter() - t0,
                    message="connected",
                    tree_nodes=len(tree_start) + len(tree_goal),
                )

    return PlanResult(False, iterations=cfg.max_iterations, time=time.perf_counter() - t0,
                      message="max iterations reached", tree_nodes=len(tree_start) + len(tree_goal))
