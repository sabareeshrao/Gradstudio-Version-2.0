"""Train an unconditional GAN on the Phase 2 image data."""

import json
from pathlib import Path

import torch

from .datasets import write_jsonl
from .gan import Discriminator, Generator, discriminator_step, generator_step
from .image_data import IMAGE_SIZE, make_loaders


def evaluate_scores(generator, discriminator, loader, noise_dim, seed) -> dict:
    """Report discriminator scores; these are diagnostics, not quality metrics."""
    generator.eval()
    discriminator.eval()
    random = torch.Generator().manual_seed(seed)
    real_total = fake_total = 0.0
    count = 0
    with torch.no_grad():
        for (images,) in loader:
            noise = torch.randn(images.shape[0], noise_dim, generator=random)
            real_total += float(torch.sigmoid(discriminator(images)).sum())
            fake_total += float(torch.sigmoid(discriminator(generator(noise))).sum())
            count += images.shape[0]
    return {"real_mean_score": real_total / count, "fake_mean_score": fake_total / count}


def train_gan(data_dir: Path, output: Path, epochs: int = 30,
              batch_size: int = 8, noise_dim: int = 16, seed: int = 42) -> dict:
    if epochs < 1 or noise_dim < 1:
        raise ValueError("Epochs and noise dimension must be positive.")
    torch.manual_seed(seed)
    train_loader, validation_loader = make_loaders(data_dir, batch_size, seed)
    generator = Generator(noise_dim=noise_dim)
    discriminator = Discriminator()
    g_optimizer = torch.optim.Adam(generator.parameters(), lr=0.0002, betas=(0.5, 0.999))
    d_optimizer = torch.optim.Adam(discriminator.parameters(), lr=0.0002, betas=(0.5, 0.999))
    history = []

    for epoch in range(1, epochs + 1):
        generator.train()
        discriminator.train()
        g_total = d_total = 0.0
        count = 0
        for (real,) in train_loader:
            size = real.shape[0]
            discriminator_loss = discriminator_step(
                generator, discriminator, real, torch.randn(size, noise_dim), d_optimizer)
            generator_loss = generator_step(
                generator, discriminator, torch.randn(size, noise_dim), g_optimizer)
            d_total += discriminator_loss * size
            g_total += generator_loss * size
            count += size
        history.append({
            "epoch": epoch,
            "discriminator_loss": d_total / count,
            "generator_loss": g_total / count,
            "validation_scores": evaluate_scores(
                generator, discriminator, validation_loader, noise_dim, seed + 1),
        })

    output.mkdir(parents=True, exist_ok=True)
    torch.save({
        "generator_state": generator.state_dict(),
        "discriminator_state": discriminator.state_dict(),
        "noise_dim": noise_dim,
        "hidden_dim": 64,
        "image_size": IMAGE_SIZE,
        "seed": seed,
    }, output / "gan.pt")

    generator.eval()
    with torch.no_grad():
        random = torch.Generator().manual_seed(seed + 2)
        images = generator(torch.randn(8, noise_dim, generator=random))
        pixels = images.mul(255).round().clamp(0, 255).to(torch.int64).tolist()
    write_jsonl(output / "samples.jsonl", [
        {"id": f"gan-{index:02d}", "pixels": row}
        for index, row in enumerate(pixels)
    ])

    report = {
        "seed": seed,
        "epochs": epochs,
        "batch_size": batch_size,
        "noise_dim": noise_dim,
        "validation_note": "Discriminator confidence is diagnostic only, not image quality.",
        "history": history,
    }
    (output / "metrics.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    return report
