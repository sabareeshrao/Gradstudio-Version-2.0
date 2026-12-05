"""Train the bigram model and retain reusable vocabulary and artifacts."""

import json
import math
from pathlib import Path

import torch
from torch.nn import functional as F

from .autoregressive import BigramLM, generate
from .datasets import write_jsonl
from .text_data import make_text_loaders


def run_text_epoch(model, loader, optimizer=None) -> dict:
    training = optimizer is not None
    model.train(training)
    loss_total = 0.0
    token_count = 0
    with torch.set_grad_enabled(training):
        for inputs, targets in loader:
            if training:
                optimizer.zero_grad(set_to_none=True)
            logits = model(inputs)
            loss = F.cross_entropy(logits, targets, reduction="sum")
            if training:
                (loss / targets.numel()).backward()
                optimizer.step()
            loss_total += float(loss.detach())
            token_count += targets.numel()
    average = loss_total / token_count
    return {"nll": average, "perplexity": math.exp(average), "tokens": token_count}


def train_text(data_dir: Path, output: Path, epochs: int = 80,
               batch_size: int = 16, seed: int = 42) -> dict:
    if epochs < 1:
        raise ValueError("Epochs must be positive.")
    torch.manual_seed(seed)
    vocabulary, train_loader, validation_loader = make_text_loaders(data_dir, batch_size, seed)
    model = BigramLM(len(vocabulary))
    optimizer = torch.optim.Adam(model.parameters(), lr=0.03)
    history = []
    for epoch in range(1, epochs + 1):
        history.append({
            "epoch": epoch,
            "train": run_text_epoch(model, train_loader, optimizer),
            "validation": run_text_epoch(model, validation_loader),
        })

    output.mkdir(parents=True, exist_ok=True)
    (output / "vocab.json").write_text(
        json.dumps(vocabulary.tokens, indent=2) + "\n", encoding="utf-8")
    torch.save({
        "model_state": model.state_dict(),
        "vocab_size": len(vocabulary),
        "seed": seed,
        "architecture": "bigram",
    }, output / "bigram.pt")
    write_jsonl(output / "samples.jsonl", [
        generate(model, vocabulary, prompt, seed=seed + index)
        for index, prompt in enumerate(["", "a model", "a neural", "a dataset"])
    ])

    report = {
        "seed": seed,
        "epochs": epochs,
        "batch_size": batch_size,
        "vocab_size": len(vocabulary),
        "history": history,
        "limitation": "Bigram context is one token; unseen vocabulary maps to UNK.",
    }
    (output / "metrics.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    return report
