import json
import random
import tempfile
import unittest
from collections import Counter
from pathlib import Path

from generative_ai_studio.datasets import (
    LABELS, build_images, build_text, make_image, prepare_datasets, split_records,
)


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

    def test_split_does_not_mutate_input(self):
        records = [{"id": i} for i in range(8)]
        original = records.copy()
        split_records(records, random.Random(42))
        self.assertEqual(records, original)

    def test_unknown_label_is_rejected(self):
        with self.assertRaises(ValueError):
            make_image("unknown", random.Random(42))

    def test_text_duplicate_filter_and_disjoint_split(self):
        with tempfile.TemporaryDirectory() as directory:
            corpus = Path(directory) / "corpus.txt"
            corpus.write_text("one\ntwo\nthree\nfour\none\n\n", encoding="utf-8")
            train, validation = build_text(corpus)
            self.assertEqual((len(train), len(validation)), (3, 1))
            self.assertTrue({row["text"] for row in train}.isdisjoint(row["text"] for row in validation))
