import unittest
from unittest.mock import Mock

from generative_ai_studio.llm import LLMRequest
from generative_ai_studio.openai_provider import OpenAIProvider
from generative_ai_studio.privacy import PrivacyError, sensitive_categories


class PrivacyTests(unittest.TestCase):
    def test_screen_known_synthetic_patterns(self):
        self.assertEqual(sensitive_categories("person@example.test"), ("email",))
        self.assertEqual(sensitive_categories("Call 202-555-0148"), ("phone",))
        self.assertEqual(sensitive_categories("record identifier 123456789"), ())

    def test_hosted_prompt_is_blocked_before_sdk_call(self):
        client = Mock()
        provider = OpenAIProvider("fixture-model", client=client)
        with self.assertRaises(PrivacyError) as failure:
            provider.generate(LLMRequest("Contact person@example.test"))
        client.responses.create.assert_not_called()
        self.assertNotIn("person@example.test", str(failure.exception))

    def test_hosted_instructions_are_screened(self):
        client = Mock()
        provider = OpenAIProvider("fixture-model", client=client)
        with self.assertRaises(PrivacyError):
            provider.generate(LLMRequest("Explain attention", "password=fixture-only"))
        client.responses.create.assert_not_called()

    def test_private_key_marker_is_rejected(self):
        self.assertIn("private_key", sensitive_categories("-----BEGIN PRIVATE KEY-----"))
