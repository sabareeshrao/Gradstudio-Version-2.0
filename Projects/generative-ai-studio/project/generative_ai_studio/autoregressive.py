"""A learned bigram language model and autoregressive sampler."""

import torch
from torch import nn

from .text_data import BOS, EOS, PAD, Vocabulary


class BigramLM(nn.Module):
    def __init__(self, vocab_size: int):
        super().__init__()
        self.logits = nn.Embedding(vocab_size, vocab_size)

    def forward(self, token_ids: torch.Tensor) -> torch.Tensor:
        return self.logits(token_ids)


@torch.no_grad()
def generate(model: BigramLM, vocabulary: Vocabulary, prompt: str = "",
             max_new_tokens: int = 24, temperature: float = 1.0, seed: int = 42) -> dict:
    if max_new_tokens < 1:
        raise ValueError("Maximum new tokens must be positive.")
    if not 0 < temperature < float("inf"):
        raise ValueError("Temperature must be positive and finite.")
    model.eval()
    tokens = [BOS, *vocabulary.encode(prompt, boundaries=False)]
    random = torch.Generator().manual_seed(seed)
    generated = []
    stopped = False
    for _ in range(max_new_tokens):
        current = torch.tensor([tokens[-1]], dtype=torch.long)
        scores = model(current).squeeze(0) / temperature
        scores[PAD] = scores[BOS] = float("-inf")
        probabilities = torch.softmax(scores, dim=-1)
        next_id = int(torch.multinomial(probabilities, 1, generator=random).item())
        if next_id == EOS:
            stopped = True
            break
        generated.append(next_id)
        tokens.append(next_id)
    return {
        "prompt": prompt,
        "continuation": vocabulary.decode(generated),
        "generated_ids": generated,
        "stopped_on_eos": stopped,
    }
