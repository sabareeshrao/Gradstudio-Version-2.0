"""Command-line interface for Generative AI Studio."""

import os
import sys
import argparse

from pathlib import Path

from . import __version__
from .datasets import DEFAULT_SEED, prepare_datasets


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog="generative-ai-studio",
        description="A guided generative AI laboratory.",
    )
    parser.add_argument("--version", action="version", version=f"Generative AI Studio {__version__}")
    commands = parser.add_subparsers(dest="command")
    prepare = commands.add_parser("prepare-data", help="Create toy datasets")
    prepare.add_argument("--output", type=Path, default=Path("artifacts/datasets"))
    prepare.add_argument("--seed", type=int, default=DEFAULT_SEED)
    audit = commands.add_parser("audit-data", help="Inspect dataset quality and privacy")
    audit.add_argument("--data", type=Path, default=Path("artifacts/datasets"))
    bench = commands.add_parser("benchmark", help="Measure offline inference performance")
    bench.add_argument("--provider", choices=("mock", "local"), default="mock")
    bench.add_argument("--artifact-dir", type=Path, default=Path("artifacts/transformer"))
    bench.add_argument("--repeats", type=int, default=3)
    bench.add_argument("--max-tokens", type=int, default=32)
    bench.add_argument("--seed", type=int, default=DEFAULT_SEED)
    evaluate = commands.add_parser("evaluate", help="Inspect saved samples and review requirements")
    evaluate.add_argument("--artifact-root", type=Path, default=Path("artifacts"))
    vae = commands.add_parser("train-vae", help="Train a learning VAE")
    vae.add_argument("--data", type=Path, default=Path("artifacts/datasets"))
    vae.add_argument("--output", type=Path, default=Path("artifacts/vae"))
    vae.add_argument("--epochs", type=int, default=20)
    vae.add_argument("--batch-size", type=int, default=8)
    vae.add_argument("--latent-dim", type=int, default=4)
    vae.add_argument("--seed", type=int, default=DEFAULT_SEED)
    gan = commands.add_parser("train-gan", help="Train a learning GAN")
    gan.add_argument("--data", type=Path, default=Path("artifacts/datasets"))
    gan.add_argument("--output", type=Path, default=Path("artifacts/gan"))
    gan.add_argument("--epochs", type=int, default=30)
    gan.add_argument("--batch-size", type=int, default=8)
    gan.add_argument("--noise-dim", type=int, default=16)
    gan.add_argument("--seed", type=int, default=DEFAULT_SEED)
    text = commands.add_parser("train-text", help="Train an autoregressive bigram model")
    text.add_argument("--data", type=Path, default=Path("artifacts/datasets"))
    text.add_argument("--output", type=Path, default=Path("artifacts/text"))
    text.add_argument("--epochs", type=int, default=80)
    text.add_argument("--batch-size", type=int, default=16)
    text.add_argument("--seed", type=int, default=DEFAULT_SEED)
    transformer = commands.add_parser("train-transformer", help="Train a small causal Transformer")
    transformer.add_argument("--data", type=Path, default=Path("artifacts/datasets"))
    transformer.add_argument("--output", type=Path, default=Path("artifacts/transformer"))
    transformer.add_argument("--epochs", type=int, default=40)
    transformer.add_argument("--batch-size", type=int, default=4)
    transformer.add_argument("--context-size", type=int, default=16)
    transformer.add_argument("--seed", type=int, default=DEFAULT_SEED)
    ask = commands.add_parser("ask", help="Generate text through a selected provider")
    ask.add_argument("prompt")
    ask.add_argument("--provider", choices=("mock", "local", "openai"), default="mock")
    ask.add_argument("--model")
    ask.add_argument("--instructions")
    ask.add_argument("--max-output-tokens", type=int, default=128)
    ask.add_argument("--artifact-dir", type=Path, default=Path("artifacts/transformer"))
    ask.add_argument("--seed", type=int, default=DEFAULT_SEED)
    agent = commands.add_parser("agent", help="Run a bounded read-only learning agent")
    agent.add_argument("goal")
    agent.add_argument("--provider", choices=("mock", "openai"), default="mock")
    agent.add_argument("--model")
    agent.add_argument("--max-steps", type=int, default=4)
    agent.add_argument("--artifact-root", type=Path, default=Path("artifacts"))
    agent.add_argument("--show-trace", action="store_true")
    server = commands.add_parser("serve", help="Start the local Studio web application")
    server.add_argument("--port", type=int, default=8765)
    server.add_argument("--provider", choices=("mock", "local", "openai"), default="mock")
    server.add_argument("--model")
    server.add_argument("--artifact-root", type=Path, default=Path("artifacts"))
    server.add_argument("--seed", type=int, default=DEFAULT_SEED)
    args = parser.parse_args(argv)
    if args.command == "prepare-data":
        manifest = prepare_datasets(args.output, args.seed)
        for name, count in manifest["counts"].items():
            print(f"{name}: {count}")
        print(f"Saved manifest to {args.output / 'manifest.json'}")
        return 0
    if args.command == "audit-data":
        import json

        from .data_audit import audit_datasets

        report = audit_datasets(args.data)
        print(json.dumps(report, indent=2))
        return 0 if report["passed"] else 2
    if args.command == "benchmark":
        import json

        from .evaluation import benchmark
        from .llm import LLMError, MockProvider

        try:
            if args.provider == "local":
                from .local_provider import LocalTransformerProvider

                provider = LocalTransformerProvider(args.artifact_dir, args.seed)
            else:
                provider = MockProvider()
            report = benchmark(provider, args.repeats, args.max_tokens)
        except (ValueError, LLMError) as exc:
            print(f"Benchmark error: {exc}", file=sys.stderr)
            return 2
        print(json.dumps(report, indent=2))
        return 0 if not report["provider_errors"] and report["warmup"]["succeeded"] else 2
    if args.command == "evaluate":
        import json

        from .evaluation import evaluate_artifacts

        report = evaluate_artifacts(args.artifact_root)
        print(json.dumps(report, indent=2))
        return 0 if all(row["status"] == "evaluated" for row in report["models"].values()) else 2
    if args.command == "train-vae":
        from .train_vae import train_vae

        report = train_vae(args.data, args.output, args.epochs,
                           args.batch_size, args.latent_dim, args.seed)
        for entry in report["history"]:
            print(f"Epoch {entry['epoch']:02d}: train={entry['train']['total']:.4f}")
        print(f"Saved VAE checkpoint and samples to {args.output}")
        return 0
    if args.command == "train-gan":
        from .train_gan import train_gan

        report = train_gan(args.data, args.output, args.epochs,
                           args.batch_size, args.noise_dim, args.seed)
        for entry in report["history"]:
            print(f"Epoch {entry['epoch']:02d}: D={entry['discriminator_loss']:.4f} "
                  f"G={entry['generator_loss']:.4f}")
        print(f"Saved GAN checkpoint and samples to {args.output}")
        return 0
    if args.command == "train-text":
        from .train_text import train_text

        report = train_text(args.data, args.output, args.epochs, args.batch_size, args.seed)
        for entry in report["history"]:
            print(f"Epoch {entry['epoch']:02d}: train_nll={entry['train']['nll']:.4f} "
                  f"validation_ppl={entry['validation']['perplexity']:.2f}")
        print(f"Saved bigram model, vocabulary and samples to {args.output}")
        return 0
    if args.command == "train-transformer":
        from .train_transformer import train_transformer

        report = train_transformer(args.data, args.output, args.epochs,
                                   args.batch_size, args.context_size, args.seed)
        for entry in report["history"]:
            print(f"Epoch {entry['epoch']:02d}: train_nll={entry['train']['nll']:.4f} "
                  f"validation_ppl={entry['validation']['perplexity']:.2f}")
        print(f"Saved Transformer weights, vocabulary and samples to {args.output}")
        return 0
    if args.command == "ask":
        from .llm import LLMError, LLMRequest, MockProvider

        try:
            request = LLMRequest(args.prompt, args.instructions, args.max_output_tokens)
            if args.provider == "local":
                from .local_provider import LocalTransformerProvider

                provider = LocalTransformerProvider(args.artifact_dir, args.seed)
            elif args.provider == "openai":
                from .openai_provider import OpenAIProvider

                provider = OpenAIProvider(args.model or os.environ.get("OPENAI_MODEL", ""))
            else:
                provider = MockProvider()
            result = provider.generate(request)
        except (ValueError, LLMError) as exc:
            print(f"Generation error: {exc}", file=sys.stderr)
            return 2
        print(result.text)
        print(f"[{result.provider} / {result.model} / {result.status}]", file=sys.stderr)
        return 0
    if args.command == "agent":
        import json
        from dataclasses import asdict

        from .agent import AgentMockProvider, ToolAgent
        from .agent_tools import ToolRegistry
        from .llm import LLMError

        try:
            if args.provider == "openai":
                from .openai_provider import OpenAIProvider

                provider = OpenAIProvider(args.model or os.environ.get("OPENAI_MODEL", ""))
            else:
                provider = AgentMockProvider()
            run = ToolAgent(provider, ToolRegistry(args.artifact_root), args.max_steps).run(args.goal)
        except (ValueError, LLMError) as exc:
            print(f"Agent error: {exc}", file=sys.stderr)
            return 2
        if args.show_trace:
            for entry in run.trace:
                print(json.dumps(asdict(entry)), file=sys.stderr)
        print(f"[{run.provider} / {run.model} / {run.status}]", file=sys.stderr)
        if run.answer is None:
            print("Agent stopped before a final answer.", file=sys.stderr)
            return 3
        print(run.answer)
        return 0
    if args.command == "serve":
        from .web_server import serve

        from .llm import LLMError

        try:
            serve(args.port, args.provider, args.artifact_root, args.model or os.environ.get("OPENAI_MODEL", ""), args.seed)
        except (ValueError, LLMError, OSError) as exc:
            print(f"Server error: {exc}", file=sys.stderr)
            return 2
        return 0
    print("Generative AI Studio ready.")
    return 0
