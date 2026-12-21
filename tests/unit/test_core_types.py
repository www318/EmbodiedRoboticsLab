import numpy as np
import pytest

from robotics.core.clock import SimulationClock, WallClock
from robotics.core.errors import ERLException
from robotics.core.interfaces import (
    REQUIRED_BACKEND_METHODS,
    REQUIRED_ROBOT_METHODS,
    require_capability,
    validate_backend,
)
from robotics.core.types import (
    CameraIntrinsics,
    ControlCommand,
    JointState,
    ObjectState,
    Pose,
    TaskResult,
    TraceEvent,
    Trajectory,
    Transform,
)


def test_pose_normalizes_quaternion_and_validates():
    pose = Pose([1, 2, 3], [2, 0, 0, 0], "base", 0.5)
    assert np.isclose(np.linalg.norm(pose.quaternion), 1.0)
    assert pose.position.tolist() == [1.0, 2.0, 3.0]
    with pytest.raises(ValueError):
        Pose([1, 2], [1, 0, 0, 0])
    with pytest.raises(ValueError):
        Pose([1, 2, 3], [0, 0, 0, 0])
    with pytest.raises(ValueError):
        Pose([np.nan, 0, 0], [1, 0, 0, 0])


def test_joint_state_length_validation():
    js = JointState([0.1] * 7, [0.0] * 7, [0.0] * 7, 0.25, names=("j1",))
    assert js.position.shape == (7,)
    with pytest.raises(ValueError):
        JointState([0.0] * 7, [0.0] * 6, [0.0] * 7)


def test_control_command_rejects_nan_and_unknown_mode():
    cmd = ControlCommand("torque", [0.0] * 8, 1.0)
    assert cmd.values.shape == (8,)
    with pytest.raises(ValueError):
        ControlCommand("torque", [np.nan] + [0.0] * 7)
    with pytest.raises(ValueError):
        ControlCommand("invalid", [0.0] * 8)


def test_object_state_confidence_clamped():
    obj = ObjectState("red_cube", "cube", [0.5, 0.0, 0.42], color="red", confidence=1.7)
    assert obj.confidence == 1.0
    assert obj.source == "unknown"


def test_transform_and_pose_consistency():
    q = np.array([np.cos(0.3), 0.0, 0.0, np.sin(0.3)])
    t = Transform("world", "child", [1.0, -1.0, 0.5], q)
    T = t.matrix()
    p = np.array([0.2, 0.3, -0.1])
    expected = T[:3, :3] @ p + T[:3, 3]
    assert np.allclose(t.apply(p), expected)
    assert np.allclose(T @ np.append(p, 1.0), np.append(expected, 1.0))


def test_trajectory_sample_boundaries():
    traj = Trajectory(times=[0.0, 1.0], positions=np.zeros((2, 2)), velocities=np.zeros((2, 2)))
    assert traj.duration == 1.0
    p, v = traj.sample(0.5)
    assert np.allclose(p, 0.0)
    p, v = traj.sample(2.0)
    assert np.allclose(p, 0.0)
    with pytest.raises(ValueError):
        Trajectory(times=[0.0, 1.0], positions=np.zeros((3, 2)), velocities=np.zeros((3, 2)))
    with pytest.raises(ValueError):
        Trajectory(times=[0.0, 1.0], positions=np.zeros((2, 2)), velocities=np.zeros((2, 3)))


def test_task_result_duration_and_trace_event_json():
    tr = TaskResult("r1", "succeeded", True, started_at=2.0, finished_at=5.5)
    assert tr.duration == 3.5
    ev = TraceEvent(0.5, 100.0, "task", "started", "run1", {"pos": np.array([1.0, 2.0])})
    d = ev.to_dict()
    assert d["data"]["pos"] == [1.0, 2.0]
    assert d["kind"] == "task"


def test_camera_intrinsics_from_fov():
    intr = CameraIntrinsics.from_fov(640, 480, 50.0)
    assert intr.cx == 320.0 and intr.cy == 240.0
    assert np.isclose(intr.fy, 0.5 * 480 / np.tan(np.deg2rad(25.0)))
    K = intr.matrix()
    assert K.shape == (3, 3)


def test_clocks():
    sim = SimulationClock()
    assert sim.now() == 0.0
    assert sim.advance(0.25) == 0.25
    with pytest.raises(ValueError):
        sim.advance(-1.0)
    sim.reset()
    assert sim.now() == 0.0
    wall = WallClock()
    assert wall.now() >= 0.0
    assert wall.wall_time() > 0


def test_error_hierarchy_and_interfaces():
    err = ERLException("boom", code="E_BOOM", details={"x": 1})
    assert err.to_dict() == {"code": "E_BOOM", "message": "boom", "details": {"x": 1}}

    class Broken:
        pass

    with pytest.raises(ERLException) as info:
        validate_backend(Broken(), REQUIRED_ROBOT_METHODS)
    assert info.value.code == "INTERFACE_MISMATCH"

    class NoCap:
        def capabilities(self):
            return frozenset({"physics"})

    with pytest.raises(ERLException) as info:
        require_capability(NoCap(), "gripper")
    assert info.value.code == "CAPABILITY_MISSING"
    assert "simulation" not in " ".join(REQUIRED_BACKEND_METHODS)
