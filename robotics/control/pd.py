"""PD controller (vectorised over joints or scalar)."""

from __future__ import annotations

from dataclasses import dataclass

import numpy as np


@dataclass
class PDController:
    kp: np.ndarray
    kd: np.ndarray
    output_limit: np.ndarray | None = None

    def __post_init__(self) -> None:
        self.kp = np.asarray(self.kp, dtype=np.float64)
        self.kd = np.asarray(self.kd, dtype=np.float64)
        if self.output_limit is not None:
            self.output_limit = np.asarray(self.output_limit, dtype=np.float64)

    def compute(self, error: np.ndarray, error_rate: np.ndarray) -> np.ndarray:
        e = np.asarray(error, dtype=np.float64)
        ed = np.asarray(error_rate, dtype=np.float64)
        tau = self.kp * e + self.kd * ed
        if self.output_limit is not None:
            tau = np.clip(tau, -self.output_limit, self.output_limit)
        return tau
