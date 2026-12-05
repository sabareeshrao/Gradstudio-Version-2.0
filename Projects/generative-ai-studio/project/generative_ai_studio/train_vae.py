"""Train and inspect the VAE using the Phase 2 dataset."""

import json
from pathlib import Path

import torch

from .datasets import write_jsonl
from .image_data import IMAGE_SIZE, make_loaders
from .vae import VAE, loss_terms


def run_epoch(model, loader, optimizer=None) -> dict:
    training = optimizer is not None
    model.train(training)
    reconstruction_total = kl_total = 0.0
    count = 0
    with torch.set_grad_enabled(training):
        for (images,) in loader:
            if training:
                optimizer.zero_grad()
                logits, mean, log_variance = model(images)
            else:
                mean, log_variance = model.encode(images)
                logits = model.decode(mean)
            reconstruction, kl = loss_terms(logits, images, mean, log_variance)
            loss = reconstruction + kl
            if training:
                loss.backward()
                optimizer.step()
            batch_size = images.shape[0]
            count += batch_size
            reconstruction_total += float(reconstruction.detach()) * batch_size
            kl_total += float(kl.detach()) * batch_size
    return {
        "reconstruction": reconstruction_total / count,
        "kl": kl_total / count,
        "total": (reconstruction_total + kl_total) / count,
    }


def train_vae(data_dir: Path, output: Path, epochs: int = 20,
              batch_size: int = 8, latent_dim: int = 4, seed: int = 42) -> dict:
    if epochs < 1 or latent_dim < 1:
        raise ValueError("Epochs and latent dimension must be positive.")
    torch.manual_seed(seed)
    train_loader, validation_loader = make_loaders(data_dir, batch_size, seed)
    model = VAE(latent_dim=latent_dim)
    optimizer = torch.optim.Adam(model.parameters(), lr=0.001)
    history = []
    for epoch in range(1, epochs + 1):
        training = run_epoch(model, train_loader, optimizer)
        validation = run_epoch(model, validation_loader)
        history.append({
            "epoch": epoch,
            "train": training,
            "validation_mean_latent": validation,
        })

    output.mkdir(parents=True, exist_ok=True)
    torch.save({
        "model_state": model.state_dict(),
        "latent_dim": latent_dim,
        "hidden_dim": 64,
        "image_size": IMAGE_SIZE,
        "seed": seed,
    }, output / "vae.pt")

    model.eval()
    with torch.no_grad():
        generator = torch.Generator().manual_seed(seed + 1)
        latent = torch.randn(8, latent_dim, generator=generator)
        samples = torch.sigmoid(model.decode(latent))
        (validation_images,) = next(iter(validation_loader))
        mean, _ = model.encode(validation_images)
        reconstructions = torch.sigmoid(model.decode(mean))

    def to_pixels(tensor):
        return tensor.mul(255).round().clamp(0, 255).to(torch.int64).tolist()

    write_jsonl(output / "samples.jsonl", [
        {"id": f"vae-{i:02d}", "pixels": to_pixels(row)}
        for i, row in enumerate(samples)
    ])
    write_jsonl(output / "reconstructions.jsonl", [
        {"original": to_pixels(original), "reconstruction": to_pixels(reconstructed)}
        for original, reconstructed in zip(validation_images, reconstructions)
    ])

    report = {
        "seed": seed,
        "epochs": epochs,
        "batch_size": batch_size,
        "latent_dim": latent_dim,
        "validation_note": "Deterministic mean-latent reconstruction plus KL proxy",
        "history": history,
    }
    (output / "metrics.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    return report
