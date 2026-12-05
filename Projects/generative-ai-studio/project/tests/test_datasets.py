import json
import tempfile
import unittest
from collections import Counter
from pathlib import Path

from generative_ai_studio.datasets import LABELS, build_images, prepare_datasets


class DatasetTests(unittest.TestCase):
    def test_image_split_and_shape(self):
        train, validation = build_images()
        self.assertEqual((len(train), len(validation)), (48, 16))
        self.assertEqual(Counter(row["label"] for row in train), dict.fromkeys(LABELS, 12))
        self.assertEqual(Counter(row["label"] for row in validation), dict.fromkeys(LABELS, 4))
        self.assertTrue({row["id"] for row in train}.isdisjoint(row["id"] for row in validation))
        for row in train + validation:
            self.assertEqual(len(row["pixels"]), 64)
            self.assertTrue(all(0 <= value <= 255 for value in row["pixels"]))

    def test_reproducibility(self):
        self.assertEqual(build_images(42), build_images(42))
        self.assertNotEqual(build_images(42), build_images(43))

    def test_manifest_and_generated_files(self):
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory)
            manifest = prepare_datasets(output)
            self.assertEqual(manifest["counts"], {
                "images_train": 48, "images_validation": 16,
                "text_train": 9, "text_validation": 3,
            })
            for name, count in manifest["counts"].items():
                rows = [json.loads(line) for line in (output / f"{name}.jsonl").read_text().splitlines()]
                self.assertEqual(len(rows), count)
            self.assertEqual(json.loads((output / "manifest.json").read_text()), manifest)
