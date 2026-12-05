"""Application interface shared by the HTTP endpoints."""

from dataclasses import asdict
from pathlib import Path

from .agent import AgentMockProvider, ToolAgent
from .agent_tools import ToolRegistry
from .dashboard import build_dashboard
from .evaluation import benchmark
from .llm import LLMRequest, MockProvider, TextProvider


class StudioService:
    def __init__(self, text_provider: TextProvider, agent_provider: TextProvider | None,
                 tools: ToolRegistry, provider_name: str):
        self.text_provider = text_provider
        self.agent_provider = agent_provider
        self.tools = tools
        self.provider_name = provider_name

    def capabilities(self) -> dict:
        return {
            "provider": self.provider_name,
            "modes": ["ask", "agent"] if self.agent_provider is not None else ["ask"],
            "max_output_tokens": 2048,
            "dashboard": True,
            "benchmark": self.provider_name in ("mock", "local"),
            "max_agent_steps": 8,
        }

    def dashboard(self) -> dict:
        return build_dashboard(self.tools)

    def benchmark(self, payload: dict) -> dict:
        if self.provider_name not in ("mock", "local"):
            raise ValueError("Benchmark is available only for offline providers.")
        if not isinstance(payload, dict) or payload:
            raise ValueError("Dashboard benchmark does not accept parameters.")
        return benchmark(self.text_provider, repeats=1, max_tokens=32)

    def ask(self, payload: dict) -> dict:
        if not isinstance(payload, dict) or set(payload) - {"prompt", "instructions", "max_output_tokens"}:
            raise ValueError("Invalid generation fields.")
        prompt = payload.get("prompt")
        instructions = payload.get("instructions")
        if not isinstance(prompt, str) or (instructions is not None and not isinstance(instructions, str)):
            raise ValueError("Prompt and instructions must be text.")
        request = LLMRequest(prompt, instructions, payload.get("max_output_tokens", 128))
        return asdict(self.text_provider.generate(request))

    def agent(self, payload: dict) -> dict:
        if self.agent_provider is None:
            raise ValueError("Agent mode requires an instruction-capable provider.")
        if not isinstance(payload, dict) or set(payload) - {"goal", "max_steps"}:
            raise ValueError("Invalid agent fields.")
        goal = payload.get("goal")
        steps = payload.get("max_steps", 4)
        run = ToolAgent(self.agent_provider, self.tools, steps).run(goal)
        return asdict(run)


def create_service(provider: str, artifact_root: Path, model: str = "", seed: int = 42) -> StudioService:
    tools = ToolRegistry(artifact_root)
    if provider == "mock":
        return StudioService(MockProvider(), AgentMockProvider(), tools, provider)
    if provider == "local":
        from .local_provider import LocalTransformerProvider

        local = LocalTransformerProvider(artifact_root / "transformer", seed)
        return StudioService(local, None, tools, provider)
    if provider == "openai":
        from .openai_provider import OpenAIProvider

        hosted = OpenAIProvider(model)
        return StudioService(hosted, hosted, tools, provider)
    raise ValueError("Unknown provider.")
