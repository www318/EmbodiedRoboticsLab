import threading

import numpy as np
import pytest

from apps.simulator.session import load_session_config
from robotics.control.joint_controller import JointController
from robotics.core.types import (
    ControlCommand,
    GripperState,
    JointState,
    RobotState,
    TraceEvent,
)
from robotics.trajectory.interpolation import quintic_interpolate
from runtime.control_loop import ControlLoop
from runtime.event_bus import EventBus
from runtime.executor import RuntimeConfig
from runtime.scheduler import MultiRateScheduler
from runtime.supervisor import SafetySupervisor


def _state(q=None, qd=None, t=0.0):
    q = np.zeros(7) if q is None else np.asarray(q, dtype=float)
    qd = np.zeros(7) if qd is None else np.asarray(qd, dtype=float)
    return RobotState(timestamp=t, joints=JointState(q, qd, np.zeros(7)), gripper=GripperState(opening=0.04))


class _FakeKinematics:
    dof = 7
    joint_low = np.array([-2.8] * 7)
    joint_high = np.array([2.8] * 7)
    torque_limit = np.array([50.0] * 7)

    def gravity(self, q):
        return np.ones(7) * 2.0


def test_scheduler_multirate_counts():
    sched = MultiRateScheduler()
    hits = {"a": 0, "b": 0}
    sched.add("a", 100.0, lambda t: hits.__setitem__("a", hits["a"] + 1))
    sched.add("b", 25.0, lambda t: hits.__setitem__("b", hits["b"] + 1))
    dt = 0.002
    t = 0.0
    for _ in range(500):  # 1 second
        t += dt
        sched.run_due(t)
    assert hits["a"] == 100
    assert hits["b"] == 25
    stats = {s.name: s for s in sched.stats()}
    assert stats["a"].calls == 100 and stats["a"].target_hz == 100.0
    sched.remove("b")
    assert [s.name for s in sched.stats()] == ["a"]
    with pytest.raises(ValueError):
        sched.add("a", 10.0, lambda t: None)
    with pytest.raises(ValueError):
        sched.add("c", 0.0, lambda t: None)


def test_event_bus_pub_sub_and_history():
    bus = EventBus()
    seen = []
    single = []
    handler = lambda ev: seen.append(ev.name)  # noqa: E731
    handler2 = lambda ev: single.append(ev.name)  # noqa: E731
    bus.subscribe("*", handler)
    bus.subscribe("task.started", handler2)
    ev1 = bus.publish(TraceEvent(1.0, 10.0, "task", "started", "run", {"k": 1}))
    bus.publish(TraceEvent(2.0, 11.0, "skill", "approach", "run", {}))
    assert ev1.event_id == 1
    assert seen == ["started", "approach"]
    assert single == ["started"]
    bus.unsubscribe("*", handler)
    bus.publish(TraceEvent(3.0, 12.0, "task", "started", "run", {}))
    assert len(seen) == 2
    assert len(bus.history()) == 3
    assert len(bus.history(kind="task")) == 2
    assert len(bus.history(name="approach")) == 1
    bus.clear()
    assert bus.history() == []


