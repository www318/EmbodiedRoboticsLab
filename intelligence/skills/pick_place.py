"""Manipulation skills: Approach, Grasp, Lift, Transport, Place, Verify."""

from __future__ import annotations

from typing import Any

import numpy as np

from intelligence.skills.base import BaseSkill, SkillContext
from intelligence.skills.registry import ParamSpec
from robotics.core.types import SkillResult
from robotics.manipulation.grasp import (
    GRIPPER_HOLD,
    GRIPPER_OPEN,
    TOP_DOWN_QUAT,
    PlacePlan,
    in_bin,
    plan_place,
    plan_top_down_grasp,
)
from robotics.planning.collision import AllowedCollisionMatrix

OBJECT_CHOICES = ("red_cube", "blue_cube")
BIN_CHOICES = ("right_bin", "left_bin")


class ApproachSkill(BaseSkill):
    """Move the end-effector to the pre-grasp pose above an object (gripper opened)."""

    name = "approach"
    params = {
        "object_id": ParamSpec(str, required=True, choices=OBJECT_CHOICES),
        "pregrasp_height": ParamSpec(float, required=False, default=0.14, min_value=0.06, max_value=0.25),
    }

    def run(self, ctx: SkillContext, params: dict) -> SkillResult:
        t0 = self._timer(ctx)
        object_id = params["object_id"]
        if ctx.require_cancel_check():
            return self._fail(ctx, self.name, t0, "cancelled", "cancelled before starting")
        obj = ctx.world_model.get_object(object_id)
        if obj is None:
            return self._fail(ctx, self.name, t0, "object_not_known",
                              f"object '{object_id}' is not in the world model; run detect_object first")
        if obj.status == "held":
            return self._fail(ctx, self.name, t0, "already_holding", f"object '{object_id}' is already held")
        if obj.status == "missing":
            return self._fail(ctx, self.name, t0, "object_not_found",
                              f"object '{object_id}' is marked missing in the world model")

        plan = self._choose_grasp_plan(ctx, obj, float(params["pregrasp_height"]))
        ctx.executor.set_gripper_opening(plan.gripper_open)
        ctx.executor.advance(0.25)
        ok, reason, info = self.plan_and_move(
            ctx, plan.pregrasp_pose, opening=plan.gripper_open, acm=None, min_duration=0.8, planning_timeout=3.0
        )
        if not ok:
            return self._fail(ctx, self.name, t0, reason, info.get("planning_message", reason),
                              {"planning": info, "grasp_plan": self.poses_to_dict(plan)})

        # Re-localise the object after the approach move (ERL-25): if the object shifted while
        # the arm was moving, the grasp pose is recomputed from a fresh observation.
        reloc = self._relocalise(ctx, object_id, plan, float(params["pregrasp_height"]))
        if reloc.get("moved"):
            new_plan = reloc["plan"]
            ok2, reason2, info2 = self.plan_and_move(
                ctx, new_plan.pregrasp_pose, opening=new_plan.gripper_open, acm=None,
                min_duration=0.6, planning_timeout=3.0,
            )
            if not ok2:
                return self._fail(ctx, self.name, t0, reason2, info2.get("planning_message", reason2),
                                  {"planning": info2, "relocalisation": reloc,
                                   "grasp_plan": self.poses_to_dict(new_plan)})
            plan = new_plan
            info = {**info, **info2}

        ctx.memory.setdefault("grasp_plans", {})[object_id] = plan
        ctx.memory["approach_object"] = object_id
        return self._ok(
            ctx, self.name, t0, f"at pregrasp above {object_id}",
            {"object_id": object_id, "pregrasp": self.poses_to_dict(plan),
             "relocalisation": reloc, **info},
        )

    @staticmethod
    def _relocalise(ctx: SkillContext, object_id: str, plan, pregrasp_height: float) -> dict[str, Any]:
        """Re-detect the object after the approach move and refresh the grasp plan if it moved."""
        info: dict[str, Any] = {"attempted": False, "detected": False, "moved": False}
        if ctx.perception_mode != "vision" or ctx.perception is None:
            info["reason"] = "vision mode required"
            return info
        info["attempted"] = True
        try:
            frame = ctx.executor.capture_frame(ctx.camera_id)
            result = ctx.perception.process(frame)
        except Exception as exc:  # pragma: no cover - perception must never break the approach
            info["reason"] = f"capture failed: {exc}"
            return info
        obj = result.get(object_id)
        if obj is None:
            info["reason"] = "object not visible after approach"
            return info
        info["detected"] = True
        ctx.world_model.update_from_detections(result.objects, timestamp=frame.timestamp)
        fresh = plan_top_down_grasp(obj, pregrasp_height=pregrasp_height, yaw_offset=0.0)
        delta = float(np.linalg.norm(np.asarray(fresh.grasp_pose.position) - np.asarray(plan.grasp_pose.position)))
        info["position"] = np.asarray(obj.position, dtype=np.float64).round(4).tolist()
        info["delta"] = round(delta, 5)
        if delta > 0.012:
            info["moved"] = True
            info["plan"] = fresh
        return info


    @staticmethod
    def _choose_grasp_plan(ctx: SkillContext, obj, pregrasp_height: float):
        """Pick the first collision-free grasp orientation (0 deg, then 90 deg around the tool axis).

        A 90-degree rotated grasp keeps the wide palm parallel to the x-axis, which is needed when
        the object sits close to a bin wall.
        """
        current_q = ctx.executor.robot_state().joints.position
        candidates = [plan_top_down_grasp(obj, pregrasp_height=pregrasp_height, yaw_offset=offset)
                      for offset in (0.0, np.pi / 2.0)]
        acm = AllowedCollisionMatrix.grasping(obj.object_id)
        for candidate in candidates:
            ik_pre = ctx.cartesian.solve(candidate.pregrasp_pose, current_q)
            if not ik_pre.success:
                ik_pre = ctx.cartesian.solve(candidate.pregrasp_pose, current_q, restarts=4, rng=ctx.rng)
            if not ik_pre.success:
                continue
            ik_grasp = ctx.cartesian.solve(candidate.grasp_pose, ik_pre.q)
            if not ik_grasp.success:
                ik_grasp = ctx.cartesian.solve(candidate.grasp_pose, ik_pre.q, restarts=4, rng=ctx.rng)
            if not ik_grasp.success:
                continue
            if not ctx.checker.is_valid(ik_pre.q, candidate.gripper_open, None):
                continue
            if not ctx.checker.is_valid(ik_grasp.q, candidate.gripper_open, acm):
                continue
            if not ctx.checker.is_edge_valid(ik_pre.q, ik_grasp.q, candidate.gripper_open, acm, resolution=0.02):
                continue
            return candidate
        return candidates[0]


