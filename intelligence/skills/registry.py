"""Skill registry with declarative parameter validation and whitelist enforcement."""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any

from robotics.core.errors import SkillError


@dataclass
class ParamSpec:
    kind: type | tuple[type, ...] = object
    required: bool = True
    default: Any = None
    choices: tuple[Any, ...] | None = None
    min_value: float | None = None
    max_value: float | None = None
    description: str = ""
    item_count: int | None = None

    def validate(self, skill: str, name: str, value: Any) -> Any:
        if value is None:
            if self.required:
                raise SkillError(f"{skill}: parameter '{name}' must not be None", code="INVALID_PARAMS")
            return self.default
        # bool is a subclass of int: check bool first when kind=bool
        if self.kind is float:
            if isinstance(value, bool) or not isinstance(value, (int, float)):
                raise SkillError(f"{skill}: parameter '{name}' must be a number", code="INVALID_PARAMS")
            value = float(value)
        elif self.kind is bool:
            if not isinstance(value, bool):
                raise SkillError(f"{skill}: parameter '{name}' must be a boolean", code="INVALID_PARAMS")
        elif self.kind is str:
            if not isinstance(value, str) or not value:
                raise SkillError(f"{skill}: parameter '{name}' must be a non-empty string", code="INVALID_PARAMS")
        elif self.kind is list:
            if not isinstance(value, (list, tuple)):
                raise SkillError(f"{skill}: parameter '{name}' must be a list", code="INVALID_PARAMS")
            if self.item_count is not None and len(value) != self.item_count:
                raise SkillError(
                    f"{skill}: parameter '{name}' must have {self.item_count} elements, got {len(value)}",
                    code="INVALID_PARAMS",
                )
            value = list(value)
        elif isinstance(self.kind, tuple):
            if not isinstance(value, self.kind):
                raise SkillError(f"{skill}: parameter '{name}' has invalid type {type(value).__name__}", code="INVALID_PARAMS")
        elif self.kind is not object and not isinstance(value, self.kind):
            raise SkillError(f"{skill}: parameter '{name}' has invalid type {type(value).__name__}", code="INVALID_PARAMS")
        if self.choices is not None and value not in self.choices:
            raise SkillError(
                f"{skill}: parameter '{name}'={value!r} is not allowed; choose from {list(self.choices)}",
                code="INVALID_PARAMS",
            )
        if self.min_value is not None or self.max_value is not None:
            try:
                if self.min_value is not None and value < self.min_value:
                    raise SkillError(f"{skill}: parameter '{name}' must be >= {self.min_value}", code="INVALID_PARAMS")
                if self.max_value is not None and value > self.max_value:
                    raise SkillError(f"{skill}: parameter '{name}' must be <= {self.max_value}", code="INVALID_PARAMS")
            except TypeError as exc:
                raise SkillError(f"{skill}: parameter '{name}' is not comparable", code="INVALID_PARAMS") from exc
        return value


class SkillRegistry:
    def __init__(self) -> None:
        self._skills: dict[str, Any] = {}

    def register(self, skill: Any) -> None:
        if not getattr(skill, "name", None):
            raise SkillError("skill must define a name", code="INVALID_SKILL")
        if skill.name in self._skills:
            raise SkillError(f"skill '{skill.name}' is already registered", code="DUPLICATE_SKILL")
        self._skills[skill.name] = skill

    def names(self) -> list[str]:
        return sorted(self._skills)

    def __contains__(self, name: str) -> bool:
        return name in self._skills

    def get(self, name: str) -> Any:
        if name not in self._skills:
            raise SkillError(
                f"unknown skill '{name}'; available: {', '.join(self.names())}", code="UNKNOWN_SKILL"
            )
        return self._skills[name]

    def validate_params(self, name: str, params: dict[str, Any] | None = None) -> dict[str, Any]:
        skill = self.get(name)
        specs: dict[str, ParamSpec] = getattr(skill, "params", {})
        supplied = dict(params or {})
        unknown = [k for k in supplied if k not in specs]
        if unknown:
            raise SkillError(
                f"{name}: unknown parameter(s) {unknown}; allowed: {sorted(specs) or 'none'}", code="INVALID_PARAMS"
            )
        cleaned: dict[str, Any] = {}
        for pname, spec in specs.items():
            if pname in supplied:
                cleaned[pname] = spec.validate(name, pname, supplied[pname])
            elif spec.required:
                raise SkillError(f"{name}: missing required parameter '{pname}'", code="INVALID_PARAMS")
            else:
                cleaned[pname] = spec.default
        return cleaned


__all__ = ["ParamSpec", "SkillRegistry", "field"]
