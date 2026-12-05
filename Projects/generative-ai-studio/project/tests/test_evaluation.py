import json
import tempfile
import unittest
from pathlib import Path

from generative_ai_studio.evaluation import (
    benchmark, evaluate_artifacts, image_diagnostics, percentile95, text_diagnostics,
)
from generative_ai_studio.llm import LLMError, LLMResult, MockProvider


class FixtureProvider:
    def generate(self, request):
        return LLMResult("model model output", "local", "fixture", output_tokens=3)


class BrokenProvider:
    def generate(self, request):
        raise LLMError("fixture failure")


class EvaluationTests(unittest.TestCase):
    def test_percentile_single_observation(self):
        self.assertEqual(percentile95([5.0]), 5.0)

    def test_percentile_nearest_rank(self):
        self.assertEqual(percentile95(list(range(1, 21))), 19)

    def test_benchmark_excludes_warmup_and_reports_actual_usage(self):
        ticks = iter([0.0, 0.25, 1.0, 1.25, 2.0, 2.25, 3.0, 3.25])
        report = benchmark(FixtureProvider(), repeats=1, clock=lambda: next(ticks))
        self.assertEqual(report["attempts"], 4)
        self.assertEqual(report["successful_requests"], 4)
        self.assertEqual(report["latency_ms"], {"p50": 250.0, "p95": 250.0})
        self.assertEqual(report["output_tokens_per_second"], 12.0)
        self.assertEqual(report["requests_without_token_usage"], 0)

    def test_mock_does_not_invent_token_usage(self):
        report = benchmark(MockProvider(), repeats=1)
        self.assertIsNone(report["output_tokens_per_second"])
        self.assertEqual(report["requests_without_token_usage"], 4)

    def test_failed_calls_are_not_zero_latency_successes(self):
        report = benchmark(BrokenProvider(), repeats=1)
        self.assertEqual(report["provider_errors"], 4)
        self.assertEqual(report["successful_requests"], 0)
        self.assertIsNone(report["latency_ms"])
        self.assertFalse(report["warmup"]["succeeded"])

    def test_invalid_repeat_bound(self):
        with self.assertRaises(ValueError):
            benchmark(MockProvider(), repeats=0)

    def test_private_output_is_not_echoed(self):
        report = text_diagnostics("Contact test@example.invalid")
        self.assertIn("email", report["sensitive_categories"])
        self.assertNotIn("test@example.invalid", json.dumps(report))

    def test_image_duplicate_and_constant_diagnostics(self):
        report = image_diagnostics([{"pixels": [128] * 64}] * 2)
        self.assertEqual(report["exact_duplicate_count"], 1)
        self.assertEqual(report["constant_images"], 2)

    def test_invalid_image_pixel(self):
        with self.assertRaises(ValueError):
            image_diagnostics([{"pixels": [256] * 64}])

    def test_missing_and_malformed_artifacts(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "vae").mkdir()
            (root / "vae" / "samples.jsonl").write_text('{"pixels":[]}', encoding="utf-8")
            report = evaluate_artifacts(root)
            self.assertEqual(report["models"]["vae"]["reason"], "samples_unreadable_or_invalid")
            self.assertEqual(report["models"]["gan"]["reason"], "samples_not_found")

    def test_valid_artifacts_have_aggregate_output_only(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "text").mkdir()
            path = root / "text" / "samples.jsonl"
            path.write_text(json.dumps({"continuation": "test@example.invalid"}), encoding="utf-8")
            report = evaluate_artifacts(root)
            self.assertEqual(report["models"]["text"]["status"], "evaluated")
            self.assertEqual(report["models"]["text"]["samples"]["privacy_flagged_outputs"], 1)
            self.assertNotIn("test@example.invalid", json.dumps(report))