class GraspSkill(BaseSkill):
    """Descend vertically to the grasp pose and close the gripper until contact."""

    name = "grasp"
    params = {
        "object_id": ParamSpec(str, required=True, choices=OBJECT_CHOICES),
        "contact_timeout": ParamSpec(float, required=False, default=0.9, min_value=0.2, max_value=2.0),
    }

    def run(self, ctx: SkillContext, params: dict) -> SkillResult:
        t0 = self._timer(ctx)
        object_id = params["object_id"]
        if ctx.require_cancel_check():
            return self._fail(ctx, self.name, t0, "cancelled", "cancelled before starting")
        plan = ctx.memory.get("grasp_plans", {}).get(object_id)
        if plan is None:
            return self._fail(ctx, self.name, t0, "precondition_failed",
                              "approach must be executed before grasp for the same object")
        obj = ctx.world_model.get_object(object_id)
        if obj is None:
            return self._fail(ctx, self.name, t0, "object_not_known", f"unknown object '{object_id}'")
        if obj.status == "held":
            return self._fail(ctx, self.name, t0, "already_holding", f"already holding '{object_id}'")

        acm = AllowedCollisionMatrix.grasping(object_id)
        ok, reason, info = self.descend_to_pose(
            ctx, plan.grasp_pose, opening=plan.gripper_open, acm=acm, min_duration=0.7
        )
        if not ok:
            return self._fail(ctx, self.name, t0, reason, info.get("message", reason), {"descent": info})

        # Close the gripper and wait for physical contact with the object
        ctx.executor.set_gripper_opening(plan.gripper_close)
        contact_ok, contact_status = ctx.executor.run_until(
            lambda s, _t: bool(s.gripper.is_grasping), float(params["contact_timeout"]),
            cancel_event=ctx.cancel_event,
        )
        ctx.executor.advance(0.20)
        if contact_status == "cancelled":
            return self._fail(ctx, self.name, t0, "cancelled", "cancelled while closing gripper")
        if contact_status == "safety_stop":
            return self._fail(ctx, self.name, t0, "safety_stop", "safety stop while closing gripper")
        state = ctx.executor.robot_state()
        opening = float(state.gripper.opening)
        quality = self.assess_grasp(ctx, object_id, opening=opening)
        grasped = bool(state.gripper.is_grasping) and quality.stable
        outputs = {
            "object_id": object_id,
            "opening": opening,
            "is_grasping": bool(state.gripper.is_grasping),
            "contact_timeout": not contact_ok,
            "grasp_quality": quality.as_dict(),
            "descent": info,
        }
        if not grasped:
            ctx.executor.set_gripper_opening(GRIPPER_OPEN)
            ctx.executor.advance(0.25)
            touched = quality.left_contact or quality.right_contact
            reason = "grasp_unstable" if touched else "grasp_failed"
            detail = ", ".join(quality.reasons) if quality.reasons else "no finger contact"
            return self._fail(
                ctx, self.name, t0, reason,
                f"unstable grasp on {object_id}: {detail} "
                f"(opening={opening:.4f} m, left_force={quality.left_force:.2f} N, "
                f"right_force={quality.right_force:.2f} N)",
                outputs,
            )
        ctx.world_model.mark_held(object_id, timestamp=ctx.executor.sim_time())
        ctx.memory["held_object"] = object_id
        return self._ok(ctx, self.name, t0, f"grasped {object_id}", outputs)


