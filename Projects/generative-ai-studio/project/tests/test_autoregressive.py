import json
import math
import tempfile
from pathlib import Path
import unittest

try:
    import torch
except ImportError:
    torch = None


@unittest.skipIf(torch is None, "Install the models extra to run text model tests")
class AutoregressiveTests(unittest.TestCase):
    def test_vocabulary_boundaries_and_unknown(self):
        from generative_ai_studio.text_data import BOS, EOS, UNK, Vocabulary

        vocabulary = Vocabulary.fit(["A model learns."])
        ids = vocabulary.encode("a unseen")
        self.assertEqual(ids[0], BOS)
        self.assertEqual(ids[-1], EOS)
        self.assertEqual(ids[2], UNK)

    def test_targets_are_shifted_one_token(self):
        from generative_ai_studio.text_data import Vocabulary, make_pairs

        vocabulary = Vocabulary.fit(["a model learns"])
        ids = vocabulary.encode("a model learns")
        inputs, targets = make_pairs(["a model learns"], vocabulary).tensors
        self.assertEqual(inputs.tolist(), ids[:-1])
        self.assertEqual(targets.tolist(), ids[1:])

    def test_logits_and_cross_entropy(self):
        from generative_ai_studio.autoregressive import BigramLM

        model = BigramLM(12)
        logits = model(torch.tensor([1, 4, 5]))
        self.assertEqual(tuple(logits.shape), (3, 12))
        loss = torch.nn.functional.cross_entropy(logits, torch.tensor([4, 5, 2]))
        loss.backward()
        self.assertTrue(torch.isfinite(loss))
        self.assertIsNotNone(model.logits.weight.grad)

    def test_generation_stops_on_eos(self):
        from generative_ai_studio.autoregressive import BigramLM, generate
        from generative_ai_studio.text_data import EOS, Vocabulary

        vocabulary = Vocabulary.fit(["a model"])
        model = BigramLM(len(vocabulary))
        with torch.no_grad():
            model.logits.weight.fill_(-100.0)
            model.logits.weight[:, EOS] = 100.0
        result = generate(model, vocabulary, "a", max_new_tokens=6)
        self.assertTrue(result["stopped_on_eos"])
        self.assertEqual(result["generated_ids"], [])

    def test_training_artifacts_and_train_only_vocabulary(self):
        from generative_ai_studio.train_text import train_text

        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            data = root / "data"
            data.mkdir()
            (data / "text_train.jsonl").write_text(
                json.dumps({"text": "a model learns"}) + "\n", encoding="utf-8")
            (data / "text_validation.jsonl").write_text(
                json.dumps({"text": "a novel learns"}) + "\n", encoding="utf-8")
            output = root / "text"
            report = train_text(data, output, epochs=1, batch_size=2)
            words = json.loads((output / "vocab.json").read_text(encoding="utf-8"))
            self.assertNotIn("novel", words)
            self.assertTrue(math.isfinite(report["history"][0]["validation"]["perplexity"]))
            self.assertTrue((output / "bigram.pt").is_file())
            samples = (output / "samples.jsonl").read_text(encoding="utf-8").splitlines()
            self.assertEqual(len(samples), 4)
