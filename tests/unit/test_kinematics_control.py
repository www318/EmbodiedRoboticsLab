import numpy as np
import pytest

from robotics.control.joint_controller import JointController
from robotics.control.pd import PDController
from robotics.control.pid import PIDController
from robotics.core.errors import JointLimitError
from robotics.core.types import GripperState, JointState, Pose, RobotState
from robotics.geometry import quaternion as qq
from robotics.geometry.rotation import so3_log
from robotics.kinematics.forward import forward_kinematics
from robotics.kinematics.inverse import solve_ik, solve_ik_multistart
from robotics.kinematics.jacobian import jacobian_condition, numerical_jacobian, pose_error
from simulation.mujoco_backend.model import HOME_Q, TOP_DOWN_QUAT


def test_fk_jacobian_consistency(kinematics):
    q = HOME_Q + np.array([0.2, -0.1, 0.15, 0.2, -0.1, 0.1, 0.3])
    J = kinematics.jacobian(q)
    J_num = numerical_jacobian(kinematics, q, eps=1e-6)
    assert J.shape == (6, 7)
    assert np.allclose(J[:3], J_num[:3], atol=1e-5)
    assert np.allclose(J[3:], J_num[3:], atol=1e-5)
    sigma_min, cond = jacobian_condition(J)
    assert sigma_min > 0
    assert cond < 1000


def test_fk_matches_pose_error_zero(kinematics):
    pose = forward_kinematics(kinematics, HOME_Q)
    assert pose.frame_id == "robot_base"
    assert np.linalg.norm(pose_error(pose, pose)) < 1e-9


@pytest.mark.parametrize(
    "position",
    [(0.50, 0.08, 0.60), (0.50, 0.08, 0.42), (0.55, -0.30, 0.52), (0.46, -0.10, 0.44), (0.55, 0.30, 0.52)],
)
def test_ik_converges_to_required_poses(kinematics, position):
    target = Pose(np.array(position), TOP_DOWN_QUAT)
    res = solve_ik(kinematics, target, HOME_Q)
    assert res.success, res.message
    assert res.position_error <= 1e-4
    assert res.orientation_error <= 5e-3
    err = pose_error(target, kinematics.forward(res.q))
    assert np.linalg.norm(err[:3]) <= 1e-4
    assert np.linalg.norm(err[3:]) <= 5e-3
    assert np.all(res.q >= kinematics.joint_low + 0.0)
    assert np.all(res.q <= kinematics.joint_high + 0.0)


def test_ik_rejects_unreachable_pose(kinematics):
    target = Pose(np.array([2.0, 0.0, 1.0]), TOP_DOWN_QUAT)
    res = solve_ik(kinematics, target, HOME_Q, max_iterations=80)
    assert not res.success
    assert "did not converge" in res.message
    assert res.position_error > 0.05
    assert np.all(res.q >= kinematics.joint_low)
    assert np.all(res.q <= kinematics.joint_high)


def test_ik_handles_arbitrary_orientation(kinematics):
    target_pose = kinematics.forward(HOME_Q)
    target_pose.position = target_pose.position + np.array([0.15, 0.1, -0.1])
    target_pose.quaternion = qq.multiply(qq.from_euler(0.2, -0.3, 0.1), target_pose.quaternion)
    res = solve_ik_multistart(kinematics, target_pose, HOME_Q, num_restarts=4)
    assert res.success
    cur = kinematics.forward(res.q)
    assert np.linalg.norm(cur.position - target_pose.position) < 1e-3
    assert np.linalg.norm(so3_log(qq.quat_to_matrix(target_pose.quaternion) @ qq.quat_to_matrix(cur.quaternion).T)) < 5e-3


def test_dynamics_consistency(kinematics):
    q = HOME_Q + 0.1
    M = kinematics.mass_matrix(q)
    assert M.shape == (7, 7)
    assert np.allclose(M, M.T, atol=1e-8)
    assert np.all(np.linalg.eigvalsh(M) > 0)
    g = kinematics.gravity(q)
    assert np.allclose(kinematics.inverse_dynamics(q, np.zeros(7), np.zeros(7)), g, atol=1e-6)
    tau_acc = kinematics.inverse_dynamics(q, np.zeros(7), np.array([1.0, 0, 0, 0, 0, 0, 0]))
    assert np.allclose(tau_acc - g, M[:, 0], atol=1e-6)


def test_pd_and_pid_controllers():
    pd = PDController(kp=np.array([10.0, 20.0]), kd=np.array([1.0, 2.0]), output_limit=np.array([5.0, 5.0]))
    tau = pd.compute(np.array([1.0, 1.0]), np.array([0.0, 0.0]))
    assert np.allclose(tau, [5.0, 5.0])
    assert np.allclose(pd.compute(np.array([0.1, 0.2]), np.array([0.0, 0.0])), [1.0, 4.0])

    pid = PIDController(kp=2.0, ki=1.0, kd=0.5, output_limit=(-10, 10), integral_limit=5.0, dt=0.1)
    out1 = pid.compute(1.0)
    out2 = pid.compute(1.0)
    assert out1 == pytest.approx(2.0 + 0.1)  # integral updated before output
    assert out2 == pytest.approx(2.0 + 0.2)
    pid.reset()
    assert pid.compute(0.0) == 0.0
    pid_sat = PIDController(kp=0.0, ki=100.0, integral_limit=0.5, output_limit=(-1, 1), dt=1.0)
    for _ in range(10):
        assert pid_sat.compute(1.0) == pytest.approx(1.0)


def test_joint_controller_structure(kinematics):
    controller = JointController(kinematics)
    state = RobotState(
        timestamp=0.0,
        joints=JointState(HOME_Q + 0.1, np.zeros(7), np.zeros(7)),
        gripper=GripperState(opening=0.04),
    )
    cmd = controller.compute(state, HOME_Q)
    assert cmd.mode == "torque"
    assert cmd.values.shape == (8,)
    expected = controller.kp * (-0.1) + kinematics.gravity(HOME_Q + 0.1)
    assert np.allclose(cmd.values[:7], np.clip(expected, -controller.torque_limit, controller.torque_limit), atol=1e-6)
    assert np.allclose(controller.last_error, -0.1)
    with pytest.raises(JointLimitError):
        controller.compute(state, np.full(7, np.nan))
    # Target beyond limits gets clamped (and flagged)
    far = kinematics.joint_high + 1.0
    cmd2 = controller.compute(state, far)
    assert controller.saturated
    assert np.all(np.isfinite(cmd2.values[:7]))
    controller.set_gripper_target(0.5)
    cmd3 = controller.compute(state, HOME_Q)
    assert cmd3.values[7] == pytest.approx(0.5)
