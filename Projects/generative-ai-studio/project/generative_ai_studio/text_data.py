"""Tokenize the Phase 2 text records without fitting on validation data."""

import json
import re
from pathlib import Path

import torch
from torch.utils.data import DataLoader, TensorDataset

SPECIAL_TOKENS = ("<pad>", "<bos>", "<eos>", "<unk>")
PAD, BOS, EOS, UNK = range(len(SPECIAL_TOKENS))


def tokenize(text: str) -> list[str]:
    return re.findall(r"\w+|[^\w\s]", text.lower())


def read_texts(path: Path) -> list[str]:
    texts = []
    with path.open(encoding="utf-8") as stream:
        for number, line in enumerate(stream, start=1):
            if not line.strip():
                continue
            text = json.loads(line).get("text")
            if not isinstance(text, str) or not text.strip():
                raise ValueError(f"{path.name}:{number}: expected nonempty text")
            texts.append(text)
    if not texts:
        raise ValueError(f"No text records in {path}")
    return texts


class Vocabulary:
    def __init__(self, tokens: list[str]):
        if tuple(tokens[:len(SPECIAL_TOKENS)]) != SPECIAL_TOKENS:
            raise ValueError("Vocabulary must begin with the reserved tokens.")
        if len(tokens) != len(set(tokens)):
            raise ValueError("Vocabulary tokens must be unique.")
        self.tokens = list(tokens)
        self.index = {token: i for i, token in enumerate(self.tokens)}

    @classmethod
    def fit(cls, texts: list[str]) -> "Vocabulary":
        words = sorted({token for text in texts for token in tokenize(text)})
        return cls(list(SPECIAL_TOKENS) + words)

    def __len__(self) -> int:
        return len(self.tokens)

    def encode(self, text: str, boundaries: bool = True) -> list[int]:
        ids = [self.index.get(token, UNK) for token in tokenize(text)]
        return [BOS, *ids, EOS] if boundaries else ids

    def decode(self, ids: list[int]) -> str:
        return " ".join(self.tokens[i] for i in ids if i not in (PAD, BOS, EOS))


def make_pairs(texts: list[str], vocabulary: Vocabulary) -> TensorDataset:
    inputs, targets = [], []
    for text in texts:
        ids = vocabulary.encode(text)
        inputs.extend(ids[:-1])
        targets.extend(ids[1:])
    return TensorDataset(torch.tensor(inputs, dtype=torch.long),
                         torch.tensor(targets, dtype=torch.long))


def make_text_loaders(data_dir: Path, batch_size: int, seed: int):
    if batch_size < 1:
        raise ValueError("Batch size must be positive.")
    train = read_texts(data_dir / "text_train.jsonl")
    validation = read_texts(data_dir / "text_validation.jsonl")
    vocabulary = Vocabulary.fit(train)
    generator = torch.Generator().manual_seed(seed)
    train_loader = DataLoader(make_pairs(train, vocabulary), batch_size=batch_size,
                              shuffle=True, generator=generator)
    validation_loader = DataLoader(make_pairs(validation, vocabulary), batch_size=batch_size)
    return vocabulary, train_loader, validation_loader
