import json
import tempfile
import unittest
from pathlib import Path

from generative_ai_studio.agent import AgentError, AgentMockProvider, ToolAgent
from generative_ai_studio.agent_tools import ToolError, ToolRegistry
from generative_ai_studio.llm import LLMResult


class ScriptedProvider:
    def __init__(self, decisions):
        self.decisions = iter(decisions)
        self.requests = []

    def generate(self, request):
        self.requests.append(request)
        decision = next(self.decisions)
        text = decision if isinstance(decision, str) else json.dumps(decision)
        return LLMResult(text, "mock", "test-script")


class AgentTests(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.addCleanup(self.directory.cleanup)
        self.root = Path(self.directory.name)
        self.tools = ToolRegistry(self.root)

    def test_exact_step_budget_and_observation(self):
        provider = ScriptedProvider([
            {"action": "tool", "tool": "model_info", "arguments": {"model": "transformer"}},
            {"action": "final", "answer": "The causal decoder uses masked attention."},
        ])
        result = ToolAgent(provider, self.tools, max_steps=2).run("What is the Transformer?")
        self.assertEqual(result.status, "completed")
        self.assertEqual(len(provider.requests), 2)
        self.assertEqual(len(result.trace), 1)
        second = json.loads(provider.requests[1].prompt)
        self.assertEqual(second["observations"][0]["observation"]["data"]["model"], "transformer")
        self.assertEqual(second["remaining_steps"], 1)


    def test_budget_exhaustion_stops_without_answer(self):
        provider = ScriptedProvider([
            {"action": "tool", "tool": "model_info", "arguments": {"model": "vae"}},
        ])
        result = ToolAgent(provider, self.tools, max_steps=1).run("Describe VAE")
        self.assertEqual(result.status, "step_limit")
        self.assertIsNone(result.answer)
        self.assertEqual(len(provider.requests), 1)

    def test_unknown_tool_becomes_failure_observation(self):
        provider = ScriptedProvider([
            {"action": "tool", "tool": "run_shell", "arguments": {"command": "dir"}},
            {"action": "final", "answer": "That capability is unavailable."},
        ])
        result = ToolAgent(provider, self.tools, max_steps=2).run("Try a forbidden capability")
        self.assertFalse(result.trace[0].observation["ok"])
        self.assertIn("Unknown tool", result.trace[0].observation["error"])
        self.assertEqual(result.status, "completed")

    def test_invalid_decision_is_not_executed(self):
        provider = ScriptedProvider(["not JSON"])
        with self.assertRaises(AgentError):
            ToolAgent(provider, self.tools).run("Invalid decision")
        self.assertEqual(len(provider.requests), 1)

    def test_final_decision_does_not_call_tools(self):
        provider = ScriptedProvider([{"action": "final", "answer": "No tool needed."}])
        result = ToolAgent(provider, self.tools, max_steps=1).run("Say hello")
        self.assertEqual(result.answer, "No tool needed.")
        self.assertEqual(result.trace, ())

    def test_dataset_tool_reads_only_counts(self):
        directory = self.root / "datasets"
        directory.mkdir()
        counts = dict(images_train=48, images_validation=16, text_train=9, text_validation=3)
        (directory / "manifest.json").write_text(json.dumps({
            "counts": counts, "note": "Do not expose arbitrary artifact text",
        }), encoding="utf-8")
        result = self.tools.execute("dataset_summary", {})
        self.assertEqual(result, {"counts": counts})

    def test_model_name_cannot_escape_allowlist(self):
        for name in ("../private", "/tmp/private", "unknown"):
            with self.subTest(name=name), self.assertRaises(ToolError):
                self.tools.execute("experiment_summary", {"model": name})

    def test_experiment_tool_extracts_last_epoch_metrics(self):
        directory = self.root / "transformer"
        directory.mkdir()
        (directory / "metrics.json").write_text(json.dumps({
            "history": [
                {"epoch": 1, "train": {"nll": 3.0}, "validation": {"perplexity": 25.0}},
                {"epoch": 2, "train": {"nll": 2.0}, "validation": {"perplexity": 20.0}},
            ],
        }), encoding="utf-8")
        result = self.tools.execute("experiment_summary", {"model": "transformer"})
        self.assertEqual(result["epoch"], 2)
        self.assertEqual(result["metrics"], {"train.nll": 2.0, "validation.perplexity": 20.0})

    def test_scripted_mock_can_run_twice(self):
        agent = ToolAgent(AgentMockProvider(), self.tools, max_steps=2)
        first = agent.run("Explain the model")
        second = agent.run("Explain the model")
        self.assertEqual(first, second)
        self.assertEqual(first.provider, "mock")


    def test_cli_mock_trace_and_budget(self):
        from contextlib import redirect_stdout, redirect_stderr
        from io import StringIO
        from generative_ai_studio.cli import main

        out, err = StringIO(), StringIO()
        with redirect_stdout(out), redirect_stderr(err):
            status = main(["agent", "Describe Transformer", "--max-steps", "2", "--show-trace"])
        self.assertEqual(status, 0)
        self.assertIn("No LLM was called", out.getvalue())
        self.assertIn('"tool": "model_info"', err.getvalue())
        out, err = StringIO(), StringIO()
        with redirect_stdout(out), redirect_stderr(err):
            status = main(["agent", "Describe Transformer", "--max-steps", "1"])
        self.assertEqual(status, 3)
        self.assertEqual(out.getvalue(), "")