def test_safety_supervisor_checks_and_latching():
    sup = SafetySupervisor(np.zeros(7) - 2.8, np.ones(7) * 2.8, np.ones(7) * 50)
    trips = []
    sup.on_trip(lambda reason, details: trips.append(reason))
    ok_state = _state()
    assert sup.check_state(ok_state).ok
    ok_cmd = ControlCommand("torque", np.zeros(8), 0.0)
    assert sup.validate(ok_cmd, ok_state).ok

    # Torque violation latches a stop
    bad_cmd = ControlCommand("torque", np.concatenate([np.full(7, 100.0), [0.0]]), 0.0)
    status = sup.validate(bad_cmd, ok_state)
    assert not status.ok and status.reason == "torque_limit_violation"
    assert sup.estopped and trips == ["torque_limit_violation"]
    # Once latched, valid commands are refused
    assert not sup.check_command(ok_cmd, ok_state).ok
    assert not sup.validate(ok_cmd, ok_state).ok
    sup.reset_stop()
    assert not sup.estopped and sup.stop_reason is None

    # Joint limit violation
    q_bad = _state(q=np.full(7, 3.0))
    assert sup.check_state(q_bad).reason == "joint_limit_violation"
    sup.reset_stop()
    # Velocity violation
    qd_bad = _state(qd=np.full(7, 10.0))
    assert sup.check_state(qd_bad).reason == "velocity_limit_violation"
    sup.reset_stop()
    # NaN state
    assert sup.check_state(_state(q=np.full(7, np.nan))).reason == "non_finite_state"
    sup.reset_stop()
    # Watchdog trips when the last command is stale
    sup.validate(ok_cmd, _state(t=0.0))
    assert sup.check_watchdog(0.1).ok
    assert not sup.check_watchdog(1.0).ok
    assert sup.estopped
    assert sup.check_watchdog(1.1).reason == "watchdog_timeout"
    sup.reset_stop()
    sup.emergency_stop(timestamp=5.0, reason="user_stop")
    assert sup.estopped and sup.stop_reason == "user_stop"
    assert sup.stop_count == 6


def test_control_loop_track_and_hold():
    kin = _FakeKinematics()
    ctrl = JointController(kin)
    loop = ControlLoop(ctrl)
    q0 = np.zeros(7)
    traj = quintic_interpolate(q0, np.full(7, 0.2), 1.0)
    loop.track(traj, now=10.0)
    cmd0 = loop.compute(_state(q0, t=10.0), now=10.0)
    assert cmd0.mode == "torque" and cmd0.timestamp == 10.0
    status = loop.status(10.5)
    assert status.active and 0.45 <= status.progress <= 0.55 and not status.done
    loop.compute(_state(np.full(7, 0.1), t=10.5), now=10.5)
    assert np.allclose(loop._last_q_des, traj.sample(0.5)[0])
    cmd_end = loop.compute(_state(np.full(7, 0.2), t=11.2), now=11.2)
    assert loop.status(11.2).done
    assert np.allclose(loop._last_q_des, np.full(7, 0.2))
    expected = ctrl.kp * 0.0 + ctrl.kd * 0.0 + kin.gravity(np.full(7, 0.2))
    assert np.allclose(cmd_end.values[:7], expected)
    loop.hold()
    assert loop.mode == "hold"
    cmd_hold = loop.compute(_state(np.full(7, 0.25), t=12.0), now=12.0)
    assert np.allclose(loop._last_q_des, 0.25)
    assert np.isclose(cmd_hold.values[7], 1.0)
    ctrl.set_gripper_target(0.2)
    loop.compute(_state(q0, t=12.1), now=12.1)
    assert loop.controller.gripper_target == 0.2


def test_control_loop_command_hook_and_empty_track():
    kin = _FakeKinematics()
    loop = ControlLoop(JointController(kin))
    seen = []
    loop.command_hook = lambda cmd: seen.append(cmd.timestamp)
    loop.track(quintic_interpolate(np.zeros(7), np.ones(7), 0.5), now=0.0)
    loop.compute(_state(), now=0.0)
    assert seen == [0.0]
    from robotics.core.types import Trajectory

    with pytest.raises(ValueError):
        loop.track(Trajectory(times=np.zeros(0), positions=np.zeros((0, 7)), velocities=np.zeros((0, 7))), now=0.0)


def test_load_session_config_and_defaults():
    import os

    path = os.path.join(os.path.dirname(__file__), "..", "..", "configs", "session.yaml")
    cfg = load_session_config(path)
    assert cfg.perception_mode == "vision" and cfg.obstacle is True
    assert cfg.runtime.physics_hz == 500.0 and cfg.runtime.control_hz == 100.0
    assert cfg.planner.seed == 1 and cfg.recordings_dir == "recordings"
    assert RuntimeConfig().control_hz == 100.0
    assert isinstance(threading.Event(), threading.Event)
