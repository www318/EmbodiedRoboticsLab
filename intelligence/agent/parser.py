"""Natural-language task parsing (rule-based reference parser) and LLM provider interfaces."""

from __future__ import annotations

import re

from robotics.core.errors import ERLException
from robotics.core.types import TaskRequest


class TaskParseError(ERLException):
    def __init__(self, message: str) -> None:
        super().__init__(message, code="INVALID_TASK")


_OBJECT_ALIASES: dict[str, tuple[str, ...]] = {
    "red_cube": ("红色方块", "红方块", "红色立方体", "红色物块", "红色积木", "红色的方块", "红块", "red cube", "red block"),
    "blue_cube": ("蓝色方块", "蓝方块", "蓝色立方体", "蓝色物块", "蓝色积木", "蓝色的方块", "蓝块", "blue cube", "blue block"),
}

_BIN_ALIASES: dict[str, tuple[str, ...]] = {
    "right_bin": (
        "右侧容器", "右边容器", "右容器", "右侧的容器", "右边的容器", "右侧箱子", "右边箱子", "右侧盒子",
        "right bin", "right container", "right box", "right tray",
    ),
    "left_bin": (
        "左侧容器", "左边容器", "左容器", "左侧的容器", "左边的容器", "左侧箱子", "左边箱子", "左侧盒子",
        "left bin", "left container", "left box", "left tray",
    ),
}

_COLOR_WORDS = {"red": ("红", "red"), "blue": ("蓝", "blue")}
_OBJECT_NOUNS = ("方块", "立方体", "物块", "积木", "块", "cube", "block", "box")
_CONTAINER_NOUNS = ("容器", "箱子", "盒子", "筐", "bin", "container", "box", "tray")
_PICK_VERBS = ("抓", "拿", "拾", "夹", "pick", "grab", "grasp", "take")
_PLACE_VERBS = ("放", "搬运", "移动", "送至", "place", "put", "move", "drop")
_DETECT_VERBS = ("检测", "识别", "找到", "看看", "查找", "detect", "find", "locate", "observe")
_HOME_PHRASES = ("回到初始位置", "回到原位", "回零", "回到home", "复位", "home")
_STOP_PHRASES = ("停止", "急停", "停下", "stop", "halt", "estop", "emergency stop")


def _normalize(text: str) -> str:
    text = text.strip().lower()
    text = re.sub(r"[\s\u3000]+", " ", text)
    return text


class RuleBasedTaskParser:
    """Deterministic parser supporting Chinese and English instructions for the tabletop scene."""

    def __init__(self, catalog: dict | None = None) -> None:
        self.objects = tuple((catalog or {}).get("objects", {"red_cube": {}, "blue_cube": {}}).keys())
        self.bins = tuple((catalog or {}).get("bins", {"right_bin": {}, "left_bin": {}}).keys())

    # ------------------------------------------------------------------ element extraction
    def find_object(self, text: str) -> str | None:
        for oid, aliases in _OBJECT_ALIASES.items():
            if oid not in self.objects:
                continue
            if any(alias in text for alias in aliases):
                return oid
        # Compositional: colour word + object noun
        color = None
        for cname, words in _COLOR_WORDS.items():
            if any(w in text for w in words):
                color = cname
                break
        if color is not None and any(n in text for n in _OBJECT_NOUNS):
            candidate = f"{color}_cube"
            if candidate in self.objects:
                return candidate
        return None

    def find_destination(self, text: str) -> str | None:
        for bid, aliases in _BIN_ALIASES.items():
            if bid not in self.bins:
                continue
            if any(alias in text for alias in aliases):
                return bid
        if any(n in text for n in _CONTAINER_NOUNS):
            if "右" in text or "right" in text:
                return "right_bin" if "right_bin" in self.bins else None
            if "左" in text or "left" in text:
                return "left_bin" if "left_bin" in self.bins else None
        return None

    def parse(self, instruction: str) -> TaskRequest:
        if instruction is None or not str(instruction).strip():
            raise TaskParseError("instruction is empty")
        raw = str(instruction).strip()
        text = _normalize(raw)

        # Stop has highest priority
        if any(p in text for p in _STOP_PHRASES) and len(text) <= 24:
            return TaskRequest(task_type="stop", parameters={}, instruction=raw)
        if text.strip(" 。.!！?？") in {"停止", "stop", "halt", "abort", "急停"}:
            return TaskRequest(task_type="stop", parameters={}, instruction=raw)

        if any(p in text for p in _HOME_PHRASES) and not any(v in text for v in _PICK_VERBS + _PLACE_VERBS):
            return TaskRequest(task_type="home", parameters={}, instruction=raw)

        obj = self.find_object(text)
        dest = self.find_destination(text)
        has_pick = any(v in text for v in _PICK_VERBS)
        has_place = any(v in text for v in _PLACE_VERBS)
        has_detect = any(v in text for v in _DETECT_VERBS)

        # "box" is both an object noun and a container noun: ensure a destination is only used
        # for placement verbs.
        if dest is not None and (has_pick or has_place):
            if obj is None:
                # An object was requested implicitly ("把方块放到..."), reject instead of guessing
                raise TaskParseError(
                    f"could not identify the object to manipulate in: '{raw}'; known objects: {list(self.objects)}"
                )
            if has_place or (has_pick and has_detect):
                return TaskRequest(
                    task_type="pick_and_place",
                    parameters={"object": obj, "destination": dest},
                    instruction=raw,
                )
            if has_pick and not has_place:
                # "pick the red cube into the right bin" without place verb is ambiguous
                if "到" in text or "to " in text or "into" in text:
                    return TaskRequest(
                        task_type="pick_and_place",
                        parameters={"object": obj, "destination": dest},
                        instruction=raw,
                    )
                raise TaskParseError("pick instruction mentions a destination but no placement verb")

        if obj is not None and has_pick and has_place and dest is None:
            raise TaskParseError("placement requested but destination container was not recognised")

        if obj is not None and has_detect and not has_pick and not has_place:
            return TaskRequest(task_type="detect", parameters={"object": obj}, instruction=raw)

        if obj is not None and has_pick:
            return TaskRequest(task_type="pick", parameters={"object": obj}, instruction=raw)

        raise TaskParseError(
            f"instruction not understood: '{raw}'. Supported tasks: pick_and_place, pick, detect, home, stop"
        )


__all__ = ["RuleBasedTaskParser", "TaskParseError"]