class LiftSkill(BaseSkill):
    """Lift the held object vertically and confirm the grasp is maintained."""

    name = "lift"
    params = {
        "lift_height": ParamSpec(float, required=False, default=0.10, min_value=0.02, max_value=0.22),
    }

    def run(self, ctx: SkillContext, params: dict) -> SkillResult:
        t0 = self._timer(ctx)
        if ctx.require_cancel_check():
            return self._fail(ctx, self.name, t0, "cancelled", "cancelled before starting")
        held = self.held_object_id(ctx)
        if held is None:
            return self._fail(ctx, self.name, t0, "nothing_held", "lift requires an object in the gripper")
        state = ctx.executor.robot_state()
        ee = state.end_effector_pose
        if ee is None:
            return self._fail(ctx, self.name, t0, "state_unavailable", "end-effector pose is unavailable")
        target_pos = ee.position + np.array([0.0, 0.0, float(params["lift_height"])])
        from robotics.core.types import Pose

        target = Pose(target_pos, ee.quaternion.copy(), frame_id="robot_base")
        acm = self.transport_acm(held)
        ok, reason, info = self.descend_to_pose(
            ctx, target, opening=GRIPPER_HOLD, acm=acm, min_duration=0.7, max_velocity=0.35, max_acceleration=1.6
        )
        if not ok:
            return self._fail(ctx, self.name, t0, reason, info.get("message", reason), {"lift": info})

        state = ctx.executor.robot_state()
        quality = self.assess_grasp(ctx, held, opening=float(state.gripper.opening))
        held_ok = (
            bool(state.gripper.is_grasping)
            and float(state.gripper.opening) >= 0.006
            and quality.both_fingers
        )
        outputs = {
            "object_id": held,
            "opening": float(state.gripper.opening),
            "is_grasping": bool(state.gripper.is_grasping),
            "lift_target": target_pos.round(4).tolist(),
            "grasp_quality": quality.as_dict(),
            **info,
        }
        if not held_ok:
            ctx.world_model.set_object_status(held, "missing", timestamp=ctx.executor.sim_time())
            ctx.memory.pop("held_object", None)
            ctx.executor.set_gripper_opening(GRIPPER_OPEN)
            detail = ", ".join(quality.reasons) if quality.reasons else "fingers lost contact"
            return self._fail(ctx, self.name, t0, "object_slipped",
                              f"grasp lost during lift (opening={float(state.gripper.opening):.4f} m, {detail})",
                              outputs)
        return self._ok(ctx, self.name, t0, f"lifted {held}", outputs)


