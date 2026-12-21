"""Failure recovery policy for the task engine."""

from __future__ import annotations

from dataclasses import dataclass, field


@dataclass
class RecoveryDecision:
    action: str  # "recover" | "abort"
    reason: str
    steps: list[tuple[str, dict]] = field(default_factory=list)
    retry_from: str | None = None


class RecoveryManager:
    """Decides whether a failed skill can be recovered and with which reset sequence.

    Default policy: open the gripper, return home, re-detect the target object, then restart
    the task from the ``approach`` step. Limited to ``max_recoveries`` per task.
    """

    RETRYABLE = frozenset(
        {
            "grasp_failed",
            "object_slipped",
            "object_not_found",
            "grasp_pose_in_collision",
            "planning_failed",
            "ik_failed",
            "tracking_failed",
            "grasp_lost",
            "cartesian_deviation",
            "grasp_unstable",
        }
    )

    def __init__(self, max_recoveries: int = 2, retry_from: str = "approach") -> None:
        self.max_recoveries = int(max_recoveries)
        self.retry_from = retry_from

    def decide(self, failed_skill: str, failure_reason: str | None, attempt: int, target_object: str | None) -> RecoveryDecision:
        if failure_reason not in self.RETRYABLE:
            return RecoveryDecision("abort", f"failure '{failure_reason}' is not recoverable")
        if attempt >= self.max_recoveries:
            return RecoveryDecision("abort", f"recovery budget exhausted ({self.max_recoveries} attempts)")
        if target_object is None:
            return RecoveryDecision("abort", "no target object to recover")
        steps: list[tuple[str, dict]] = [
            ("open_gripper", {"opening": 0.04}),
            ("home", {}),
            ("detect_object", {"object_id": target_object}),
        ]
        return RecoveryDecision(
            "recover",
            f"recover from {failed_skill} failure '{failure_reason}' (attempt {attempt + 1}/{self.max_recoveries})",
            steps=steps,
            retry_from=self.retry_from,
        )
