"""Provider-independent text generation contracts."""

from dataclasses import dataclass
from typing import Protocol


class LLMError(RuntimeError):
    """A user-facing generation failure."""


@dataclass(frozen=True)
class LLMRequest:
    prompt: str
    instructions: str | None = None
    max_output_tokens: int = 128

    def __post_init__(self):
        if not isinstance(self.prompt, str) or not self.prompt.strip():
            raise ValueError("Prompt must not be empty.")
        if len(self.prompt) > 12000:
            raise ValueError("Prompt exceeds the 12000-character application limit.")
        if self.instructions is not None and not self.instructions.strip():
            raise ValueError("Instructions must not be empty.")
        if self.instructions is not None and len(self.instructions) > 4000:
            raise ValueError("Instructions exceed the application limit.")
        if type(self.max_output_tokens) is not int or not 16 <= self.max_output_tokens <= 2048:
            raise ValueError("Output token limit must be between 16 and 2048.")


@dataclass(frozen=True)
class LLMResult:
    text: str
    provider: str
    model: str
    status: str = "completed"
    input_tokens: int | None = None
    output_tokens: int | None = None


class TextProvider(Protocol):
    def generate(self, request: LLMRequest) -> LLMResult:
        ...


class MockProvider:
    def generate(self, request: LLMRequest) -> LLMResult:
        return LLMResult(
            text="Offline mock response. No language model was called.",
            provider="mock", model="deterministic-fixture",
        )
