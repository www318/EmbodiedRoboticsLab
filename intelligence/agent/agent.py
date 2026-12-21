"""Task agent: turns natural language into validated, whitelisted high-level tasks."""

from __future__ import annotations

import uuid
from typing import Any

from intelligence.agent.parser import RuleBasedTaskParser, TaskParseError
from intelligence.agent.providers import LLMProvider, LLMProviderError
from robotics.core.types import TaskRequest, TaskResult

#: High-level tasks the agent is allowed to emit. Low-level skills are never exposed to an LLM.
ALLOWED_TASKS = ("pick_and_place", "pick", "detect", "home", "stop")
#: Parameter keys an LLM may set. Anything else (e.g. motor/joint commands) is rejected.
LLM_ALLOWED_PARAM_KEYS = frozenset({"object", "destination", "color"})


class TaskAgent:
    def __init__(
        self,
        rule_parser: RuleBasedTaskParser,
        *,
        world_model: Any = None,
        llm_provider: LLMProvider | None = None,
        catalog: dict | None = None,
        allowed_tasks: tuple[str, ...] = ALLOWED_TASKS,
        task_engine: Any = None,
    ) -> None:
        self.rule_parser = rule_parser
        self.world_model = world_model
        self.llm_provider = llm_provider
        self.catalog = catalog or {}
        self.allowed_tasks = tuple(allowed_tasks)
        self.task_engine = task_engine
        self.last_llm_error: str | None = None
        self.last_parse_source: str = "none"

    # ------------------------------------------------------------------ validation
    def _validate_request(self, request: TaskRequest, *, from_llm: bool = False) -> TaskRequest:
        if request.task_type not in self.allowed_tasks:
            raise TaskParseError(
                f"task type '{request.task_type}' is not allowed; whitelist: {list(self.allowed_tasks)}"
            )
        if self.task_engine is not None and request.task_type not in self.task_engine.definitions:
            raise TaskParseError(f"task type '{request.task_type}' is not implemented")
        params = dict(request.parameters)
        objects = set(self.catalog.get("objects", {"red_cube": {}, "blue_cube": {}}).keys())
        bins = set(self.catalog.get("bins", {"right_bin": {}, "left_bin": {}}).keys())
        if from_llm:
            extra = set(params) - LLM_ALLOWED_PARAM_KEYS
            if extra:
                raise TaskParseError(
                    f"LLM output contains disallowed parameter keys: {sorted(extra)}; allowed: {sorted(LLM_ALLOWED_PARAM_KEYS)}"
                )
        if request.task_type in ("pick_and_place", "pick", "detect"):
            obj = params.get("object")
            if obj is None:
                # allow colour specification for detect, resolve to object id
                color = params.get("color")
                if color is not None:
                    match = [oid for oid in objects if self.catalog.get("objects", {}).get(oid, {}).get("color") == color]
                    if len(match) == 1:
                        obj = match[0]
                        params["object"] = obj
                    else:
                        raise TaskParseError(f"no unique object with colour '{color}'")
                else:
                    raise TaskParseError(f"task '{request.task_type}' requires an 'object' parameter")
            if obj not in objects:
                raise TaskParseError(f"unknown object '{obj}'; supported objects: {sorted(objects)}")
            if request.task_type == "pick_and_place":
                dest = params.get("destination")
                if dest not in bins:
                    raise TaskParseError(
                        f"unknown destination '{dest}'; supported bins: {sorted(bins)}"
                    )
            params.pop("color", None)
        elif request.task_type not in ("home", "stop"):
            raise TaskParseError(f"task '{request.task_type}' requires structured parameters, not natural language")
        return TaskRequest(
            task_type=request.task_type,
            parameters=params,
            instruction=request.instruction,
            request_id=request.request_id or f"req-{uuid.uuid4().hex[:8]}",
        )

    # ------------------------------------------------------------------ parsing
    def parse_instruction(self, instruction: str) -> TaskRequest:
        context = self.world_model.to_dict() if self.world_model is not None else {}
        self.last_llm_error = None
        if self.llm_provider is not None:
            try:
                structured = self.llm_provider.parse_instruction(instruction, context)
                request = self._from_structured(structured, instruction)
                request = self._validate_request(request, from_llm=True)
                self.last_parse_source = "llm"
                return request
            except (LLMProviderError, TaskParseError, ValueError, TypeError, KeyError) as exc:
                self.last_llm_error = getattr(exc, "message", str(exc))
                # Fall back to the deterministic rule parser
        request = self.rule_parser.parse(instruction)
        request = self._validate_request(request)
        self.last_parse_source = "rules"
        return request

    @staticmethod
    def _from_structured(structured: Any, instruction: str) -> TaskRequest:
        if not isinstance(structured, dict):
            raise TaskParseError("structured output must be a JSON object")
        allowed_top = {"task_type", "parameters"}
        extra_top = set(structured) - allowed_top
        if extra_top:
            raise TaskParseError(f"structured output has disallowed keys: {sorted(extra_top)}")
        task_type = structured.get("task_type")
        if not isinstance(task_type, str):
            raise TaskParseError("structured output is missing string 'task_type'")
        params = structured.get("parameters", {})
        if not isinstance(params, dict):
            raise TaskParseError("structured output 'parameters' must be an object")
        return TaskRequest(task_type=task_type, parameters=dict(params), instruction=instruction)

    # ------------------------------------------------------------------ end-to-end
    def handle_instruction(
        self,
        instruction: str,
        *,
        cancel_event=None,
        timeout: float | None = None,
    ) -> TaskResult:
        if self.task_engine is None:
            raise RuntimeError("TaskAgent requires a task_engine to execute instructions")
        try:
            request = self.parse_instruction(instruction)
        except TaskParseError as exc:
            return TaskResult(
                request_id=f"req-{uuid.uuid4().hex[:8]}",
                status="failed",
                success=False,
                message=exc.message,
                failure_reason="invalid_task",
            )
        result = self.task_engine.execute(request, cancel_event=cancel_event, timeout=timeout)
        result.metrics["parse_source"] = self.last_parse_source
        return result
