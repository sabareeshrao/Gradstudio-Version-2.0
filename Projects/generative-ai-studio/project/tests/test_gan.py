import json
import math
import tempfile
from pathlib import Path
import unittest

try:
    import torch
except ImportError:
    torch = None


@unittest.skipIf(torch is None, "Install the models extra to run GAN tests")
class GANTests(unittest.TestCase):
    def test_model_shapes_and_range(self):
        from generative_ai_studio.gan import Discriminator, Generator

        torch.manual_seed(42)
        generator = Generator(noise_dim=16)
        discriminator = Discriminator()
        fake = generator(torch.randn(8, 16))
        self.assertEqual(tuple(fake.shape), (8, 64))
        self.assertTrue(bool(((fake >= 0) & (fake <= 1)).all()))
        self.assertEqual(tuple(discriminator(fake).shape), (8,))

    def test_discriminator_step_isolates_generator(self):
        from generative_ai_studio.gan import Discriminator, Generator, discriminator_step

        torch.manual_seed(42)
        generator, discriminator = Generator(), Discriminator()
        optimizer = torch.optim.Adam(discriminator.parameters(), lr=0.001)
        before = [parameter.detach().clone() for parameter in generator.parameters()]
        loss = discriminator_step(generator, discriminator, torch.rand(8, 64),
                                  torch.randn(8, 16), optimizer)
        self.assertTrue(math.isfinite(loss))
        self.assertTrue(all(parameter.grad is None for parameter in generator.parameters()))
        self.assertTrue(all(torch.equal(parameter, old)
                            for parameter, old in zip(generator.parameters(), before)))

    def test_generator_step_isolates_discriminator(self):
        from generative_ai_studio.gan import Discriminator, Generator, generator_step

        torch.manual_seed(42)
        generator, discriminator = Generator(), Discriminator()
        optimizer = torch.optim.Adam(generator.parameters(), lr=0.001)
        before = [parameter.detach().clone() for parameter in discriminator.parameters()]
        loss = generator_step(generator, discriminator, torch.randn(8, 16), optimizer)
        self.assertTrue(math.isfinite(loss))
        self.assertTrue(all(parameter.grad is None for parameter in discriminator.parameters()))
        self.assertTrue(all(parameter.requires_grad for parameter in discriminator.parameters()))
        self.assertTrue(all(torch.equal(parameter, old)
                            for parameter, old in zip(discriminator.parameters(), before)))
        self.assertTrue(any(parameter.grad is not None for parameter in generator.parameters()))

    def test_training_and_artifacts(self):
        from generative_ai_studio.datasets import prepare_datasets
        from generative_ai_studio.train_gan import train_gan

        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            prepare_datasets(root / "data")
            output = root / "gan"
            report = train_gan(root / "data", output, epochs=1, batch_size=8)
            self.assertEqual(len(report["history"]), 1)
            entry = report["history"][0]
            self.assertTrue(math.isfinite(entry["generator_loss"]))
            self.assertTrue(math.isfinite(entry["discriminator_loss"]))
            for score in entry["validation_scores"].values():
                self.assertTrue(0 <= score <= 1)
            self.assertTrue((output / "gan.pt").is_file())
            self.assertTrue((output / "metrics.json").is_file())
            samples = [json.loads(line) for line in
                       (output / "samples.jsonl").read_text().splitlines()]
            self.assertEqual(len(samples), 8)
            for sample in samples:
                self.assertEqual(len(sample["pixels"]), 64)
                self.assertTrue(all(0 <= pixel <= 255 for pixel in sample["pixels"]))
