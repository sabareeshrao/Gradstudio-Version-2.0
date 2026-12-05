"""Local adapter for the educational Phase 6 Transformer."""

import json
from pathlib import Path

from .llm import LLMError, LLMRequest, LLMResult


class LocalTransformerProvider:
    def __init__(self, artifact_dir: Path, seed: int = 42):
        try:
            import torch
            from .text_data import Vocabulary
            from .transformer import TransformerLM
        except ImportError as exc:
            raise LLMError('Install the models extra: pip install -e ".[models]"') from exc

        try:
            payload = torch.load(
                artifact_dir / "transformer.pt", map_location="cpu", weights_only=True,
            )
            tokens = json.loads((artifact_dir / "vocab.json").read_text(encoding="utf-8"))
            self.vocabulary = Vocabulary(tokens)
            config = payload["config"]
            if config["vocab_size"] != len(self.vocabulary):
                raise ValueError("Checkpoint and vocabulary disagree.")
            self.model = TransformerLM(**config)
            self.model.load_state_dict(payload["model_state"], strict=True)
            self.model.eval()
        except (OSError, ValueError, KeyError, TypeError, RuntimeError) as exc:
            raise LLMError("Cannot restore the local Transformer; check the trusted artifacts.") from exc
        self.seed = seed

    def generate(self, request: LLMRequest) -> LLMResult:
        if request.instructions is not None:
            raise LLMError("The local model supports continuation, not developer instructions.")
        from .transformer import generate_sequence

        sample = generate_sequence(
            self.model, self.vocabulary, request.prompt,
            max_new_tokens=request.max_output_tokens, seed=self.seed,
        )
        if not sample["continuation"].strip():
            raise LLMError("The local model returned no text; try another prompt.")
        return LLMResult(
            text=sample["continuation"],
            provider="local", model="phase6-transformer",
            status="completed" if sample["stopped_on_eos"] else "incomplete",
            input_tokens=1 + len(self.vocabulary.encode(request.prompt, boundaries=False)),
            output_tokens=len(sample["generated_ids"]),
        )
