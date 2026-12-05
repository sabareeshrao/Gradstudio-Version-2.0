"""A small variational autoencoder for the 8x8 learning dataset."""

import torch
from torch import nn
from torch.nn import functional as F

from .image_data import INPUT_DIM


class VAE(nn.Module):
    def __init__(self, latent_dim: int = 4, hidden_dim: int = 64):
        super().__init__()
        if latent_dim < 1 or hidden_dim < 1:
            raise ValueError("Latent and hidden dimensions must be positive.")
        self.latent_dim = latent_dim
        self.encoder = nn.Sequential(nn.Linear(INPUT_DIM, hidden_dim), nn.ReLU())
        self.mean = nn.Linear(hidden_dim, latent_dim)
        self.log_variance = nn.Linear(hidden_dim, latent_dim)
        self.decoder = nn.Sequential(
            nn.Linear(latent_dim, hidden_dim),
            nn.ReLU(),
            nn.Linear(hidden_dim, INPUT_DIM),
        )

    def encode(self, images: torch.Tensor) -> tuple[torch.Tensor, torch.Tensor]:
        hidden = self.encoder(images)
        return self.mean(hidden), self.log_variance(hidden).clamp(-10, 10)

    @staticmethod
    def reparameterize(mean: torch.Tensor, log_variance: torch.Tensor) -> torch.Tensor:
        std = torch.exp(0.5 * log_variance)
        epsilon = torch.randn_like(std)
        return mean + epsilon * std

    def decode(self, latent: torch.Tensor) -> torch.Tensor:
        return self.decoder(latent)

    def forward(self, images: torch.Tensor) -> tuple[torch.Tensor, torch.Tensor, torch.Tensor]:
        mean, log_variance = self.encode(images)
        latent = self.reparameterize(mean, log_variance)
        return self.decode(latent), mean, log_variance


def loss_terms(logits: torch.Tensor, images: torch.Tensor, mean: torch.Tensor,
               log_variance: torch.Tensor) -> tuple[torch.Tensor, torch.Tensor]:
    batch_size = images.shape[0]
    reconstruction = F.binary_cross_entropy_with_logits(logits, images, reduction="sum") / batch_size
    kl = -0.5 * (1 + log_variance - mean.square() - log_variance.exp()).sum() / batch_size
    return reconstruction, kl