class TransportSkill(BaseSkill):
    """Carry the held object to a pose above the destination bin."""

    name = "transport"
    params = {
        "destination": ParamSpec(str, required=True, choices=BIN_CHOICES),
        "approach_height": ParamSpec(float, required=False, default=0.14, min_value=0.08, max_value=0.22),
        "place_clearance": ParamSpec(float, required=False, default=0.004, min_value=0.0, max_value=0.03),
    }

    def run(self, ctx: SkillContext, params: dict) -> SkillResult:
        t0 = self._timer(ctx)
        destination = params["destination"]
        if ctx.require_cancel_check():
            return self._fail(ctx, self.name, t0, "cancelled", "cancelled before starting")
        held = self.held_object_id(ctx)
        if held is None:
            return self._fail(ctx, self.name, t0, "nothing_held", "transport requires an object in the gripper")
        bins = ctx.catalog.get("bins", {})
        spec = bins.get(destination)
        if spec is None:
            return self._fail(ctx, self.name, t0, "invalid_parameters", f"unknown destination bin '{destination}'")
        cube_size = float(ctx.catalog.get("cube_size", 0.04))
        place_plan = plan_place(
            destination,
            spec,
            object_half_size=cube_size / 2.0,
            approach_height=float(params["approach_height"]),
            placement_clearance=float(params["place_clearance"]),
            orientation=TOP_DOWN_QUAT,
        )
        ctx.memory.setdefault("place_plans", {})[destination] = place_plan
        acm = self.transport_acm(held)
        ok, reason, info = self.plan_and_move(
            ctx, place_plan.preplace_pose, opening=GRIPPER_HOLD, acm=acm, min_duration=0.8, planning_timeout=3.0
        )
        if not ok:
            return self._fail(ctx, self.name, t0, reason, info.get("planning_message", reason),
                              {"planning": info, "place_plan": self.poses_to_dict(place_plan)})
        # The object must still be held by both fingers after the transport move.
        quality = self.assess_grasp(ctx, held)
        if not quality.both_fingers:
            detail = ", ".join(quality.reasons) if quality.reasons else "fingers lost contact"
            return self._fail(ctx, self.name, t0, "object_slipped",
                              f"grasp lost during transport ({detail})",
                              {"planning": info, "grasp_quality": quality.as_dict()})
        return self._ok(ctx, self.name, t0, f"above {destination} with {held}",
                        {"object_id": held, "destination": destination,
                         "grasp_quality": quality.as_dict(),
                         **self.poses_to_dict(place_plan), **info})


