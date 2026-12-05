import json
import math
import tempfile
from pathlib import Path
import unittest

try:
    import torch
except ImportError:
    torch = None


@unittest.skipIf(torch is None, "Install the models extra to run Transformer tests")
class TransformerTests(unittest.TestCase):
    def test_windows_and_padding(self):
        from generative_ai_studio.sequence_data import make_windows
        from generative_ai_studio.text_data import PAD, Vocabulary

        words = ["a model learns"]
        vocabulary = Vocabulary.fit(words)
        ids = vocabulary.encode(words[0])
        x, y = make_windows(words, vocabulary, context_size=8).tensors
        self.assertEqual(x[0, :4].tolist(), ids[:-1])
        self.assertEqual(y[0, :4].tolist(), ids[1:])
        self.assertEqual(y[0, 4:].tolist(), [PAD] * 4)

    def test_future_tokens_cannot_change_prefix_logits(self):
        from generative_ai_studio.transformer import TransformerLM

        torch.manual_seed(42)
        model = TransformerLM(12, context_size=8)
        model.eval()
        first = torch.tensor([[1, 4, 5, 6]])
        second = torch.tensor([[1, 4, 9, 10]])
        with torch.no_grad():
            logits_a = model(first)
            logits_b = model(second)
        self.assertTrue(torch.allclose(logits_a[:, :2], logits_b[:, :2], atol=1e-6))

    def test_batched_logits_and_gradients(self):
        from generative_ai_studio.transformer import TransformerLM

        model = TransformerLM(12, context_size=8)
        tokens = torch.tensor([[1, 4, 5], [1, 7, 8]])
        logits = model(tokens)
        self.assertEqual(tuple(logits.shape), (2, 3, 12))
        logits.square().mean().backward()
        self.assertIsNotNone(model.blocks[0].attention.qkv.weight.grad)

    def test_generation_eos_and_context_crop(self):
        from generative_ai_studio.text_data import EOS, Vocabulary
        from generative_ai_studio.transformer import TransformerLM, generate_sequence

        vocabulary = Vocabulary.fit(["a model learns"])
        model = TransformerLM(len(vocabulary), context_size=2)
        with torch.no_grad():
            model.output.weight.zero_()
            model.output.bias.fill_(-100.0)
            model.output.bias[EOS] = 100.0
        result = generate_sequence(model, vocabulary, "a model learns", max_new_tokens=5)
        self.assertEqual(result["generated_ids"], [])
        self.assertTrue(result["stopped_on_eos"])

    def test_training_and_padding_metrics(self):
        from generative_ai_studio.train_transformer import train_transformer

        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            data = root / "data"
            data.mkdir()
            for split, sentence in [("train", "a model learns"), ("validation", "a new model")]:
                (data / f"text_{split}.jsonl").write_text(
                    json.dumps({"text": sentence}) + "\n", encoding="utf-8")
            output = root / "transformer"
            report = train_transformer(data, output, epochs=1, context_size=8, batch_size=2)
            row = report["history"][0]
            self.assertEqual(row["train"]["tokens"], 4)
            self.assertEqual(row["validation"]["tokens"], 4)
            self.assertTrue(math.isfinite(row["validation"]["perplexity"]))
            self.assertTrue((output / "transformer.pt").is_file())
            self.assertNotIn("new", json.loads((output / "vocab.json").read_text()))
            self.assertEqual(len((output / "samples.jsonl").read_text().splitlines()), 4)
