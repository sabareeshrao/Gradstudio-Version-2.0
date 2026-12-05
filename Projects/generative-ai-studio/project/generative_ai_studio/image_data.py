"""Read Phase 2 grayscale JSONL records as normalized tensors."""

import json
from pathlib import Path

import torch
from torch.utils.data import DataLoader, TensorDataset

IMAGE_SIZE = 8
INPUT_DIM = IMAGE_SIZE * IMAGE_SIZE


def load_images(path: Path) -> torch.Tensor:
    rows = []
    with path.open(encoding="utf-8") as stream:
        for line_number, line in enumerate(stream, start=1):
            if not line.strip():
                continue
            record = json.loads(line)
            pixels = record.get("pixels")
            if not isinstance(pixels, list) or len(pixels) != INPUT_DIM:
                raise ValueError(f"{path.name}:{line_number}: expected 64 pixels")
            if any(type(value) is not int or not 0 <= value <= 255 for value in pixels):
                raise ValueError(f"{path.name}:{line_number}: pixel outside integer range")
            rows.append(pixels)
    if not rows:
        raise ValueError(f"No image records in {path}")
    return torch.tensor(rows, dtype=torch.float32) / 255.0


def make_loaders(data_dir: Path, batch_size: int, seed: int) -> tuple[DataLoader, DataLoader]:
    if batch_size < 1:
        raise ValueError("Batch size must be positive.")
    train = load_images(data_dir / "images_train.jsonl")
    validation = load_images(data_dir / "images_validation.jsonl")
    generator = torch.Generator().manual_seed(seed)
    train_loader = DataLoader(TensorDataset(train), batch_size=batch_size, shuffle=True,
                              generator=generator)
    validation_loader = DataLoader(TensorDataset(validation), batch_size=batch_size)
    return train_loader, validation_loader
