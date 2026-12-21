import numpy as np
import pytest

from robotics.core.errors import TransformLookupError
from robotics.core.types import Transform
from robotics.geometry import quaternion as q
from robotics.geometry.rotation import (
    axis_angle_to_matrix,
    euler_to_matrix,
    matrix_to_euler,
    rotation_error,
    skew,
    so3_exp,
    so3_log,
)
from robotics.geometry.se3 import SE3
from robotics.geometry.transform_tree import TransformTree


def test_skew_matches_cross_product():
    a, b = np.array([0.3, -1.2, 2.0]), np.array([1.0, 0.5, -0.7])
    assert np.allclose(skew(a) @ b, np.cross(a, b))
    assert np.allclose(skew(a).T, -skew(a))


@pytest.mark.parametrize(
    "axis,angle",
    [([0, 0, 1], 0.5), ([1, 0, 0], np.pi / 2), ([1, 2, 3], 2.1), ([0, 1, 0], -1.3)],
)
def test_so3_exp_log_roundtrip(axis, angle):
    R = axis_angle_to_matrix(np.array(axis, dtype=float), angle)
    assert np.allclose(R.T @ R, np.eye(3), atol=1e-12)
    assert np.isclose(np.linalg.det(R), 1.0)
    w = so3_log(R)
    assert np.allclose(so3_exp(w), R, atol=1e-10)


def test_euler_roundtrip():
    for angles in [(0.2, -0.4, 1.1), (-1.0, 0.3, -2.0), (0.0, 0.0, 0.0)]:
        R = euler_to_matrix(*angles)
        assert np.allclose(euler_to_matrix(*matrix_to_euler(R)), R, atol=1e-10)


def test_rotation_error_zero_and_known():
    R = euler_to_matrix(0.3, -0.2, 0.8)
    assert np.allclose(rotation_error(R, R), 0.0, atol=1e-9)
    R_target = so3_exp(np.array([0.0, 0.0, 0.4])) @ R
    err = rotation_error(R_target, R)
    assert np.allclose(err, [0.0, 0.0, 0.4], atol=1e-9)


def test_quaternion_matrix_roundtrip_and_rotate():
    R = euler_to_matrix(0.4, -0.7, 1.2)
    qq = q.quat_from_matrix(R)
    assert np.isclose(np.linalg.norm(qq), 1.0)
    assert np.allclose(q.quat_to_matrix(qq), R, atol=1e-10)
    v = np.array([1.0, -2.0, 0.5])
    assert np.allclose(q.quat_rotate(qq, v), R @ v, atol=1e-10)
    assert np.allclose(q.quat_to_matrix(q.conjugate(qq)), R.T, atol=1e-10)


def test_quaternion_multiply_and_slerp():
    qa = q.from_axis_angle([0, 0, 1], 0.3)
    qb = q.from_axis_angle([0, 1, 0], 0.9)
    assert np.allclose(q.quat_to_matrix(q.multiply(qa, qb)), q.quat_to_matrix(qa) @ q.quat_to_matrix(qb))
    qm = q.slerp(q.unit_wxyz(), qa, 0.5)
    assert np.allclose(q.to_euler(qm)[2], 0.15, atol=1e-9)
    assert q.angular_distance(q.unit_wxyz(), q.unit_wxyz()) == pytest.approx(0.0, abs=1e-9)


def test_se3_compose_inverse_apply():
    A = SE3(so3_exp(np.array([0.1, -0.2, 0.3])), np.array([0.5, 0.1, -0.4]))
    B = SE3(so3_exp(np.array([-0.4, 0.1, 0.2])), np.array([0.0, 0.3, 1.0]))
    AB = A @ B
    assert np.allclose(AB.matrix(), A.matrix() @ B.matrix(), atol=1e-12)
    assert np.allclose((AB.inverse() @ AB).matrix(), np.eye(4), atol=1e-12)
    p = np.array([1.0, 2.0, 3.0])
    assert np.allclose(AB.apply(p), A.matrix()[:3, :3] @ (B.rotation @ p + B.translation) + A.translation)


def test_se3_exp_log_roundtrip():
    twist = np.array([0.3, -0.5, 0.2, 0.4, 0.1, -0.2])
    T = SE3.exp(twist)
    assert np.allclose(SE3.exp(T.log()).matrix(), T.matrix(), atol=1e-9)
    # small twist branch
    small = np.array([1e-10, 0, 0, 0.1, 0.2, 0.3])
    T_small = SE3.exp(small)
    assert np.allclose(T_small.translation, [0.1, 0.2, 0.3])
    assert np.allclose(T_small.log(), small, atol=1e-10)


def test_transform_apply():
    R = euler_to_matrix(0.1, 0.2, 0.3)
    qq = q.quat_from_matrix(R)
    t = Transform("world", "camera", np.array([1.0, 2.0, 3.0]), qq)
    p = np.array([0.1, -0.2, 0.4])
    assert np.allclose(t.apply(p), R @ p + t.position)
    assert np.allclose(t.matrix() @ np.append(p, 1.0), np.append(R @ p + t.position, 1.0))


def test_transform_tree_chain_and_inverse():
    tree = TransformTree(root="world")
    tree.add_frame("world", "robot_base", position=[0.0, 0.0, 0.4])
    tree.add_frame("robot_base", "camera", position=[0.5, 0.0, 0.5], quaternion=q.from_euler(0, 0.3, 0))
    tree.add_frame("camera", "camera_optical", quaternion=q.from_euler(-np.pi / 2, 0, -np.pi / 2))

    T_world_cam = tree.lookup("world", "camera")
    T_base_cam = tree.lookup("robot_base", "camera")
    assert np.allclose(T_world_cam.position, [0.5, 0.0, 0.9])
    assert np.allclose(T_base_cam.position, [0.5, 0.0, 0.5])

    point_cam = np.array([0.2, 0.1, 0.7])
    in_base = tree.lookup("robot_base", "camera").apply(point_cam)
    in_world = tree.lookup("world", "camera").apply(point_cam)
    assert np.allclose(in_world, in_base + np.array([0.0, 0.0, 0.4]), atol=1e-12)

    # inverse lookup consistency
    back = tree.lookup("camera", "world").apply(in_world)
    assert np.allclose(back, point_cam, atol=1e-12)

    # identity and sibling lookups
    assert np.allclose(tree.lookup("camera", "camera").matrix(), np.eye(4))
    T_optical_base = tree.lookup("camera_optical", "robot_base")
    p_base = np.array([0.4, 0.1, 0.3])
    p_opt = T_optical_base.apply(p_base)
    assert np.allclose(tree.lookup("robot_base", "camera_optical").apply(p_opt), p_base, atol=1e-12)


def test_transform_tree_errors_and_updates():
    tree = TransformTree()
    with pytest.raises(TransformLookupError):
        tree.lookup("world", "ghost")
    tree.add_frame("world", "a")
    tree.add_frame("a", "b")
    tree.add_frame("world", "c")
    with pytest.raises(TransformLookupError):
        tree.add_frame("world", "a")
    with pytest.raises(TransformLookupError):
        tree.add_frame("b", "world")

    tree.update_frame("a", "b", position=[0.1, 0.2, 0.3], quaternion=[1, 0, 0, 0], timestamp=2.5)
    T = tree.lookup("world", "b")
    assert np.allclose(T.position, [0.1, 0.2, 0.3])
    assert T.timestamp == pytest.approx(2.5)
    assert set(tree.frames()) == {"world", "a", "b", "c"}
    tree.remove_frame("b")
    assert not tree.has_frame("b")
