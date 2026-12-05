import unittest
from types import SimpleNamespace
from unittest.mock import Mock

from generative_ai_studio.llm import LLMError, LLMRequest, MockProvider
from generative_ai_studio.openai_provider import OpenAIProvider


class ProviderTests(unittest.TestCase):
    def test_request_validation(self):
        for prompt in ("", " ", "x" * 12001):
            with self.subTest(prompt_length=len(prompt)):
                with self.assertRaises(ValueError):
                    LLMRequest(prompt)
        with self.assertRaises(ValueError):
            LLMRequest("hello", max_output_tokens=0)

    def test_mock_has_explicit_provenance(self):
        result = MockProvider().generate(LLMRequest("hello"))
        self.assertEqual(result.provider, "mock")
        self.assertIsNone(result.input_tokens)
        self.assertIn("No language model", result.text)

    def test_hosted_text_can_follow_reasoning(self):
        client = Mock()
        response = SimpleNamespace(
            status="completed", model="fixture-model",
            output=[SimpleNamespace(type="reasoning")],
            output_text="A fixture answer",
            usage=SimpleNamespace(input_tokens=7, output_tokens=4),
        )
        client.responses.create.return_value = response
        provider = OpenAIProvider("fixture-model", client=client)
        result = provider.generate(LLMRequest("Explain attention", "Be concise", 64))
        self.assertEqual(result.text, "A fixture answer")
        self.assertEqual((result.input_tokens, result.output_tokens), (7, 4))
        client.responses.create.assert_called_once_with(
            model="fixture-model", input="Explain attention",
            instructions="Be concise", max_output_tokens=64, store=False,
        )


    def test_incomplete_response_and_missing_usage(self):
        client = Mock()
        client.responses.create.return_value = SimpleNamespace(
            status="incomplete", model="fixture-model",
            output_text="partial", usage=None,
        )
        result = OpenAIProvider("fixture-model", client=client).generate(LLMRequest("hello"))
        self.assertEqual(result.status, "incomplete")
        self.assertIsNone(result.output_tokens)

    def test_empty_response_is_an_error(self):
        client = Mock()
        client.responses.create.return_value = SimpleNamespace(
            status="completed", model="fixture-model", output_text="", usage=None,
        )
        with self.assertRaises(LLMError):
            OpenAIProvider("fixture-model", client=client).generate(LLMRequest("hello"))

    def test_missing_model_is_rejected_before_client_creation(self):
        with self.assertRaises(LLMError):
            OpenAIProvider("")


    def test_cli_default_mock(self):
        from contextlib import redirect_stderr, redirect_stdout
        from io import StringIO

        from generative_ai_studio.cli import main

        out, err = StringIO(), StringIO()
        with redirect_stdout(out), redirect_stderr(err):
            status = main(["ask", "hello"])
        self.assertEqual(status, 0)
        self.assertIn("Offline mock", out.getvalue())
        self.assertIn("[mock /", err.getvalue())

    def test_cli_invalid_request_returns_error(self):
        from contextlib import redirect_stderr, redirect_stdout
        from io import StringIO

        from generative_ai_studio.cli import main

        out, err = StringIO(), StringIO()
        with redirect_stdout(out), redirect_stderr(err):
            status = main(["ask", "hello", "--max-output-tokens", "0"])
        self.assertEqual(status, 2)
        self.assertEqual(out.getvalue(), "")
        self.assertIn("Generation error", err.getvalue())


    def test_local_checkpoint_contract(self):
        try:
            import torch
        except ImportError:
            self.skipTest("Install the models extra to exercise local inference.")
        import json
        import tempfile
        from pathlib import Path

        from generative_ai_studio.local_provider import LocalTransformerProvider
        from generative_ai_studio.text_data import Vocabulary
        from generative_ai_studio.transformer import TransformerLM

        vocabulary = Vocabulary.fit(["a model learns"])
        config = dict(vocab_size=len(vocabulary), context_size=4, d_model=8, heads=2, layers=1)
        model = TransformerLM(**config)
        with torch.no_grad():
            model.output.weight.zero_()
            model.output.bias.fill_(-100.0)
            model.output.bias[vocabulary.index["a"]] = 100.0
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            torch.save({"config": config, "model_state": model.state_dict()}, root / "transformer.pt")
            (root / "vocab.json").write_text(json.dumps(vocabulary.tokens), encoding="utf-8")
            provider = LocalTransformerProvider(root)
            result = provider.generate(LLMRequest("a", max_output_tokens=16))
            self.assertEqual(result.provider, "local")
            self.assertEqual(result.output_tokens, 16)
            self.assertEqual(result.status, "incomplete")
            with self.assertRaises(LLMError):
                provider.generate(LLMRequest("a", instructions="Explain it"))