class PlaceSkill(BaseSkill):
    """Lower the held object into the bin, release it and retreat.

    ``place_clearance`` controls how far above the bin floor the object is held before the
    release (small values give a fine/compliant placement), and ``compliant`` enables the
    adaptive release wait: the skill returns as soon as the object is observed to be at rest
    instead of always burning the full ``settle_time``.
    """

    name = "place"
    params = {
        "destination": ParamSpec(str, required=True, choices=BIN_CHOICES),
        "settle_time": ParamSpec(float, required=False, default=0.6, min_value=0.2, max_value=2.0),
        "place_clearance": ParamSpec(float, required=False, default=0.004, min_value=0.0, max_value=0.03),
        "compliant": ParamSpec(bool, required=False, default=True),
    }

    def run(self, ctx: SkillContext, params: dict) -> SkillResult:
        t0 = self._timer(ctx)
        destination = params["destination"]
        if ctx.require_cancel_check():
            return self._fail(ctx, self.name, t0, "cancelled", "cancelled before starting")
        held = self.held_object_id(ctx)
        if held is None:
            return self._fail(ctx, self.name, t0, "nothing_held", "place requires an object in the gripper")
        bins = ctx.catalog.get("bins", {})
        spec = bins.get(destination)
        if spec is None:
            return self._fail(ctx, self.name, t0, "invalid_parameters", f"unknown destination bin '{destination}'")
        place_plan: PlacePlan | None = ctx.memory.get("place_plans", {}).get(destination)
        if place_plan is None:
            cube_size = float(ctx.catalog.get("cube_size", 0.04))
            place_plan = plan_place(
                destination,
                spec,
                object_half_size=cube_size / 2.0,
                placement_clearance=float(params["place_clearance"]),
                orientation=TOP_DOWN_QUAT,
            )
        acm = self.transport_acm(held)
        ok, reason, info = self.descend_to_pose(
            ctx, place_plan.place_pose, opening=GRIPPER_HOLD, acm=acm, min_duration=0.8,
            max_velocity=0.35, max_acceleration=1.6,
        )
        if not ok:
            return self._fail(ctx, self.name, t0, reason, info.get("message", reason), {"descent": info})

        # Release and wait until the object is supported (compliant) or the timeout expires.
        ctx.executor.set_gripper_opening(place_plan.release_opening)
        release_info: dict[str, Any] = {"compliant": bool(params["compliant"])}
        if bool(params["compliant"]):
            settled, observed = self._wait_for_settle(ctx, held, float(params["settle_time"]))
            release_info["settled"] = settled
            release_info["observed_position"] = None if observed is None else observed.round(4).tolist()
            if not settled:
                ctx.executor.advance(0.0)
        else:
            ctx.executor.advance(float(params["settle_time"]))
            release_info["settled"] = True
        if ctx.require_cancel_check():
            return self._fail(ctx, self.name, t0, "cancelled", "cancelled after release")
        # Retreat upward to a safe pose
        ok2, reason2, info2 = self.plan_and_move(
            ctx, place_plan.retreat_pose, opening=GRIPPER_OPEN, acm=None, min_duration=0.5, planning_timeout=3.0
        )
        if not ok2:
            return self._fail(ctx, self.name, t0, reason2, info2.get("planning_message", reason2),
                              {"retreat": info2})
        cube_size = float(ctx.catalog.get("cube_size", 0.04))
        floor_top = float(spec.get("floor_top_z", spec["center"][2] + 0.008))
        resting = np.array([place_plan.target_xy[0], place_plan.target_xy[1], floor_top + cube_size / 2.0])
        ctx.world_model.mark_placed(held, resting, timestamp=ctx.executor.sim_time())
        if hasattr(ctx.executor.collision_world, "set_cube_position"):
            ctx.executor.collision_world.set_cube_position(held, resting)
        ctx.memory.pop("held_object", None)
        ctx.memory.get("grasp_plans", {}).pop(held, None)
        return self._ok(
            ctx, self.name, t0, f"placed {held} in {destination}",
            {"object_id": held, "destination": destination, "expected_position": resting.round(4).tolist(),
             "descent": info, "release": release_info, "retreat": info2},
        )

    @staticmethod
    def _observe_position(ctx: SkillContext, object_id: str) -> np.ndarray | None:
        """Observed object position (vision first, oracle as fallback). Never simulation truth."""
        if ctx.perception_mode == "vision" and ctx.perception is not None:
            try:
                frame = ctx.executor.capture_frame(ctx.camera_id)
                result = ctx.perception.process(frame)
            except Exception:  # pragma: no cover - perception must never break placement
                result = None
            if result is not None:
                obj = result.get(object_id)
                if obj is not None:
                    return np.asarray(obj.position, dtype=np.float64).reshape(3)
                return None
        if ctx.oracle is not None:
            observed = ctx.oracle.observe(object_id)
            if observed:
                return np.asarray(observed[0].position, dtype=np.float64).reshape(3)
        return None

    @classmethod
    def _wait_for_settle(cls, ctx: SkillContext, object_id: str, timeout: float) -> tuple[bool, np.ndarray | None]:
        """Advance the simulation until the observed object stops moving (or the timeout)."""
        deadline = float(ctx.executor.sim_time()) + float(timeout)
        last: np.ndarray | None = None
        stable = 0
        while float(ctx.executor.sim_time()) < deadline:
            ctx.executor.advance(0.1)
            pos = cls._observe_position(ctx, object_id)
            if pos is None:
                continue
            if last is not None and float(np.linalg.norm(pos - last)) < 0.002:
                stable += 1
                if stable >= 2:
                    return True, pos
            else:
                stable = 0
            last = pos
        return False, last


