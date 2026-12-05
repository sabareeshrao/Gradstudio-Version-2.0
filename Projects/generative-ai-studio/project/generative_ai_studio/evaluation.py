"""Offline performance and output diagnostics for educational models."""

import json
import math
import platform
import re
import time
from pathlib import Path
from statistics import mean, median

from .llm import LLMError, LLMRequest, TextProvider
from .privacy import sensitive_categories


PROMPTS = ("a model", "a neural", "a dataset", "the model")
MODEL_CHECKPOINTS = {
    "vae": "vae.pt",
    "gan": "gan.pt",
    "text": "bigram.pt",
    "transformer": "transformer.pt",
}
MAX_RECORDS = 256
MAX_ARTIFACT_BYTES = 2_000_000


def percentile95(values: list[float]) -> float:
    """Nearest-rank percentile for a nonempty batch."""
    if not values:
        raise ValueError("Cannot summarize an empty batch.")
    ordered = sorted(values)
    return ordered[math.ceil(0.95 * len(ordered)) - 1]


def text_diagnostics(text: str) -> dict:
    words = re.findall(r"\w+", text.casefold())
    return {
        "empty": not text.strip(),
        "word_count": len(words),
        "unique_word_ratio": len(set(words)) / len(words) if words else None,
        "sensitive_categories": list(sensitive_categories(text)),
    }


def benchmark(provider: TextProvider, repeats: int = 3, max_tokens: int = 32,
              clock=time.perf_counter) -> dict:
    """Measure end-to-end generation without logging prompts or output."""
    if type(repeats) is not int or not 1 <= repeats <= 20:
        raise ValueError("Repeats must be between 1 and 20.")
    requests = [LLMRequest(prompt, max_output_tokens=max_tokens) for prompt in PROMPTS]
    warmup = {"succeeded": True}
    try:
        provider.generate(requests[0])
    except LLMError:
        warmup["succeeded"] = False
    latencies = []
    successes = failures = completed = empty = flagged = 0
    known_tokens = 0
    known_seconds = 0.0
    missing_usage = 0
    identities = set()
    for _ in range(repeats):
        for request in requests:
            start = clock()
            try:
                result = provider.generate(request)
            except LLMError:
                failures += 1
                continue
            elapsed = clock() - start
            latencies.append(elapsed * 1000)
            successes += 1
            identities.add((result.provider, result.model))
            completed += result.status == "completed"
            checks = text_diagnostics(result.text)
            empty += checks["empty"]
            flagged += bool(checks["sensitive_categories"])
            if type(result.output_tokens) is int and result.output_tokens >= 0:
                known_tokens += result.output_tokens
                known_seconds += elapsed
            else:
                missing_usage += 1
    return {
        "environment": {"python": platform.python_version(), "machine": platform.machine()},
        "providers": [{"provider": p, "model": m} for p, m in sorted(identities)],
        "warmup": warmup,
        "attempts": len(requests) * repeats,
        "successful_requests": successes,
        "provider_errors": failures,
        "completed": completed,
        "empty_outputs": empty,
        "privacy_flagged_outputs": flagged,
        "latency_ms": {
            "p50": median(latencies),
            "p95": percentile95(latencies),
        } if latencies else None,
        "output_tokens_per_second": known_tokens / known_seconds if known_seconds > 0 else None,
        "requests_without_token_usage": missing_usage,
        "max_output_tokens": max_tokens,
        "notes": [
            "Timings cover successful generate calls only; warmup and loading are excluded.",
            "Mock timings measure fixture overhead, not language model performance.",
            "Throughput uses reported tokens only; missing usage is not estimated.",
            "Screening and repetition diagnostics do not establish truth, safety or fairness.",
        ],
    }


def read_samples(path: Path) -> list[dict]:
    if path.stat().st_size > MAX_ARTIFACT_BYTES:
        raise ValueError("Sample file exceeds the evaluation size limit.")
    rows = []
    with path.open(encoding="utf-8") as stream:
        for line in stream:
            if not line.strip():
                continue
            if len(rows) >= MAX_RECORDS:
                raise ValueError("Sample count exceeds the evaluation limit.")
            row = json.loads(line)
            if not isinstance(row, dict):
                raise ValueError("Expected object records.")
            rows.append(row)
    if not rows:
        raise ValueError("No saved samples.")
    return rows


def image_diagnostics(rows: list[dict]) -> dict:
    vectors = []
    for row in rows:
        pixels = row.get("pixels")
        if not isinstance(pixels, list) or len(pixels) != 64:
            raise ValueError("Expected 64 grayscale pixels.")
        if any(type(value) is not int or not 0 <= value <= 255 for value in pixels):
            raise ValueError("Invalid grayscale pixel.")
        vectors.append(tuple(pixels))
    return {
        "count": len(vectors),
        "exact_duplicate_count": len(vectors) - len(set(vectors)),
        "mean_brightness": mean(mean(row) for row in vectors),
        "constant_images": sum(len(set(row)) == 1 for row in vectors),
        "limitation": "Pixel diagnostics are not perceptual quality or FID.",
    }


def continuation_diagnostics(rows: list[dict]) -> dict:
    checks = []
    for row in rows:
        text = row.get("continuation")
        if not isinstance(text, str):
            raise ValueError("Expected a text continuation.")
        checks.append(text_diagnostics(text))
    ratios = [row["unique_word_ratio"] for row in checks if row["unique_word_ratio"] is not None]
    return {
        "count": len(checks),
        "empty_outputs": sum(row["empty"] for row in checks),
        "mean_word_count": mean(row["word_count"] for row in checks),
        "mean_unique_word_ratio": mean(ratios) if ratios else None,
        "privacy_flagged_outputs": sum(bool(row["sensitive_categories"]) for row in checks),
        "limitation": "Lexical diversity is not factual accuracy or fairness.",
    }


def evaluate_artifacts(root: Path) -> dict:
    """Inspect fixed local paths; do not load or execute model checkpoints."""
    models = {}
    for model, checkpoint in MODEL_CHECKPOINTS.items():
        folder = root / model
        item = {"status": "unavailable", "checkpoint_bytes": None, "samples": None}
        try:
            item["checkpoint_bytes"] = (folder / checkpoint).stat().st_size
        except OSError:
            pass
        try:
            samples = read_samples(folder / "samples.jsonl")
            item["samples"] = (image_diagnostics(samples) if model in ("vae", "gan")
                               else continuation_diagnostics(samples))
            item["status"] = "evaluated"
        except FileNotFoundError:
            item["reason"] = "samples_not_found"
        except (OSError, ValueError):
            item["reason"] = "samples_unreadable_or_invalid"
        models[model] = item
    return {
        "models": models,
        "human_review_required": ["factual accuracy", "stereotypes and representational harm",
                                  "sensitive information", "appropriate disclosure",
                                  "image plausibility and originality"],
        "limitation": "Small synthetic fixtures are not representative safety or fairness tests.",
    }
