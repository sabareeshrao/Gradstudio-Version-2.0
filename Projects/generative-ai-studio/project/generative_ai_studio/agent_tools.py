"""Read-only, allowlisted tools for the learning agent."""

import json
import math
from pathlib import Path


class ToolError(RuntimeError):
    """A rejected or unavailable tool operation."""


MODEL_INFO = {
    "vae": "Probabilistic latent image generator; 8x8 synthetic grayscale learning fixture.",
    "gan": "Alternating generator/discriminator training on the same synthetic images.",
    "text": "Bigram baseline; predicts a token using only the previous token.",
    "transformer": "Small causal decoder with positional embeddings and masked multi-head attention.",
}
METRIC_FIELDS = {
    "vae": ("train.total", "validation_mean_latent.total"),
    "gan": ("generator_loss", "discriminator_loss"),
    "text": ("train.nll", "validation.perplexity"),
    "transformer": ("train.nll", "validation.perplexity"),
}
TOOL_SCHEMAS = {
    "model_info": {"model": "vae | gan | text | transformer"},
    "dataset_summary": {},
    "experiment_summary": {"model": "vae | gan | text | transformer"},
}


class ToolRegistry:
    def __init__(self, artifact_root: Path):
        self.root = artifact_root.resolve()

    def describe(self) -> dict:
        return {name: dict(schema) for name, schema in TOOL_SCHEMAS.items()}

    def _read_object(self, path: Path) -> dict:
        target = path.resolve()
        if not target.is_relative_to(self.root):
            raise ToolError("Artifact is outside the configured root.")
        try:
            with target.open("rb") as stream:
                raw = stream.read(256001)
            if len(raw) > 256000:
                raise ToolError("Artifact exceeds the inspection limit.")
            value = json.loads(raw)
        except (OSError, UnicodeError, ValueError) as exc:
            raise ToolError("Artifact is unavailable or invalid; prepare or train first.") from exc
        if not isinstance(value, dict):
            raise ToolError("Expected a JSON object.")
        return value

    def _model(self, arguments: dict) -> str:
        if set(arguments) != {"model"}:
            raise ToolError("Expected exactly the model argument.")
        model = arguments["model"]
        if not isinstance(model, str) or model not in MODEL_INFO:
            raise ToolError("Unknown model.")
        return model

    def _dataset_summary(self) -> dict:
        manifest = self._read_object(self.root / "datasets" / "manifest.json")
        counts = manifest.get("counts")
        keys = ("images_train", "images_validation", "text_train", "text_validation")
        if not isinstance(counts, dict) or any(type(counts.get(key)) is not int or counts[key] < 0 for key in keys):
            raise ToolError("Dataset manifest has invalid counts.")
        return {"counts": {key: counts[key] for key in keys}}

    def _experiment_summary(self, model: str) -> dict:
        report = self._read_object(self.root / model / "metrics.json")
        history = report.get("history")
        if not isinstance(history, list) or not history or not isinstance(history[-1], dict):
            raise ToolError("Experiment history is unavailable.")
        latest = history[-1]
        if type(latest.get("epoch")) is not int or latest["epoch"] < 1:
            raise ToolError("Experiment epoch is invalid.")
        metrics = {}
        for field in METRIC_FIELDS[model]:
            value = latest
            for key in field.split("."):
                value = value.get(key) if isinstance(value, dict) else None
            if type(value) in (int, float) and math.isfinite(value):
                metrics[field] = value
        if not metrics:
            raise ToolError("No supported finite metrics were found.")
        return {"model": model, "epoch": latest["epoch"], "metrics": metrics}

    def execute(self, name: str, arguments: dict) -> dict:
        if name not in TOOL_SCHEMAS or not isinstance(arguments, dict):
            raise ToolError("Unknown tool or invalid arguments.")
        if name == "dataset_summary":
            if arguments:
                raise ToolError("dataset_summary accepts no arguments.")
            return self._dataset_summary()
        model = self._model(arguments)
        if name == "model_info":
            return {"model": model, "description": MODEL_INFO[model]}
        return self._experiment_summary(model)
