"""Optional LLM providers for natural-language task parsing.

The system is fully functional without any LLM: the rule parser handles instructions locally.
An LLM provider only maps text -> structured high-level task JSON; it never produces motor
commands and its output is validated against the task whitelist.
"""

from __future__ import annotations

import json
import os
import urllib.error
import urllib.request
from collections.abc import Callable
from typing import Any, Protocol

from robotics.core.errors import ERLException


class LLMProviderError(ERLException):
    pass


class LLMProvider(Protocol):
    def parse_instruction(self, instruction: str, context: dict[str, Any]) -> dict[str, Any]:
        """Return structured output: {"task_type": str, "parameters": dict}."""
        ...


_SYSTEM_PROMPT = (
    "You convert a robot instruction into a single JSON object with exactly two keys: "
    '"task_type" and "parameters". Allowed task_type values: pick_and_place, pick, detect, home, stop. '
    'For pick_and_place parameters must be {"object": <object id>, "destination": <bin id>}. '
    'For pick or detect parameters must be {"object": <object id>}. '
    "Never output motor commands, joint values or code. Reply with JSON only."
)


class OpenAICompatibleProvider:
    """Minimal provider using the OpenAI-compatible chat completions HTTP API.

    Configure with environment variables: ERL_LLM_API_KEY (required to call), ERL_LLM_BASE_URL
    (default https://api.openai.com/v1), ERL_LLM_MODEL (default gpt-4o-mini).
    """

    def __init__(self, api_key: str | None = None, base_url: str | None = None, model: str | None = None,
                 timeout: float = 20.0) -> None:
        self.api_key = api_key or os.environ.get("ERL_LLM_API_KEY", "")
        self.base_url = (base_url or os.environ.get("ERL_LLM_BASE_URL", "https://api.openai.com/v1")).rstrip("/")
        self.model = model or os.environ.get("ERL_LLM_MODEL", "gpt-4o-mini")
        self.timeout = float(timeout)

    def available(self) -> bool:
        return bool(self.api_key)

    def parse_instruction(self, instruction: str, context: dict[str, Any]) -> dict[str, Any]:
        if not self.api_key:
            raise LLMProviderError("ERL_LLM_API_KEY is not set", code="LLM_NOT_CONFIGURED")
        payload = {
            "model": self.model,
            "temperature": 0.0,
            "messages": [
                {"role": "system", "content": _SYSTEM_PROMPT},
                {"role": "user", "content": json.dumps({"instruction": instruction, "context": context}, ensure_ascii=False)},
            ],
        }
        request = urllib.request.Request(
            f"{self.base_url}/chat/completions",
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json", "Authorization": f"Bearer {self.api_key}"},
            method="POST",
        )
        try:
            with urllib.request.urlopen(request, timeout=self.timeout) as resp:
                body = json.loads(resp.read().decode("utf-8"))
        except (urllib.error.URLError, TimeoutError, OSError, json.JSONDecodeError) as exc:
            raise LLMProviderError(f"LLM request failed: {exc}", code="LLM_REQUEST_FAILED") from exc
        try:
            content = body["choices"][0]["message"]["content"]
            return _extract_json(content)
        except (KeyError, IndexError, TypeError, ValueError) as exc:
            raise LLMProviderError(f"unexpected LLM response format: {exc}", code="LLM_BAD_RESPONSE") from exc


class ScriptedLLMProvider:
    """Deterministic provider for tests: returns a fixed structured response or calls a function."""

    def __init__(self, response: dict[str, Any] | Callable[[str], dict[str, Any]]) -> None:
        self.response = response
        self.calls: list[str] = []

    def parse_instruction(self, instruction: str, context: dict[str, Any]) -> dict[str, Any]:
        self.calls.append(instruction)
        if callable(self.response):
            return self.response(instruction)
        return dict(self.response)


def _extract_json(content: str) -> dict[str, Any]:
    content = content.strip()
    if content.startswith("```"):
        content = content.strip("`")
        if content.lower().startswith("json"):
            content = content[4:]
    start = content.find("{")
    end = content.rfind("}")
    if start < 0 or end <= start:
        raise ValueError("no JSON object found in LLM output")
    data = json.loads(content[start : end + 1])
    if not isinstance(data, dict):
        raise ValueError("LLM output is not a JSON object")
    return data
