"""Command-line interface for Generative AI Studio."""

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
    args = parser.parse_args(argv)
    if args.command == "prepare-data":
        manifest = prepare_datasets(args.output, args.seed)
        for name, count in manifest["counts"].items():
            print(f"{name}: {count}")
        print(f"Saved manifest to {args.output / 'manifest.json'}")
        return 0
    print("Generative AI Studio ready.")
    return 0
