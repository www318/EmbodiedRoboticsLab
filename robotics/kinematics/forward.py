"""Forward kinematics helper over any ``KinematicsModel``."""

from __future__ import annotations

import numpy as np

from robotics.core.interfaces import KinematicsModel
from robotics.core.types import Pose


def forward_kinematics(model: KinematicsModel, q: np.ndarray) -> Pose:
    return model.forward(np.asarray(q, dtype=np.float64).reshape(-1))
