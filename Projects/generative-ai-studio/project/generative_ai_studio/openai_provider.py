"""Opt-in OpenAI Responses API integration."""


import os

from .llm import LLMError, LLMRequest, LLMResult


from .privacy import require_safe_hosted_input


class OpenAIProvider:
    def __init__(self, model: str, client=None):
        if not model.strip():
            raise LLMError("Set OPENAI_MODEL or provide --model.")
        self.model = model.strip()
        self._api_errors: tuple[type[Exception], ...] = ()
        if client is None:
            try:
                from openai import APIError, OpenAI
            except ImportError as exc:
                raise LLMError('Install the llm extra: pip install -e ".[llm]"') from exc
            if not os.environ.get("OPENAI_API_KEY"):
                raise LLMError("Set OPENAI_API_KEY in your environment.")
            self._api_errors = (APIError,)
            client = OpenAI(timeout=30.0, max_retries=0, base_url="https://api.openai.com/v1")
        self.client = client

    def generate(self, request: LLMRequest) -> LLMResult:
        require_safe_hosted_input(request.prompt, request.instructions)
        options = {
            "model": self.model,
            "input": request.prompt,
            "max_output_tokens": request.max_output_tokens,
            "store": False,
        }
        if request.instructions is not None:
            options["instructions"] = request.instructions
        try:
            response = self.client.responses.create(**options)
        except self._api_errors as exc:
            raise LLMError("Hosted generation failed; check credentials, model access or connectivity.") from exc
        status = response.status
        if status not in ("completed", "incomplete"):
            raise LLMError("Hosted generation did not complete successfully.")
        text = response.output_text
        if not isinstance(text, str) or not text.strip():
            raise LLMError("Hosted model returned no text.")
        usage = response.usage
        return LLMResult(
            text=text.strip(),
            provider="openai", model=response.model,
            status=status,
            input_tokens=usage.input_tokens if usage is not None else None,
            output_tokens=usage.output_tokens if usage is not None else None,
        )
