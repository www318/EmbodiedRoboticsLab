import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))


@pytest.fixture(scope="session")
def kinematics():
    from simulation.mujoco_backend import MuJoCoKinematics

    return MuJoCoKinematics()


@pytest.fixture(scope="session")
def collision_checker():
    from robotics.planning.collision import CollisionChecker
    from simulation.mujoco_backend import MuJoCoCollisionWorld

    return CollisionChecker(MuJoCoCollisionWorld())


@pytest.fixture(scope="module")
def session():
    from apps.simulator.session import SessionConfig, SimulationSession

    sess = SimulationSession(SessionConfig(record=False, seed=0))
    sess.start()
    yield sess
    sess.close()
