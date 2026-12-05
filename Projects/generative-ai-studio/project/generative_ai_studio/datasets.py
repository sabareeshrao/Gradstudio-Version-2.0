"""Prepare deterministic toy image and text datasets."""

import json
import random
from pathlib import Path

LABELS = ("horizontal", "vertical", "diagonal", "box")
SIZE = 8
SAMPLES_PER_LABEL = 16
TRAIN_FRACTION = 0.75
DEFAULT_SEED = 42


def make_image(label: str, rng: random.Random) -> list[int]:
    """Generate a small grayscale pattern with random brightness."""
    if label not in LABELS:
        raise ValueError(f"Unknown image label: {label}")
    position = rng.randrange(1, SIZE - 1)
    pixels = []
    for row in range(SIZE):
        for col in range(SIZE):
            if label == "horizontal":
                lit = row == position
            elif label == "vertical":
                lit = col == position
            elif label == "diagonal":
                lit = col == (row + position) % SIZE
            else:
                lit = (1 <= row <= 6 and col in (1, 6)) or (
                    1 <= col <= 6 and row in (1, 6)
                )
            pixels.append(rng.randrange(180, 256) if lit else rng.randrange(0, 16))
    return pixels


def split_records(records: list[dict], rng: random.Random) -> tuple[list, list]:
    shuffled = records.copy()
    rng.shuffle(shuffled)
    cutoff = int(len(shuffled) * TRAIN_FRACTION)
    return shuffled[:cutoff], shuffled[cutoff:]


def build_images(seed: int = DEFAULT_SEED) -> tuple[list, list]:
    rng = random.Random(seed)
    train, validation = [], []
    for label in LABELS:
        records = [
            {"id": f"{label}-{i:02d}", "label": label, "pixels": make_image(label, rng)}
            for i in range(SAMPLES_PER_LABEL)
        ]
        group_train, group_validation = split_records(records, rng)
        train.extend(group_train)
        validation.extend(group_validation)
    return train, validation


def build_text(corpus: Path, seed: int = DEFAULT_SEED) -> tuple[list, list]:
    sentences = [line.strip() for line in corpus.read_text(encoding="utf-8").splitlines()]
    unique = list(dict.fromkeys(line for line in sentences if line))
    records = [{"id": f"text-{i:02d}", "text": text} for i, text in enumerate(unique)]
    if len(records) < 4:
        raise ValueError("Corpus must contain at least four unique sentences.")
    return split_records(records, random.Random(seed))


def write_jsonl(path: Path, records: list[dict]) -> None:
    with path.open("w", encoding="utf-8") as stream:
        for record in records:
            stream.write(json.dumps(record) + "\n")


def prepare_datasets(output: Path, seed: int = DEFAULT_SEED) -> dict:
    corpus = Path(__file__).resolve().parents[1] / "data" / "corpus.txt"
    image_train, image_validation = build_images(seed)
    text_train, text_validation = build_text(corpus, seed)
    output.mkdir(parents=True, exist_ok=True)
    datasets = {
        "images_train": image_train,
        "images_validation": image_validation,
        "text_train": text_train,
        "text_validation": text_validation,
    }
    for name, records in datasets.items():
        write_jsonl(output / f"{name}.jsonl", records)
    manifest = {
        "seed": seed,
        "image_shape": [SIZE, SIZE],
        "image_value_range": [0, 255],
        "labels": list(LABELS),
        "train_fraction": TRAIN_FRACTION,
        "counts": {name: len(records) for name, records in datasets.items()},
        "source": "Synthetic grayscale patterns and original toy text",
    }
    (output / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    return manifest
