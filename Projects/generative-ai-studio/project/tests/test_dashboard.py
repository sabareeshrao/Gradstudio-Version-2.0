import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock

from generative_ai_studio.agent_tools import ToolRegistry
from generative_ai_studio.application import StudioService, create_service
from generative_ai_studio.datasets import prepare_datasets


class DashboardTests(unittest.TestCase):
    def test_missing_artifacts_are_not_zero_quality(self):
        with tempfile.TemporaryDirectory() as directory:
            service = create_service("mock", Path(directory))
            result = service.dashboard()
            self.assertFalse(result["dataset_audit"]["passed"])
            self.assertEqual(result["evaluated_models"], 0)
            self.assertEqual(result["total_models"], 4)
            self.assertTrue(all(row["samples"] is None for row in result["models"].values()))

    def test_prepared_dataset_and_saved_samples(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            prepare_datasets(root / "datasets", 42)
            (root / "vae").mkdir()
            (root / "vae" / "samples.jsonl").write_text(
                json.dumps({"pixels": [128] * 64}), encoding="utf-8")
            result = create_service("mock", root).dashboard()
            self.assertEqual(result["dataset_audit"]["partitions"]["images_train"]["rows"], 48)
            self.assertEqual(result["evaluated_models"], 1)
            self.assertEqual(result["models"]["vae"]["samples"]["count"], 1)
            self.assertEqual(result["models"]["gan"]["status"], "unavailable")

    def test_hosted_dashboard_never_calls_provider(self):
        with tempfile.TemporaryDirectory() as directory:
            provider = Mock()
            service = StudioService(provider, provider, ToolRegistry(Path(directory)), "openai")
            self.assertFalse(service.capabilities()["benchmark"])
            service.dashboard()
            with self.assertRaises(ValueError):
                service.benchmark({})
            provider.generate.assert_not_called()

    def test_offline_benchmark_has_fixed_limits(self):
        with tempfile.TemporaryDirectory() as directory:
            service = create_service("mock", Path(directory))
            report = service.benchmark({})
            self.assertEqual(report["attempts"], 4)
            self.assertEqual(report["max_output_tokens"], 32)
            self.assertIsNone(report["output_tokens_per_second"])
            with self.assertRaises(ValueError):
                service.benchmark({"repeats": 1000})
