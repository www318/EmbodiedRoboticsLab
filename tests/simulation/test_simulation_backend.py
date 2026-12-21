import numpy as np
import pytest

from hardware.drivers.mujoco import MuJoCoCamera, MuJoCoGripper, MuJoCoRobot, check_robot_contract
from hardware.mock.robot import MockCamera, MockRobot
from robotics.core.errors import InterfaceError, SimulationError
from robotics.core.interfaces import REQUIRED_BACKEND_METHODS, REQUIRED_ROBOT_METHODS, validate_backend
from robotics.core.types import ControlCommand
from robotics.geometry.quaternion import quat_to_matrix
from robotics.perception.camera import project
from robotics.perception.pipeline import PerceptionPipeline
from simulation.mujoco_backend import MuJoCoBackend, MuJoCoKinematics
from simulation.mujoco_backend.model import HOME_Q

pytestmark = pytest.mark.sim


@pytest.fixture(scope="module")
def backend():
    b = MuJoCoBackend()
    b.initialize()
    yield b
    b.close()


def test_backend_contract_and_initial_state(backend):
    validate_backend(backend, REQUIRED_BACKEND_METHODS)
    for cap in ("physics", "rgbd_camera", "gripper", "torque_control"):
        assert cap in backend.capabilities()
    backend.reset(seed=None)
    state = backend.get_robot_state()
    assert np.allclose(state.joints.position, HOME_Q, atol=1e-6)
    assert state.gripper.opening == pytest.approx(0.04, abs=1e-4)
    assert state.end_effector_pose is not None
    assert backend.get_time() == 0.0
    assert backend.timestep == pytest.approx(0.002)
    low, high = backend.joint_limits
    assert np.all(low < high)
    # Cubes rest on the table under gravity
    assert backend.body_position("red_cube")[2] == pytest.approx(0.42, abs=0.004)
    assert backend.body_position("blue_cube")[2] == pytest.approx(0.42, abs=0.004)
    contacts = backend.contacts()
    assert any(c["body1"] == "table" and c["body2"] == "red_cube" for c in contacts)


def test_backend_fk_matches_kinematics(backend, kinematics):
    backend.reset(seed=None)
    state = backend.get_robot_state()
    fk = kinematics.forward(state.joints.position)
    assert np.allclose(fk.position, state.end_effector_pose.position, atol=1e-6)
    assert abs(float(np.dot(fk.quaternion, state.end_effector_pose.quaternion))) == pytest.approx(1.0, abs=1e-9)


def test_backend_step_keeps_arm_stable_without_commands(backend):
    backend.reset(seed=None)
    backend.step_n(250)  # 0.5 s of gravity-compensated hold
    state = backend.get_robot_state()
    assert np.allclose(state.joints.position, HOME_Q, atol=0.02)
    assert float(np.max(np.abs(state.joints.velocity))) < 0.1


def test_backend_command_validation_and_gripper(backend):
    backend.reset(seed=None)
    with pytest.raises(SimulationError):
        backend.apply_control(ControlCommand("position", np.zeros(8)))
    with pytest.raises(SimulationError):
        backend.apply_control(ControlCommand("torque", np.zeros(7)))
    # Hold the arm with a valid command while closing the gripper
    tau = backend.data.qfrc_bias[:7].copy()
    cmd = ControlCommand("torque", np.concatenate([tau, [0.0]]))
    for _ in range(200):
        backend.apply_control(cmd)
        backend.step()
    assert backend.get_robot_state().gripper.opening < 0.01
    backend.set_gripper_opening(1.0)
    for _ in range(200):
        backend.apply_control(ControlCommand("torque", np.concatenate([tau, [1.0]])))
        backend.step()
    assert backend.get_robot_state().gripper.opening > 0.035
    with pytest.raises(SimulationError):
        backend.capture_camera("nonexistent")


def test_backend_camera_rgbd_geometry(backend):
    backend.reset(seed=None)
    frame = backend.capture_camera("rgbd")
    assert frame.rgb.shape == (480, 640, 3) and frame.rgb.dtype == np.uint8
    assert frame.depth.shape == (480, 640) and frame.depth.dtype == np.float32
    assert frame.intrinsics.width == 640 and frame.intrinsics.height == 480
    assert np.all(np.isfinite(frame.depth))
    assert frame.depth.min() > 0.3 and frame.depth.max() < 4.0
    # Depth at the projected top-face centre of the red cube matches the geometric distance
    top_center = np.array([0.50, 0.08, 0.44])
    R = quat_to_matrix(frame.camera_pose.quaternion)
    p_opt = (top_center - frame.camera_pose.position) @ R
    px = project(p_opt[None, :], frame.intrinsics)[0]
    u, v = int(round(px[0])), int(round(px[1]))
    assert 0 <= u < 640 and 0 <= v < 480
    assert frame.depth[v, u] == pytest.approx(float(p_opt[2]), abs=0.008)
    # Vision localisation accuracy
    result = PerceptionPipeline().process(frame)
    got = {o.object_id: o for o in result.objects}
    assert set(got) == {"red_cube", "blue_cube"}
    for oid in ("red_cube", "blue_cube"):
        err = np.linalg.norm(got[oid].position - backend.body_position(oid))
        assert err < 0.008, f"{oid} localization error {err:.4f} m"
        assert got[oid].source == "vision"


