import json
import tempfile
import unittest
from pathlib import Path

from generative_ai_studio.data_audit import audit_datasets, inspect_partition
from generative_ai_studio.datasets import LABELS, SIZE, write_jsonl


class DataAuditTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name)
        partitions = {}
        for split, offset in (("train", 1), ("validation", 10)):
            # Distinct deterministic fixtures, not random training data.
            partitions[f"images_{split}"] = [
                {"id": f"{split}-{label}", "label": label, "pixels": [offset + index] * (SIZE * SIZE)}
                for index, label in enumerate(LABELS)
            ]
            partitions[f"text_{split}"] = [{"id": split, "text": f"{split} example"}]
        for name, records in partitions.items():
            write_jsonl(self.root / f"{name}.jsonl", records)
        manifest = {"counts": {name: len(records) for name, records in partitions.items()}}
        (self.root / "manifest.json").write_text(json.dumps(manifest), encoding="utf-8")

    def test_clean_fixture_has_no_overlap(self):
        report = audit_datasets(self.root)
        self.assertTrue(report["passed"])
        self.assertEqual(report["overlap"]["text"], {"ids": 0, "content": 0})
        self.assertEqual(report["partitions"]["images_train"]["minority_majority_ratio"], 1)

    def test_normalized_content_crosses_splits(self):
        write_jsonl(self.root / "text_validation.jsonl", [{"id": "different", "text": " TRAIN  example "}])
        report = audit_datasets(self.root)
        self.assertFalse(report["passed"])
        self.assertEqual(report["overlap"]["text"], {"ids": 0, "content": 1})

    def test_missing_classes_are_visible(self):
        write_jsonl(self.root / "images_train.jsonl", [
            {"id": "one", "label": LABELS[0], "pixels": [1] * (SIZE * SIZE)},
            {"id": "two", "label": LABELS[0], "pixels": [2] * (SIZE * SIZE)},
        ])
        summary = audit_datasets(self.root)["partitions"]["images_train"]
        self.assertEqual(summary["minority_majority_ratio"], 0)
        self.assertEqual(summary["missing_labels"], list(LABELS[1:]))

    def test_invalid_pixel_and_duplicate_fields(self):
        path = self.root / "images_train.jsonl"
        record = {"id": "bad", "label": LABELS[0], "pixels": [True] * (SIZE * SIZE)}
        path.write_text(json.dumps(record) + '\n{"id":"first","id":"second"}\n', encoding="utf-8")
        summary, _, _ = inspect_partition(path, True)
        self.assertEqual(summary["invalid"], 2)

    def test_privacy_screen_uses_decoded_strings(self):
        path = self.root / "text_train.jsonl"
        path.write_text('{"id":"one","text":"person\\u0040example.test"}\n', encoding="utf-8")
        report = audit_datasets(self.root)
        self.assertFalse(report["passed"])
        self.assertEqual(report["partitions"]["text_train"]["sensitive_categories"], {"email": 1})
        self.assertNotIn("person", json.dumps(report))

    def test_missing_partition_and_manifest_count(self):
        (self.root / "text_validation.jsonl").unlink()
        report = audit_datasets(self.root)
        self.assertFalse(report["passed"])
        self.assertIn("text_validation:unavailable", report["issues"])
        self.assertIn("manifest:count_mismatch", report["issues"])

    def test_duplicate_ids_and_content_within_partition(self):
        path = self.root / "text_train.jsonl"
        write_jsonl(path, [
            {"id": "same", "text": "one sentence"},
            {"id": "same", "text": "different sentence"},
            {"id": "new", "text": "ONE sentence"},
        ])
        summary, _, _ = inspect_partition(path, False)
        self.assertEqual(summary["duplicate_ids"], 1)
        self.assertEqual(summary["duplicate_content"], 1)
