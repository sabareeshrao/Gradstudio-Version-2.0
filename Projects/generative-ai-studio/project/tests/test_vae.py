import json
import math
import tempfile
from pathlib import Path
import unittest

try:
    import torch
except ImportError:
    torch = None


@unittest.skipIf(torch is None, "Install the models extra to run VAE tests")
class VAETests(unittest.TestCase):
    def test_shapes_and_gradients(self):
        from generative_ai_studio.vae import VAE, loss_terms

        torch.manual_seed(42)
        model = VAE(latent_dim=4)
        images = torch.rand(8, 64)
        logits, mean, log_variance = model(images)
        self.assertEqual(tuple(logits.shape), (8, 64))
        self.assertEqual(tuple(mean.shape), (8, 4))
        self.assertEqual(tuple(log_variance.shape), (8, 4))
        reconstruction, kl = loss_terms(logits, images, mean, log_variance)
        loss = reconstruction + kl
        self.assertTrue(torch.isfinite(loss))
        loss.backward()
        self.assertTrue(all(p.grad is not None for p in model.parameters()))

    def test_known_loss(self):
        from generative_ai_studio.vae import loss_terms

        logits = torch.zeros(2, 64)
        images = torch.zeros(2, 64)
        mean = torch.zeros(2, 4)
        log_variance = torch.zeros(2, 4)
        reconstruction, kl = loss_terms(logits, images, mean, log_variance)
        self.assertAlmostEqual(float(reconstruction), 64 * math.log(2), places=4)
        self.assertAlmostEqual(float(kl), 0.0, places=6)

    def test_training_and_artifacts(self):
        from generative_ai_studio.datasets import prepare_datasets
        from generative_ai_studio.train_vae import train_vae

        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            prepare_datasets(root / "data")
            output = root / "vae"
            report = train_vae(root / "data", output, epochs=1, batch_size=8)
            self.assertEqual(len(report["history"]), 1)
            self.assertTrue(math.isfinite(report["history"][0]["train"]["total"]))
            self.assertTrue((output / "vae.pt").is_file())
            samples = [json.loads(line) for line in
                       (output / "samples.jsonl").read_text().splitlines()]
            self.assertEqual(len(samples), 8)
            self.assertTrue(all(len(row["pixels"]) == 64 for row in samples))
            self.assertTrue((output / "reconstructions.jsonl").is_file())
            self.assertTrue((output / "metrics.json").is_file())
