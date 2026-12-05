"""A compact decoder-only Transformer with explicit causal self-attention."""

import math

import torch
from torch import nn

from .text_data import BOS, EOS, PAD, Vocabulary


class CausalSelfAttention(nn.Module):
    def __init__(self, d_model: int, heads: int, context_size: int):
        super().__init__()
        if heads < 1 or d_model < 1 or d_model % heads != 0:
            raise ValueError("Model dimension must be divisible by the number of heads.")
        self.heads = heads
        self.head_dim = d_model // heads
        self.qkv = nn.Linear(d_model, 3 * d_model)
        self.projection = nn.Linear(d_model, d_model)
        self.register_buffer("causal_mask", torch.ones(context_size, context_size,
                                                         dtype=torch.bool).tril(),
                             persistent=False)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        batch, length, width = x.shape
        q, k, v = self.qkv(x).chunk(3, dim=-1)
        q = q.reshape(batch, length, self.heads, self.head_dim).transpose(1, 2)
        k = k.reshape(batch, length, self.heads, self.head_dim).transpose(1, 2)
        v = v.reshape(batch, length, self.heads, self.head_dim).transpose(1, 2)
        scores = (q @ k.transpose(-2, -1)) / math.sqrt(self.head_dim)
        weights = torch.softmax(scores.masked_fill(~self.causal_mask[:length, :length], float("-inf")), dim=-1)
        attended = weights @ v
        attended = attended.transpose(1, 2).contiguous().reshape(batch, length, width)
        return self.projection(attended)


class DecoderBlock(nn.Module):
    def __init__(self, d_model: int, heads: int, context_size: int):
        super().__init__()
        self.norm1 = nn.LayerNorm(d_model)
        self.attention = CausalSelfAttention(d_model, heads, context_size)
        self.norm2 = nn.LayerNorm(d_model)
        self.feed_forward = nn.Sequential(
            nn.Linear(d_model, 4 * d_model),
            nn.GELU(),
            nn.Linear(4 * d_model, d_model),
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        x = x + self.attention(self.norm1(x))
        return x + self.feed_forward(self.norm2(x))


class TransformerLM(nn.Module):
    def __init__(self, vocab_size: int, context_size: int = 16,
                 d_model: int = 32, heads: int = 4, layers: int = 2):
        super().__init__()
        if vocab_size < 4 or context_size < 1 or layers < 1:
            raise ValueError("Invalid vocabulary, context size or layer count.")
        self.context_size = context_size
        self.token_embedding = nn.Embedding(vocab_size, d_model)
        self.position_embedding = nn.Embedding(context_size, d_model)
        self.blocks = nn.Sequential(*[
            DecoderBlock(d_model, heads, context_size) for _ in range(layers)
        ])
        self.norm = nn.LayerNorm(d_model)
        self.output = nn.Linear(d_model, vocab_size)

    def forward(self, token_ids: torch.Tensor) -> torch.Tensor:
        _, length = token_ids.shape
        if not 1 <= length <= self.context_size:
            raise ValueError("Input length exceeds the configured context window.")
        positions = torch.arange(length, device=token_ids.device)
        x = self.token_embedding(token_ids) + self.position_embedding(positions)
        return self.output(self.norm(self.blocks(x)))


@torch.no_grad()
def generate_sequence(model: TransformerLM, vocabulary: Vocabulary, prompt: str = "",
                      max_new_tokens: int = 24, temperature: float = 1.0, seed: int = 42) -> dict:
    if max_new_tokens < 1 or not 0 < temperature < float("inf"):
        raise ValueError("Token cap and temperature must be positive and finite.")
    model.eval()
    tokens = [BOS, *vocabulary.encode(prompt, boundaries=False)]
    random = torch.Generator().manual_seed(seed)
    generated = []
    stopped = False
    for _ in range(max_new_tokens):
        context = torch.tensor([tokens[-model.context_size:]], dtype=torch.long)
        scores = model(context)[0, -1] / temperature
        scores[PAD] = scores[BOS] = float("-inf")
        next_id = int(torch.multinomial(torch.softmax(scores, dim=-1), 1, generator=random))
        if next_id == EOS:
            stopped = True
            break
        tokens.append(next_id)
        generated.append(next_id)
    return {
        "prompt": prompt,
        "continuation": vocabulary.decode(generated),
        "generated_ids": generated,
        "stopped_on_eos": stopped,
    }