def test_backend_reset_determinism_and_randomization(backend):
    backend.reset(seed=None)
    fixed = backend.layout.cube_positions
    assert np.allclose(fixed["red_cube"][:2], [0.50, 0.08], atol=1e-9)
    assert np.allclose(fixed["blue_cube"][:2], [0.46, -0.10], atol=1e-9)

    backend.reset(seed=11)
    pos_a = {k: backend.body_position(k).copy() for k in ("red_cube", "blue_cube")}
    layout_a = {k: v.copy() for k, v in backend.layout.cube_positions.items()}
    assert not np.allclose(layout_a["red_cube"], fixed["red_cube"])
    backend.step_n(100)
    backend.reset(seed=11)
    pos_b = {k: backend.body_position(k).copy() for k in ("red_cube", "blue_cube")}
    assert np.allclose(pos_a["red_cube"], pos_b["red_cube"], atol=1e-9)
    assert np.allclose(pos_a["blue_cube"], pos_b["blue_cube"], atol=1e-9)
    assert np.linalg.norm(layout_a["red_cube"][:2] - layout_a["blue_cube"][:2]) > 0.08
    backend.reset(seed=12)
    assert not np.allclose(backend.layout.cube_positions["red_cube"], layout_a["red_cube"])


def test_backend_obstacle_flag_and_camera_pose(backend):
    b2 = MuJoCoBackend(obstacle=False)
    b2.initialize()
    try:
        b2.reset(seed=None)
        assert b2.body_position("obstacle")[2] < -1.0
    finally:
        b2.close()
    backend.reset(seed=None)
    pose = backend.camera_pose("rgbd")
    assert np.allclose(pose.position, [1.02, 0.0, 1.02])
    assert backend.index.camera_ids["overview"] >= 0
    ov = backend.capture_camera("overview")
    assert ov.rgb.shape == (480, 640, 3)


def test_hal_adapters_contract_and_behaviour(backend):
    kinematics = MuJoCoKinematics()
    robot = MuJoCoRobot(backend, kinematics)
    gripper = MuJoCoGripper(backend)
    camera = MuJoCoCamera(backend, "rgbd")
    validate_backend(robot, REQUIRED_ROBOT_METHODS)
    check_robot_contract(robot)
    backend.reset(seed=None)
    state = robot.read_state()
    assert state.gripper.opening == pytest.approx(0.04, abs=1e-3)
    # torque command passthrough (hold pose with gravity compensation)
    tau = kinematics.gravity(HOME_Q)
    hold = lambda g: ControlCommand("torque", np.concatenate([tau, [g]]))  # noqa: E731
    robot.write_command(hold(0.0))
    with pytest.raises(InterfaceError):
        robot.write_command(ControlCommand("position", np.zeros(8)))
    gripper.close()
    for _ in range(200):
        robot.write_command(hold(0.0))
        backend.step()
    assert gripper.read_state().opening < 0.01
    gripper.open()
    for _ in range(200):
        robot.write_command(hold(1.0))
        backend.step()
    assert gripper.read_state().opening > 0.035
    with pytest.raises(InterfaceError):
        gripper.set_opening(0.5)
    frame = camera.capture()
    assert frame.camera_id == "rgbd" and frame.rgb.shape == (480, 640, 3)
    # robot.stop() brakes and blocks further commands until cleared
    robot.stop()
    assert robot.is_stopped
    with pytest.raises(InterfaceError):
        robot.write_command(ControlCommand("torque", np.zeros(8)))
    robot.clear_stop()
    robot.write_command(hold(1.0))


def test_mock_hardware_contracts():
    mock = MockRobot()
    validate_backend(mock, REQUIRED_ROBOT_METHODS)
    cmd = ControlCommand("position", np.concatenate([np.zeros(7), [0.5]]))
    mock.write_command(cmd)
    state = mock.read_state()
    assert state.joints.position.shape == (7,)
    assert state.gripper.opening == pytest.approx(0.02)
    mock.write_command(ControlCommand("velocity", np.concatenate([np.ones(7), [1.0]])))
    assert np.allclose(mock.read_state().joints.position, 0.01)
    mock.stop()
    with pytest.raises(InterfaceError):
        mock.write_command(cmd)
    with pytest.raises(InterfaceError):
        mock.write_command(ControlCommand("torque", np.zeros(3)))
    cam = MockCamera()
    frame = cam.capture()
    assert frame.rgb.shape == (120, 160, 3) and frame.depth.shape == (120, 160)
    assert "rgbd_camera" in cam.capabilities()
