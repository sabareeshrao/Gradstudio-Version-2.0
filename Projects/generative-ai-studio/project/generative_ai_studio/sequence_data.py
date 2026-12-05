"""Build fixed-length causal language-model windows."""

from pathlib import Path

import torch
from torch.utils.data import DataLoader, TensorDataset

from .text_data import PAD, Vocabulary, read_texts


def make_windows(texts: list[str], vocabulary: Vocabulary, context_size: int) -> TensorDataset:
    if context_size < 1:
        raise ValueError("Context size must be positive.")
    inputs, targets = [], []
    for text in texts:
        ids = vocabulary.encode(text)
        for start in range(0, len(ids) - 1, context_size):
            x = ids[start:start + context_size]
            y = ids[start + 1:start + context_size + 1]
            x = x[:len(y)]
            pad_count = context_size - len(y)
            inputs.append(x + [PAD] * pad_count)
            targets.append(y + [PAD] * pad_count)
    return TensorDataset(torch.tensor(inputs, dtype=torch.long),
                         torch.tensor(targets, dtype=torch.long))


def make_sequence_loaders(data_dir: Path, context_size: int, batch_size: int, seed: int):
    if batch_size < 1:
        raise ValueError("Batch size must be positive.")
    train = read_texts(data_dir / "text_train.jsonl")
    validation = read_texts(data_dir / "text_validation.jsonl")
    vocabulary = Vocabulary.fit(train)
    random = torch.Generator().manual_seed(seed)
    train_loader = DataLoader(make_windows(train, vocabulary, context_size),
                              batch_size=batch_size, shuffle=True, generator=random)
    validation_loader = DataLoader(make_windows(validation, vocabulary, context_size),
                                   batch_size=batch_size)
    return vocabulary, train_loader, validation_loader
