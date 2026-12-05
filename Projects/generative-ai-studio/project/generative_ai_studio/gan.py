"""Unconditional GAN components for normalized 8x8 grayscale images."""

import torch
from torch import nn
from torch.nn import functional as F

from .image_data import INPUT_DIM


class Generator(nn.Module):
    def __init__(self, noise_dim: int = 16, hidden_dim: int = 64):
        super().__init__()
        if noise_dim < 1 or hidden_dim < 1:
            raise ValueError("Noise and hidden dimensions must be positive.")
        self.noise_dim = noise_dim
        self.network = nn.Sequential(
            nn.Linear(noise_dim, hidden_dim),
            nn.LeakyReLU(0.2),
            nn.Linear(hidden_dim, hidden_dim),
            nn.LeakyReLU(0.2),
            nn.Linear(hidden_dim, INPUT_DIM),
            nn.Sigmoid(),
        )

    def forward(self, noise: torch.Tensor) -> torch.Tensor:
        return self.network(noise)


class Discriminator(nn.Module):
    def __init__(self, hidden_dim: int = 64):
        super().__init__()
        self.network = nn.Sequential(
            nn.Linear(INPUT_DIM, hidden_dim),
            nn.LeakyReLU(0.2),
            nn.Linear(hidden_dim, hidden_dim),
            nn.LeakyReLU(0.2),
            nn.Linear(hidden_dim, 1),
        )

    def forward(self, images: torch.Tensor) -> torch.Tensor:
        return self.network(images).squeeze(-1)


def discriminator_step(generator, discriminator, real, noise, optimizer) -> float:
    optimizer.zero_grad(set_to_none=True)
    fake = generator(noise).detach()
    real_logits = discriminator(real)
    fake_logits = discriminator(fake)
    real_loss = F.binary_cross_entropy_with_logits(real_logits, torch.ones_like(real_logits))
    fake_loss = F.binary_cross_entropy_with_logits(fake_logits, torch.zeros_like(fake_logits))
    loss = (real_loss + fake_loss) / 2
    loss.backward()
    optimizer.step()
    return float(loss.detach())


def generator_step(generator, discriminator, noise, optimizer) -> float:
    optimizer.zero_grad(set_to_none=True)
    discriminator.zero_grad(set_to_none=True)
    original_flags = [parameter.requires_grad for parameter in discriminator.parameters()]
    discriminator.requires_grad_(False)
    try:
        fake_logits = discriminator(generator(noise))
        loss = F.binary_cross_entropy_with_logits(fake_logits, torch.ones_like(fake_logits))
        loss.backward()
        optimizer.step()
    finally:
        for parameter, flag in zip(discriminator.parameters(), original_flags):
            parameter.requires_grad_(flag)
    return float(loss.detach())
