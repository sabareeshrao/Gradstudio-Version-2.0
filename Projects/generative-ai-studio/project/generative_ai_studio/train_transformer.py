"""Train the decoder-only Transformer on existing text splits."""

import json
import math
from pathlib import Path

import torch
from torch.nn import functional as F

from .datasets import write_jsonl
from .sequence_data import make_sequence_loaders
from .text_data import PAD
from .transformer import TransformerLM, generate_sequence


def sequence_epoch(model, loader, optimizer=None) -> dict:
    training = optimizer is not None
    model.train(training)
    loss_total = 0.0
    count = 0
    with torch.set_grad_enabled(training):
        for inputs, targets in loader:
            valid_tokens = int((targets != PAD).sum())
            if not valid_tokens:
                continue
            if training:
                optimizer.zero_grad(set_to_none=True)
            logits = model(inputs)
            loss = F.cross_entropy(logits.reshape(-1, logits.shape[-1]),
                                   targets.reshape(-1), ignore_index=PAD, reduction="sum")
            if training:
                (loss / valid_tokens).backward()
                torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
                optimizer.step()
            loss_total += float(loss.detach())
            count += valid_tokens
    if not count:
        raise ValueError("No non-padding tokens were available.")
    average = loss_total / count
    return {"nll": average, "perplexity": math.exp(average), "tokens": count}


def train_transformer(data_dir: Path, output: Path, epochs: int = 40,
                      batch_size: int = 4, context_size: int = 16, seed: int = 42) -> dict:
    if epochs < 1:
        raise ValueError("Epochs must be positive.")
    torch.manual_seed(seed)
    vocabulary, train_loader, validation_loader = make_sequence_loaders(
        data_dir, context_size, batch_size, seed)
    config = {"vocab_size": len(vocabulary), "context_size": context_size,
              "d_model": 32, "heads": 4, "layers": 2}
    model = TransformerLM(**config)
    optimizer = torch.optim.AdamW(model.parameters(), lr=0.001)
    history = []
    for epoch in range(1, epochs + 1):
        history.append({
            "epoch": epoch,
            "train": sequence_epoch(model, train_loader, optimizer),
            "validation": sequence_epoch(model, validation_loader),
        })

    output.mkdir(parents=True, exist_ok=True)
    torch.save({"model_state": model.state_dict(), "config": config, "seed": seed},
               output / "transformer.pt")
    (output / "vocab.json").write_text(json.dumps(vocabulary.tokens, indent=2) + "\n",
                                      encoding="utf-8")
    write_jsonl(output / "samples.jsonl", [
        generate_sequence(model, vocabulary, prompt, seed=seed + i)
        for i, prompt in enumerate(["", "a model", "a neural", "a dataset"])
    ])
    report = {
        "seed": seed, "epochs": epochs, "batch_size": batch_size,
        "config": config, "history": history,
        "limitation": "Tiny educational corpus; perplexity is not general language ability.",
    }
    (output / "metrics.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    return report