class VerifySkill(BaseSkill):
    """Verify grasp state, placement result (vision by default) or re-detect an object."""

    name = "verify"
    params = {
        "check": ParamSpec(str, required=True, choices=("grasp", "placement", "object")),
        "object_id": ParamSpec(str, required=False, default=None, choices=OBJECT_CHOICES),
        "destination": ParamSpec(str, required=False, default=None, choices=BIN_CHOICES),
    }

    def run(self, ctx: SkillContext, params: dict) -> SkillResult:
        t0 = self._timer(ctx)
        if ctx.require_cancel_check():
            return self._fail(ctx, self.name, t0, "cancelled", "cancelled before starting")
        check = params["check"]
        object_id = params.get("object_id")
        if check == "grasp":
            held = object_id or self.held_object_id(ctx)
            if held is None:
                return self._fail(ctx, self.name, t0, "nothing_held", "no object to verify")
            state = ctx.executor.robot_state()
            opening = float(state.gripper.opening)
            quality = self.assess_grasp(ctx, held, opening=opening)
            ok = bool(state.gripper.is_grasping) and opening >= 0.006 and quality.both_fingers
            outputs = {
                "object_id": held,
                "opening": opening,
                "is_grasping": bool(state.gripper.is_grasping),
                "grasp_quality": quality.as_dict(),
            }
            if not ok:
                detail = ", ".join(quality.reasons) if quality.reasons else "no finger contact"
                return self._fail(ctx, self.name, t0, "grasp_lost",
                                  f"object '{held}' is not securely held (opening={opening:.4f} m, {detail})", outputs)
            return self._ok(ctx, self.name, t0, f"grasp of {held} verified", outputs)

        if object_id is None:
            return self._fail(ctx, self.name, t0, "invalid_parameters", "verify requires object_id")
        if ctx.perception_mode == "vision":
            frame = ctx.executor.capture_frame(ctx.camera_id)
            result = ctx.perception.process(frame)
            ctx.world_model.update_from_detections(result.objects, timestamp=frame.timestamp)
            obj = result.get(object_id)
            mode = "vision"
            source_note = "camera observation"
        elif ctx.perception_mode == "oracle":
            if ctx.oracle is None:
                return self._fail(ctx, self.name, t0, "oracle_unavailable", "no oracle configured")
            observed = ctx.oracle.observe(object_id)
            obj = observed[0] if observed else None
            mode = "oracle"
            source_note = "ground-truth pose"
        else:
            return self._fail(ctx, self.name, t0, "invalid_perception_mode", f"mode '{ctx.perception_mode}'")

        if check == "object":
            if obj is None:
                return self._fail(ctx, self.name, t0, "object_not_found", f"{object_id} not visible", {"mode": mode})
            return self._ok(ctx, self.name, t0, f"{object_id} observed",
                            {"object_id": object_id, "position": obj.position.round(4).tolist(),
                             "confidence": float(obj.confidence), "mode": mode})

        # check == "placement"
        destination = params.get("destination")
        if destination is None:
            return self._fail(ctx, self.name, t0, "invalid_parameters", "placement verification needs destination")
        bins = ctx.catalog.get("bins", {})
        spec = bins.get(destination)
        if spec is None:
            return self._fail(ctx, self.name, t0, "invalid_parameters", f"unknown destination '{destination}'")
        if obj is None:
            return self._fail(ctx, self.name, t0, "placement_not_verified",
                              f"{object_id} not observed after placement ({source_note})",
                              {"mode": mode, "observed": False})
        ok = in_bin(obj.position, spec)
        bin_center = np.asarray(spec["center"], dtype=np.float64).reshape(3)
        lateral_error = float(np.linalg.norm(np.asarray(obj.position)[:2] - bin_center[:2]))
        outputs = {
            "object_id": object_id,
            "destination": destination,
            "position": obj.position.round(4).tolist(),
            "observation_mode": mode,
            "confidence": float(obj.confidence),
            "bin_center": bin_center.round(4).tolist(),
            "placement_error": round(lateral_error, 5),
            "placement_precise": bool(lateral_error <= 0.015),
        }
        if not ok:
            return self._fail(ctx, self.name, t0, "placement_not_verified",
                              f"{object_id} observed at {obj.position.round(3).tolist()}, outside bin '{destination}'",
                              outputs)
        # Verified placement: record the measured resting position as the object's belief
        ctx.world_model.mark_placed(object_id, obj.position, timestamp=ctx.executor.sim_time())
        return self._ok(ctx, self.name, t0, f"{object_id} verified inside {destination}", outputs)
