export const project = {
  "name": "generative-ai-studio",
  "startMinute": 1,
  "plannedPhaseCount": 12,
  "plannedPhases": [
    "Project initialization and environment setup",
    "Dataset preparation",
    "Variational Autoencoder (VAE)",
    "Generative Adversarial Network (GAN)",
    "Autoregressive text generation",
    "Transformer architecture",
    "LLM integration",
    "LLM-powered AI agent",
    "Generative AI application interfaces",
    "Data quality, bias and privacy",
    "Computational performance, ethics and output evaluation",
    "Integrated dashboard and final testing"
  ],
  "stages": [
    {
      "id": 1,
      "title": "Project initialization and environment setup",
      "actions": [
        {
          "kind": "terminal",
          "command": "Get-Location",
          "label": "Check the current working directory",
          "output": "Path\n----\nC:\\dev (example)"
        },
        {
          "kind": "terminal",
          "command": "python --version",
          "label": "Confirm Python is installed",
          "output": "Python 3.12.4 (example)"
        },
        {
          "kind": "terminal",
          "command": "git --version",
          "label": "Confirm Git is installed",
          "output": "git version 2.45.2 (example)"
        },
        {
          "kind": "terminal",
          "command": "mkdir generative-ai-studio",
          "label": "Create a standalone project workspace"
        },
        {
          "kind": "terminal",
          "command": "cd generative-ai-studio",
          "label": "Enter the new project directory"
        },
        {
          "kind": "terminal",
          "command": "git init -b main",
          "label": "Initialize Git on the main branch",
          "output": "Initialized empty Git repository in generative-ai-studio/.git/"
        },
        {
          "kind": "terminal",
          "command": "git status --short --branch",
          "label": "Check the starting repository status",
          "output": "## No commits yet on main"
        },
        {
          "kind": "terminal",
          "command": "code .",
          "label": "Open the project in the developer's editor"
        },
        {
          "kind": "terminal",
          "command": "python -m venv .venv",
          "label": "Create the isolated Python environment"
        },
        {
          "kind": "terminal",
          "command": ".\\.venv\\Scripts\\Activate.ps1",
          "label": "Activate the environment (PowerShell); on Unix: source .venv/bin/activate",
          "output": "(.venv) PS generative-ai-studio>"
        },
        {
          "kind": "terminal",
          "command": "python -c \"import sys; print(sys.executable); print(sys.prefix)\"",
          "label": "Confirm that Python resolves to the virtual environment",
          "output": "C:\\dev\\generative-ai-studio\\.venv\\Scripts\\python.exe\nC:\\dev\\generative-ai-studio\\.venv (example)"
        },
        {
          "kind": "terminal",
          "command": "python -m pip --version",
          "label": "Confirm that pip uses the same environment",
          "output": "pip 24.0 from .venv\\Lib\\site-packages\\pip (python 3.12) (example)"
        },
        {
          "kind": "create",
          "file": ".gitignore",
          "language": "text",
          "command": "Editor: New File → .gitignore",
          "label": "Protect local credentials and generated files from Git"
        },
        {
          "kind": "add",
          "file": ".gitignore",
          "at": 0,
          "text": ".venv/",
          "label": ".gitignore: .venv/"
        },
        {
          "kind": "add",
          "file": ".gitignore",
          "at": 1,
          "text": "__pycache__/",
          "label": ".gitignore: __pycache__/"
        },
        {
          "kind": "add",
          "file": ".gitignore",
          "at": 2,
          "text": "*.py[cod]",
          "label": ".gitignore: *.py[cod]"
        },
        {
          "kind": "add",
          "file": ".gitignore",
          "at": 3,
          "text": ".env",
          "label": ".gitignore: .env"
        },
        {
          "kind": "add",
          "file": ".gitignore",
          "at": 4,
          "text": "*.egg-info/",
          "label": ".gitignore: *.egg-info/"
        },
        {
          "kind": "add",
          "file": ".gitignore",
          "at": 5,
          "text": "build/",
          "label": ".gitignore: build/"
        },
        {
          "kind": "add",
          "file": ".gitignore",
          "at": 6,
          "text": "dist/",
          "label": ".gitignore: dist/"
        },
        {
          "kind": "add",
          "file": ".gitignore",
          "at": 7,
          "text": ".pytest_cache/",
          "label": ".gitignore: .pytest_cache/"
        },
        {
          "kind": "add",
          "file": ".gitignore",
          "at": 8,
          "text": ".coverage",
          "label": ".gitignore: .coverage"
        },
        {
          "kind": "terminal",
          "command": "git status --short",
          "label": "Verify the virtual environment is ignored",
          "output": "?? .gitignore"
        },
        {
          "kind": "terminal",
          "command": "mkdir generative_ai_studio",
          "label": "Create the Python import package"
        },
        {
          "kind": "terminal",
          "command": "mkdir tests",
          "label": "Create a directory for automated tests"
        },
        {
          "kind": "create",
          "file": "pyproject.toml",
          "language": "toml",
          "command": "Editor: New File → pyproject.toml",
          "label": "Define the build configuration, project metadata and installed CLI"
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 0,
          "text": "[build-system]",
          "label": "pyproject.toml: [build-system]"
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 1,
          "text": "requires = [\"setuptools>=68\"]",
          "label": "pyproject.toml: requires = [\"setuptools>=68\"]"
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 2,
          "text": "build-backend = \"setuptools.build_meta\"",
          "label": "pyproject.toml: build-backend = \"setuptools.build_meta\""
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 3,
          "text": "",
          "label": "pyproject.toml: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 4,
          "text": "[project]",
          "label": "pyproject.toml: [project]"
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 5,
          "text": "name = \"generative-ai-studio\"",
          "label": "pyproject.toml: name = \"generative-ai-studio\""
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 6,
          "text": "version = \"0.1.0\"",
          "label": "pyproject.toml: version = \"0.1.0\""
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 7,
          "text": "description = \"A guided generative AI laboratory\"",
          "label": "pyproject.toml: description = \"A guided generative AI laboratory\""
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 8,
          "text": "readme = \"README.md\"",
          "label": "pyproject.toml: readme = \"README.md\""
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 9,
          "text": "requires-python = \">=3.11\"",
          "label": "pyproject.toml: requires-python = \">=3.11\""
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 10,
          "text": "dependencies = []",
          "label": "pyproject.toml: dependencies = []"
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 11,
          "text": "",
          "label": "pyproject.toml: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 12,
          "text": "[project.scripts]",
          "label": "pyproject.toml: [project.scripts]"
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 13,
          "text": "generative-ai-studio = \"generative_ai_studio.cli:main\"",
          "label": "pyproject.toml: generative-ai-studio = \"generative_ai_studio.cli:main\""
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 14,
          "text": "",
          "label": "pyproject.toml: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 15,
          "text": "[tool.setuptools.packages.find]",
          "label": "pyproject.toml: [tool.setuptools.packages.find]"
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 16,
          "text": "include = [\"generative_ai_studio*\"]",
          "label": "pyproject.toml: include = [\"generative_ai_studio*\"]"
        },
        {
          "kind": "create",
          "file": "README.md",
          "language": "markdown",
          "command": "Editor: New File → README.md",
          "label": "Document scope and local setup before installing"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 0,
          "text": "# Generative AI Studio",
          "label": "README.md: # Generative AI Studio"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 1,
          "text": "",
          "label": "README.md: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 2,
          "text": "Independent chapter project: Fundamentals of Generative AI.",
          "label": "README.md: Independent chapter project: Fundamentals of Generative AI."
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 3,
          "text": "",
          "label": "README.md: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 4,
          "text": "## Phase 1 — Initialization and environment setup",
          "label": "README.md: ## Phase 1 — Initialization and environment setup"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 5,
          "text": "",
          "label": "README.md: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 6,
          "text": "Python 3.11 or later; no third-party runtime dependencies.",
          "label": "README.md: Python 3.11 or later; no third-party runtime dependencies."
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 7,
          "text": "",
          "label": "README.md: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 8,
          "text": "Create and activate a virtual environment, then install the package:",
          "label": "README.md: Create and activate a virtual environment, then install the package:"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 9,
          "text": "",
          "label": "README.md: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 10,
          "text": "```sh",
          "label": "README.md: ```sh"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 11,
          "text": "python -m venv .venv",
          "label": "README.md: python -m venv .venv"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 12,
          "text": "# PowerShell: .\\.venv\\Scripts\\Activate.ps1",
          "label": "README.md: # PowerShell: .\\.venv\\Scripts\\Activate.ps1"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 13,
          "text": "# macOS/Linux: source .venv/bin/activate",
          "label": "README.md: # macOS/Linux: source .venv/bin/activate"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 14,
          "text": "python -m pip install -e .",
          "label": "README.md: python -m pip install -e ."
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 15,
          "text": "```",
          "label": "README.md: ```"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 16,
          "text": "",
          "label": "README.md: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 17,
          "text": "Run the app and its tests:",
          "label": "README.md: Run the app and its tests:"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 18,
          "text": "",
          "label": "README.md: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 19,
          "text": "```sh",
          "label": "README.md: ```sh"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 20,
          "text": "python -m generative_ai_studio",
          "label": "README.md: python -m generative_ai_studio"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 21,
          "text": "python -m generative_ai_studio --version",
          "label": "README.md: python -m generative_ai_studio --version"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 22,
          "text": "python -m unittest discover -s tests -v",
          "label": "README.md: python -m unittest discover -s tests -v"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 23,
          "text": "```",
          "label": "README.md: ```"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 24,
          "text": "",
          "label": "README.md: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 25,
          "text": "Model and dataset implementation will follow in later phases.",
          "label": "README.md: Model and dataset implementation will follow in later phases."
        },
        {
          "kind": "create",
          "file": "generative_ai_studio/__init__.py",
          "language": "python",
          "command": "Editor: New File → generative_ai_studio/__init__.py",
          "label": "Create the import package and its version"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__init__.py",
          "at": 0,
          "text": "\"\"\"Generative AI Studio application package.\"\"\"",
          "label": "__init__.py: \"\"\"Generative AI Studio application package.\"\"\""
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__init__.py",
          "at": 1,
          "text": "",
          "label": "__init__.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__init__.py",
          "at": 2,
          "text": "__version__ = \"0.1.0\"",
          "label": "__init__.py: __version__ = \"0.1.0\""
        },
        {
          "kind": "create",
          "file": "generative_ai_studio/cli.py",
          "language": "python",
          "command": "Editor: New File → generative_ai_studio/cli.py",
          "label": "Implement the initial command-line interface"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 0,
          "text": "\"\"\"Command-line interface for Generative AI Studio.\"\"\"",
          "label": "cli.py: \"\"\"Command-line interface for Generative AI Studio.\"\"\""
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 1,
          "text": "",
          "label": "cli.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 2,
          "text": "import argparse",
          "label": "cli.py: import argparse"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 3,
          "text": "",
          "label": "cli.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 4,
          "text": "from . import __version__",
          "label": "cli.py: from . import __version__"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 5,
          "text": "",
          "label": "cli.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 6,
          "text": "",
          "label": "cli.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 7,
          "text": "def main(argv: list[str] | None = None) -> int:",
          "label": "cli.py: def main(argv: list[str] | None = None) -> int:"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 8,
          "text": "    parser = argparse.ArgumentParser(",
          "label": "cli.py: parser = argparse.ArgumentParser("
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 9,
          "text": "        prog=\"generative-ai-studio\",",
          "label": "cli.py: prog=\"generative-ai-studio\","
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 10,
          "text": "        description=\"A guided generative AI laboratory.\",",
          "label": "cli.py: description=\"A guided generative AI laboratory.\","
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 11,
          "text": "    )",
          "label": "cli.py: )"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 12,
          "text": "    parser.add_argument(\"--version\", action=\"version\", version=__version__)",
          "label": "cli.py: parser.add_argument(\"--version\", action=\"version\", version=__version__)"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 13,
          "text": "    parser.parse_args(argv)",
          "label": "cli.py: parser.parse_args(argv)"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 14,
          "text": "    print(\"Generative AI Studio ready.\")",
          "label": "cli.py: print(\"Generative AI Studio ready.\")"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 15,
          "text": "    return 0",
          "label": "cli.py: return 0"
        },
        {
          "kind": "create",
          "file": "generative_ai_studio/__main__.py",
          "language": "python",
          "command": "Editor: New File → generative_ai_studio/__main__.py",
          "label": "Allow the package to run with python -m"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__main__.py",
          "at": 0,
          "text": "\"\"\"Run Generative AI Studio as a Python module.\"\"\"",
          "label": "__main__.py: \"\"\"Run Generative AI Studio as a Python module.\"\"\""
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__main__.py",
          "at": 1,
          "text": "",
          "label": "__main__.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__main__.py",
          "at": 2,
          "text": "from .cli import main",
          "label": "__main__.py: from .cli import main"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__main__.py",
          "at": 3,
          "text": "",
          "label": "__main__.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__main__.py",
          "at": 4,
          "text": "",
          "label": "__main__.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__main__.py",
          "at": 5,
          "text": "if __name__ == \"__main__\":",
          "label": "__main__.py: if __name__ == \"__main__\":"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__main__.py",
          "at": 6,
          "text": "    raise SystemExit(main())",
          "label": "__main__.py: raise SystemExit(main())"
        },
        {
          "kind": "terminal",
          "command": "python -m generative_ai_studio",
          "label": "Run the first working program",
          "output": "Generative AI Studio ready."
        },
        {
          "kind": "terminal",
          "command": "python -m generative_ai_studio --help",
          "label": "Inspect the available command-line options",
          "output": "usage: generative-ai-studio [-h] [--version]\n\nA guided generative AI laboratory.\n\noptions:\n  -h, --help  show this help message and exit\n  --version   show program's version number and exit"
        },
        {
          "kind": "terminal",
          "command": "python -m generative_ai_studio --version",
          "label": "Inspect the current version output",
          "output": "0.1.0"
        },
        {
          "kind": "create",
          "file": "tests/test_cli.py",
          "language": "python",
          "command": "Editor: New File → tests/test_cli.py",
          "label": "Write tests for the CLI contract and package metadata"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 0,
          "text": "import io",
          "label": "test_cli.py: import io"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 1,
          "text": "import tomllib",
          "label": "test_cli.py: import tomllib"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 2,
          "text": "import unittest",
          "label": "test_cli.py: import unittest"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 3,
          "text": "from contextlib import redirect_stdout",
          "label": "test_cli.py: from contextlib import redirect_stdout"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 4,
          "text": "from pathlib import Path",
          "label": "test_cli.py: from pathlib import Path"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 5,
          "text": "",
          "label": "test_cli.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 6,
          "text": "from generative_ai_studio import __version__",
          "label": "test_cli.py: from generative_ai_studio import __version__"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 7,
          "text": "from generative_ai_studio.cli import main",
          "label": "test_cli.py: from generative_ai_studio.cli import main"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 8,
          "text": "",
          "label": "test_cli.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 9,
          "text": "",
          "label": "test_cli.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 10,
          "text": "class CliTests(unittest.TestCase):",
          "label": "test_cli.py: class CliTests(unittest.TestCase):"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 11,
          "text": "    def test_startup(self):",
          "label": "test_cli.py: def test_startup(self):"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 12,
          "text": "        output = io.StringIO()",
          "label": "test_cli.py: output = io.StringIO()"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 13,
          "text": "        with redirect_stdout(output):",
          "label": "test_cli.py: with redirect_stdout(output):"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 14,
          "text": "            result = main([])",
          "label": "test_cli.py: result = main([])"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 15,
          "text": "        self.assertEqual(result, 0)",
          "label": "test_cli.py: self.assertEqual(result, 0)"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 16,
          "text": "        self.assertEqual(output.getvalue().strip(), \"Generative AI Studio ready.\")",
          "label": "test_cli.py: self.assertEqual(output.getvalue().strip(), \"Generative AI Studio ready.\")"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 17,
          "text": "",
          "label": "test_cli.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 18,
          "text": "    def test_version(self):",
          "label": "test_cli.py: def test_version(self):"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 19,
          "text": "        output = io.StringIO()",
          "label": "test_cli.py: output = io.StringIO()"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 20,
          "text": "        with redirect_stdout(output), self.assertRaises(SystemExit) as exit_info:",
          "label": "test_cli.py: with redirect_stdout(output), self.assertRaises(SystemExit) as exit_info:"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 21,
          "text": "            main([\"--version\"])",
          "label": "test_cli.py: main([\"--version\"])"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 22,
          "text": "        self.assertEqual(exit_info.exception.code, 0)",
          "label": "test_cli.py: self.assertEqual(exit_info.exception.code, 0)"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 23,
          "text": "        self.assertEqual(output.getvalue().strip(), f\"Generative AI Studio {__version__}\")",
          "label": "test_cli.py: self.assertEqual(output.getvalue().strip(), f\"Generative AI Studio {__version__}\")"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 24,
          "text": "",
          "label": "test_cli.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 25,
          "text": "    def test_metadata_version(self):",
          "label": "test_cli.py: def test_metadata_version(self):"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 26,
          "text": "        root = Path(__file__).resolve().parents[1]",
          "label": "test_cli.py: root = Path(__file__).resolve().parents[1]"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 27,
          "text": "        with (root / \"pyproject.toml\").open(\"rb\") as stream:",
          "label": "test_cli.py: with (root / \"pyproject.toml\").open(\"rb\") as stream:"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 28,
          "text": "            metadata = tomllib.load(stream)",
          "label": "test_cli.py: metadata = tomllib.load(stream)"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 29,
          "text": "        self.assertEqual(metadata[\"project\"][\"version\"], __version__)",
          "label": "test_cli.py: self.assertEqual(metadata[\"project\"][\"version\"], __version__)"
        },
        {
          "kind": "terminal",
          "command": "python -m unittest discover -s tests -v",
          "label": "Run the contract tests and inspect the version-format failure",
          "output": "test_metadata_version ... ok\ntest_startup ... ok\ntest_version ... FAIL\nAssertionError: '0.1.0' != 'Generative AI Studio 0.1.0'\nRan 3 tests\nFAILED (failures=1)"
        },
        {
          "kind": "strike",
          "file": "generative_ai_studio/cli.py",
          "at": 12,
          "label": "Review: Include the application name in the user-facing version string"
        },
        {
          "kind": "remove",
          "file": "generative_ai_studio/cli.py",
          "at": 12,
          "label": "Remove obsolete source line"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 12,
          "text": "    parser.add_argument(\"--version\", action=\"version\", version=f\"Generative AI Studio {__version__}\")",
          "label": "Include the application name in the user-facing version string"
        },
        {
          "kind": "terminal",
          "command": "python -m unittest discover -s tests -v",
          "label": "Re-run the tests after correcting the version contract",
          "output": "test_metadata_version ... ok\ntest_startup ... ok\ntest_version ... ok\nRan 3 tests\nOK"
        },
        {
          "kind": "terminal",
          "command": "python -m pip install -e .",
          "label": "Install the project in editable mode (build dependencies may require internet)",
          "output": "Successfully installed generative-ai-studio-0.1.0 (illustrative)"
        },
        {
          "kind": "terminal",
          "command": "generative-ai-studio --version",
          "label": "Verify the installed console-script entry point",
          "output": "Generative AI Studio 0.1.0"
        },
        {
          "kind": "terminal",
          "command": "python -m pip check",
          "label": "Inspect installed package dependency consistency",
          "output": "No broken requirements found."
        },
        {
          "kind": "terminal",
          "command": "python -m compileall -q generative_ai_studio tests",
          "label": "Perform a final syntax check"
        },
        {
          "kind": "terminal",
          "command": "git status --short",
          "label": "Review the tracked application and configuration files",
          "output": "?? .gitignore\n?? README.md\n?? generative_ai_studio/\n?? pyproject.toml\n?? tests/"
        },
        {
          "kind": "terminal",
          "command": "git add .gitignore README.md pyproject.toml generative_ai_studio tests",
          "label": "Stage the project foundation"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --check",
          "label": "Check the staged diff for whitespace errors"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --stat",
          "label": "Review the scope of the initial commit",
          "output": "7 files changed, 108 insertions(+)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Initialize Generative AI Studio CLI and tests\"",
          "label": "Commit the working project foundation (requires local Git identity)",
          "output": "[main (root-commit) <example-hash>] Initialize Generative AI Studio CLI and tests"
        },
        {
          "kind": "terminal",
          "command": "git status --short --branch",
          "label": "Confirm the Phase 1 working tree is clean",
          "output": "## main"
        },
        {
          "kind": "terminal",
          "command": "git log -1 --oneline",
          "label": "Record the actual handoff point for Phase 2",
          "output": "<example-hash> Initialize Generative AI Studio CLI and tests"
        }
      ]
    },
    {
      "id": 2,
      "title": "Dataset preparation",
      "actions": [
        {
          "kind": "terminal",
          "command": "git log -1 --oneline",
          "label": "Resume from the exact Phase 1 commit; do not create a new workspace",
          "output": "<example-hash> Initialize Generative AI Studio CLI and tests"
        },
        {
          "kind": "terminal",
          "command": "git status --short --branch",
          "label": "Confirm the handoff state before changing files",
          "output": "## main"
        },
        {
          "kind": "terminal",
          "command": "python -m generative_ai_studio --version",
          "label": "Confirm the existing package and virtual environment are available",
          "output": "Generative AI Studio 0.1.0"
        },
        {
          "kind": "terminal",
          "command": "mkdir data",
          "label": "Create a source-data directory inside the existing project"
        },
        {
          "kind": "add",
          "file": ".gitignore",
          "at": 9,
          "text": "artifacts/",
          "label": "Exclude generated datasets and future model artifacts from Git"
        },
        {
          "kind": "create",
          "file": "data/corpus.txt",
          "language": "text",
          "command": "Editor: New File → data/corpus.txt",
          "label": "Create original, synthetic text samples for the autoregressive and Transformer phases"
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 0,
          "text": "A model learns patterns from examples.",
          "label": "corpus.txt: A model learns patterns from examples."
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 1,
          "text": "A dataset contains observations and labels.",
          "label": "corpus.txt: A dataset contains observations and labels."
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 2,
          "text": "A neural network transforms input into output.",
          "label": "corpus.txt: A neural network transforms input into output."
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 3,
          "text": "A generator produces new samples from noise.",
          "label": "corpus.txt: A generator produces new samples from noise."
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 4,
          "text": "A discriminator compares real and generated samples.",
          "label": "corpus.txt: A discriminator compares real and generated samples."
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 5,
          "text": "An encoder maps observations into a latent space.",
          "label": "corpus.txt: An encoder maps observations into a latent space."
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 6,
          "text": "A decoder reconstructs observations from latent vectors.",
          "label": "corpus.txt: A decoder reconstructs observations from latent vectors."
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 7,
          "text": "A token represents a unit of text.",
          "label": "corpus.txt: A token represents a unit of text."
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 8,
          "text": "A transformer attends to relationships between tokens.",
          "label": "corpus.txt: A transformer attends to relationships between tokens."
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 9,
          "text": "A validation set evaluates a model on unseen examples.",
          "label": "corpus.txt: A validation set evaluates a model on unseen examples."
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 10,
          "text": "A seed makes a random experiment reproducible.",
          "label": "corpus.txt: A seed makes a random experiment reproducible."
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 11,
          "text": "A good experiment records its data and configuration.",
          "label": "corpus.txt: A good experiment records its data and configuration."
        },
        {
          "kind": "terminal",
          "command": "(Get-Content data/corpus.txt | Measure-Object -Line).Lines",
          "label": "Confirm the source text corpus contains 12 lines",
          "output": "12"
        },
        {
          "kind": "create",
          "file": "generative_ai_studio/datasets.py",
          "language": "python",
          "command": "Editor: New File → generative_ai_studio/datasets.py",
          "label": "Implement a deterministic synthetic dataset builder"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 0,
          "text": "\"\"\"Prepare deterministic toy image and text datasets.\"\"\"",
          "label": "datasets.py: \"\"\"Prepare deterministic toy image and text datasets.\"\"\""
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 1,
          "text": "",
          "label": "datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 2,
          "text": "import json",
          "label": "datasets.py: import json"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 3,
          "text": "import random",
          "label": "datasets.py: import random"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 4,
          "text": "from pathlib import Path",
          "label": "datasets.py: from pathlib import Path"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 5,
          "text": "",
          "label": "datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 6,
          "text": "LABELS = (\"horizontal\", \"vertical\", \"diagonal\", \"box\")",
          "label": "datasets.py: LABELS = (\"horizontal\", \"vertical\", \"diagonal\", \"box\")"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 7,
          "text": "SIZE = 8",
          "label": "datasets.py: SIZE = 8"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 8,
          "text": "SAMPLES_PER_LABEL = 16",
          "label": "datasets.py: SAMPLES_PER_LABEL = 16"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 9,
          "text": "TRAIN_FRACTION = 0.75",
          "label": "datasets.py: TRAIN_FRACTION = 0.75"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 10,
          "text": "DEFAULT_SEED = 42",
          "label": "datasets.py: DEFAULT_SEED = 42"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 11,
          "text": "",
          "label": "datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 12,
          "text": "",
          "label": "datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 13,
          "text": "def make_image(label: str, rng: random.Random) -> list[int]:",
          "label": "datasets.py: def make_image(label: str, rng: random.Random) -> list[int]:"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 14,
          "text": "    \"\"\"Generate a small grayscale pattern with random brightness.\"\"\"",
          "label": "datasets.py: \"\"\"Generate a small grayscale pattern with random brightness.\"\"\""
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 15,
          "text": "    position = rng.randrange(1, SIZE - 1)",
          "label": "datasets.py: position = rng.randrange(1, SIZE - 1)"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 16,
          "text": "    pixels = []",
          "label": "datasets.py: pixels = []"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 17,
          "text": "    for row in range(SIZE):",
          "label": "datasets.py: for row in range(SIZE):"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 18,
          "text": "        for col in range(SIZE):",
          "label": "datasets.py: for col in range(SIZE):"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 19,
          "text": "            if label == \"horizontal\":",
          "label": "datasets.py: if label == \"horizontal\":"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 20,
          "text": "                lit = row == position",
          "label": "datasets.py: lit = row == position"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 21,
          "text": "            elif label == \"vertical\":",
          "label": "datasets.py: elif label == \"vertical\":"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 22,
          "text": "                lit = col == position",
          "label": "datasets.py: lit = col == position"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 23,
          "text": "            elif label == \"diagonal\":",
          "label": "datasets.py: elif label == \"diagonal\":"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 24,
          "text": "                lit = col == (row + position) % SIZE",
          "label": "datasets.py: lit = col == (row + position) % SIZE"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 25,
          "text": "            else:",
          "label": "datasets.py: else:"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 26,
          "text": "                lit = (1 <= row <= 6 and col in (1, 6)) or (",
          "label": "datasets.py: lit = (1 <= row <= 6 and col in (1, 6)) or ("
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 27,
          "text": "                    1 <= col <= 6 and row in (1, 6)",
          "label": "datasets.py: 1 <= col <= 6 and row in (1, 6)"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 28,
          "text": "                )",
          "label": "datasets.py: )"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 29,
          "text": "            pixels.append(rng.randrange(180, 256) if lit else rng.randrange(0, 16))",
          "label": "datasets.py: pixels.append(rng.randrange(180, 256) if lit else rng.randrange(0, 16))"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 30,
          "text": "    return pixels",
          "label": "datasets.py: return pixels"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 31,
          "text": "",
          "label": "datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 32,
          "text": "",
          "label": "datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 33,
          "text": "def split_records(records: list[dict], rng: random.Random) -> tuple[list, list]:",
          "label": "datasets.py: def split_records(records: list[dict], rng: random.Random) -> tuple[list, list]:"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 34,
          "text": "    shuffled = records",
          "label": "datasets.py: shuffled = records"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 35,
          "text": "    rng.shuffle(shuffled)",
          "label": "datasets.py: rng.shuffle(shuffled)"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 36,
          "text": "    cutoff = int(len(shuffled) * TRAIN_FRACTION)",
          "label": "datasets.py: cutoff = int(len(shuffled) * TRAIN_FRACTION)"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 37,
          "text": "    return shuffled[:cutoff], shuffled[cutoff:]",
          "label": "datasets.py: return shuffled[:cutoff], shuffled[cutoff:]"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 38,
          "text": "",
          "label": "datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 39,
          "text": "",
          "label": "datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 40,
          "text": "def build_images(seed: int = DEFAULT_SEED) -> tuple[list, list]:",
          "label": "datasets.py: def build_images(seed: int = DEFAULT_SEED) -> tuple[list, list]:"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 41,
          "text": "    rng = random.Random(seed)",
          "label": "datasets.py: rng = random.Random(seed)"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 42,
          "text": "    train, validation = [], []",
          "label": "datasets.py: train, validation = [], []"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 43,
          "text": "    for label in LABELS:",
          "label": "datasets.py: for label in LABELS:"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 44,
          "text": "        records = [",
          "label": "datasets.py: records = ["
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 45,
          "text": "            {\"id\": f\"{label}-{i:02d}\", \"label\": label, \"pixels\": make_image(label, rng)}",
          "label": "datasets.py: {\"id\": f\"{label}-{i:02d}\", \"label\": label, \"pixels\": make_image(label, rng)}"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 46,
          "text": "            for i in range(SAMPLES_PER_LABEL)",
          "label": "datasets.py: for i in range(SAMPLES_PER_LABEL)"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 47,
          "text": "        ]",
          "label": "datasets.py: ]"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 48,
          "text": "        group_train, group_validation = split_records(records, rng)",
          "label": "datasets.py: group_train, group_validation = split_records(records, rng)"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 49,
          "text": "        train.extend(group_train)",
          "label": "datasets.py: train.extend(group_train)"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 50,
          "text": "        validation.extend(group_validation)",
          "label": "datasets.py: validation.extend(group_validation)"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 51,
          "text": "    return train, validation",
          "label": "datasets.py: return train, validation"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 52,
          "text": "",
          "label": "datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 53,
          "text": "",
          "label": "datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 54,
          "text": "def build_text(corpus: Path, seed: int = DEFAULT_SEED) -> tuple[list, list]:",
          "label": "datasets.py: def build_text(corpus: Path, seed: int = DEFAULT_SEED) -> tuple[list, list]:"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 55,
          "text": "    sentences = [line.strip() for line in corpus.read_text(encoding=\"utf-8\").splitlines()]",
          "label": "datasets.py: sentences = [line.strip() for line in corpus.read_text(encoding=\"utf-8\").splitline"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 56,
          "text": "    unique = list(dict.fromkeys(line for line in sentences if line))",
          "label": "datasets.py: unique = list(dict.fromkeys(line for line in sentences if line))"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 57,
          "text": "    records = [{\"id\": f\"text-{i:02d}\", \"text\": text} for i, text in enumerate(unique)]",
          "label": "datasets.py: records = [{\"id\": f\"text-{i:02d}\", \"text\": text} for i, text in enumerate(unique)]"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 58,
          "text": "    if len(records) < 4:",
          "label": "datasets.py: if len(records) < 4:"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 59,
          "text": "        raise ValueError(\"Corpus must contain at least four unique sentences.\")",
          "label": "datasets.py: raise ValueError(\"Corpus must contain at least four unique sentences.\")"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 60,
          "text": "    return split_records(records, random.Random(seed))",
          "label": "datasets.py: return split_records(records, random.Random(seed))"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 61,
          "text": "",
          "label": "datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 62,
          "text": "",
          "label": "datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 63,
          "text": "def write_jsonl(path: Path, records: list[dict]) -> None:",
          "label": "datasets.py: def write_jsonl(path: Path, records: list[dict]) -> None:"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 64,
          "text": "    with path.open(\"w\", encoding=\"utf-8\") as stream:",
          "label": "datasets.py: with path.open(\"w\", encoding=\"utf-8\") as stream:"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 65,
          "text": "        for record in records:",
          "label": "datasets.py: for record in records:"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 66,
          "text": "            stream.write(json.dumps(record) + \"\\n\")",
          "label": "datasets.py: stream.write(json.dumps(record) + \"\\n\")"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 67,
          "text": "",
          "label": "datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 68,
          "text": "",
          "label": "datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 69,
          "text": "def prepare_datasets(output: Path, seed: int = DEFAULT_SEED) -> dict:",
          "label": "datasets.py: def prepare_datasets(output: Path, seed: int = DEFAULT_SEED) -> dict:"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 70,
          "text": "    corpus = Path(__file__).resolve().parents[1] / \"data\" / \"corpus.txt\"",
          "label": "datasets.py: corpus = Path(__file__).resolve().parents[1] / \"data\" / \"corpus.txt\""
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 71,
          "text": "    image_train, image_validation = build_images(seed)",
          "label": "datasets.py: image_train, image_validation = build_images(seed)"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 72,
          "text": "    text_train, text_validation = build_text(corpus, seed)",
          "label": "datasets.py: text_train, text_validation = build_text(corpus, seed)"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 73,
          "text": "    output.mkdir(parents=True, exist_ok=True)",
          "label": "datasets.py: output.mkdir(parents=True, exist_ok=True)"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 74,
          "text": "    datasets = {",
          "label": "datasets.py: datasets = {"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 75,
          "text": "        \"images_train\": image_train,",
          "label": "datasets.py: \"images_train\": image_train,"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 76,
          "text": "        \"images_validation\": image_validation,",
          "label": "datasets.py: \"images_validation\": image_validation,"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 77,
          "text": "        \"text_train\": text_train,",
          "label": "datasets.py: \"text_train\": text_train,"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 78,
          "text": "        \"text_validation\": text_validation,",
          "label": "datasets.py: \"text_validation\": text_validation,"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 79,
          "text": "    }",
          "label": "datasets.py: }"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 80,
          "text": "    for name, records in datasets.items():",
          "label": "datasets.py: for name, records in datasets.items():"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 81,
          "text": "        write_jsonl(output / f\"{name}.jsonl\", records)",
          "label": "datasets.py: write_jsonl(output / f\"{name}.jsonl\", records)"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 82,
          "text": "    manifest = {",
          "label": "datasets.py: manifest = {"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 83,
          "text": "        \"seed\": seed,",
          "label": "datasets.py: \"seed\": seed,"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 84,
          "text": "        \"image_shape\": [SIZE, SIZE],",
          "label": "datasets.py: \"image_shape\": [SIZE, SIZE],"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 85,
          "text": "        \"image_value_range\": [0, 255],",
          "label": "datasets.py: \"image_value_range\": [0, 255],"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 86,
          "text": "        \"labels\": list(LABELS),",
          "label": "datasets.py: \"labels\": list(LABELS),"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 87,
          "text": "        \"train_fraction\": TRAIN_FRACTION,",
          "label": "datasets.py: \"train_fraction\": TRAIN_FRACTION,"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 88,
          "text": "        \"counts\": {name: len(records) for name, records in datasets.items()},",
          "label": "datasets.py: \"counts\": {name: len(records) for name, records in datasets.items()},"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 89,
          "text": "        \"source\": \"Synthetic grayscale patterns and original toy text\",",
          "label": "datasets.py: \"source\": \"Synthetic grayscale patterns and original toy text\","
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 90,
          "text": "    }",
          "label": "datasets.py: }"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 91,
          "text": "    (output / \"manifest.json\").write_text(json.dumps(manifest, indent=2) + \"\\n\", encoding=\"utf-8\")",
          "label": "datasets.py: (output / \"manifest.json\").write_text(json.dumps(manifest, indent=2) + \"\\n\", encod"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 92,
          "text": "    return manifest",
          "label": "datasets.py: return manifest"
        },
        {
          "kind": "terminal",
          "command": "python -c \"from generative_ai_studio.datasets import build_images; print([len(x) for x in build_images()])\"",
          "label": "Run a small inspection of the image train/validation sizes",
          "output": "[48, 16]"
        },
        {
          "kind": "terminal",
          "command": "python -c \"from generative_ai_studio.datasets import build_images; print(build_images()[0][0]['pixels'][:8])\"",
          "label": "Inspect the first image row; grayscale values range from 0 to 255",
          "output": "[example: 2, 11, 7, 3, 5, 8, 0, 15]"
        },
        {
          "kind": "create",
          "file": "tests/test_datasets.py",
          "language": "python",
          "command": "Editor: New File → tests/test_datasets.py",
          "label": "Write acceptance tests for dataset counts, integrity, and deterministic generation"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 0,
          "text": "import json",
          "label": "test_datasets.py: import json"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 1,
          "text": "import random",
          "label": "test_datasets.py: import random"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 2,
          "text": "import tempfile",
          "label": "test_datasets.py: import tempfile"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 3,
          "text": "import unittest",
          "label": "test_datasets.py: import unittest"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 4,
          "text": "from collections import Counter",
          "label": "test_datasets.py: from collections import Counter"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 5,
          "text": "from pathlib import Path",
          "label": "test_datasets.py: from pathlib import Path"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 6,
          "text": "",
          "label": "test_datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 7,
          "text": "from generative_ai_studio.datasets import (",
          "label": "test_datasets.py: from generative_ai_studio.datasets import ("
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 8,
          "text": "    LABELS, build_images, build_text, make_image, prepare_datasets, split_records,",
          "label": "test_datasets.py: LABELS, build_images, build_text, make_image, prepare_datasets, split_records,"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 9,
          "text": ")",
          "label": "test_datasets.py: )"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 10,
          "text": "",
          "label": "test_datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 11,
          "text": "",
          "label": "test_datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 12,
          "text": "class DatasetTests(unittest.TestCase):",
          "label": "test_datasets.py: class DatasetTests(unittest.TestCase):"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 13,
          "text": "    def test_image_split_and_shape(self):",
          "label": "test_datasets.py: def test_image_split_and_shape(self):"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 14,
          "text": "        train, validation = build_images()",
          "label": "test_datasets.py: train, validation = build_images()"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 15,
          "text": "        self.assertEqual((len(train), len(validation)), (48, 16))",
          "label": "test_datasets.py: self.assertEqual((len(train), len(validation)), (48, 16))"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 16,
          "text": "        self.assertEqual(Counter(row[\"label\"] for row in train), dict.fromkeys(LABELS, 12))",
          "label": "test_datasets.py: self.assertEqual(Counter(row[\"label\"] for row in train), dict.fromkeys(LABELS, 12)"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 17,
          "text": "        self.assertEqual(Counter(row[\"label\"] for row in validation), dict.fromkeys(LABELS, 4))",
          "label": "test_datasets.py: self.assertEqual(Counter(row[\"label\"] for row in validation), dict.fromkeys(LABELS"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 18,
          "text": "        self.assertTrue({row[\"id\"] for row in train}.isdisjoint(row[\"id\"] for row in validation))",
          "label": "test_datasets.py: self.assertTrue({row[\"id\"] for row in train}.isdisjoint(row[\"id\"] for row in valid"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 19,
          "text": "        for row in train + validation:",
          "label": "test_datasets.py: for row in train + validation:"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 20,
          "text": "            self.assertEqual(len(row[\"pixels\"]), 64)",
          "label": "test_datasets.py: self.assertEqual(len(row[\"pixels\"]), 64)"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 21,
          "text": "            self.assertTrue(all(0 <= value <= 255 for value in row[\"pixels\"]))",
          "label": "test_datasets.py: self.assertTrue(all(0 <= value <= 255 for value in row[\"pixels\"]))"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 22,
          "text": "",
          "label": "test_datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 23,
          "text": "    def test_reproducibility(self):",
          "label": "test_datasets.py: def test_reproducibility(self):"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 24,
          "text": "        self.assertEqual(build_images(42), build_images(42))",
          "label": "test_datasets.py: self.assertEqual(build_images(42), build_images(42))"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 25,
          "text": "        self.assertNotEqual(build_images(42), build_images(43))",
          "label": "test_datasets.py: self.assertNotEqual(build_images(42), build_images(43))"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 26,
          "text": "",
          "label": "test_datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 27,
          "text": "    def test_manifest_and_generated_files(self):",
          "label": "test_datasets.py: def test_manifest_and_generated_files(self):"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 28,
          "text": "        with tempfile.TemporaryDirectory() as directory:",
          "label": "test_datasets.py: with tempfile.TemporaryDirectory() as directory:"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 29,
          "text": "            output = Path(directory)",
          "label": "test_datasets.py: output = Path(directory)"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 30,
          "text": "            manifest = prepare_datasets(output)",
          "label": "test_datasets.py: manifest = prepare_datasets(output)"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 31,
          "text": "            self.assertEqual(manifest[\"counts\"], {",
          "label": "test_datasets.py: self.assertEqual(manifest[\"counts\"], {"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 32,
          "text": "                \"images_train\": 48, \"images_validation\": 16,",
          "label": "test_datasets.py: \"images_train\": 48, \"images_validation\": 16,"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 33,
          "text": "                \"text_train\": 9, \"text_validation\": 3,",
          "label": "test_datasets.py: \"text_train\": 9, \"text_validation\": 3,"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 34,
          "text": "            })",
          "label": "test_datasets.py: })"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 35,
          "text": "            for name, count in manifest[\"counts\"].items():",
          "label": "test_datasets.py: for name, count in manifest[\"counts\"].items():"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 36,
          "text": "                rows = [json.loads(line) for line in (output / f\"{name}.jsonl\").read_text().splitlines()]",
          "label": "test_datasets.py: rows = [json.loads(line) for line in (output / f\"{name}.jsonl\").read_text().splitl"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 37,
          "text": "                self.assertEqual(len(rows), count)",
          "label": "test_datasets.py: self.assertEqual(len(rows), count)"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 38,
          "text": "            self.assertEqual(json.loads((output / \"manifest.json\").read_text()), manifest)",
          "label": "test_datasets.py: self.assertEqual(json.loads((output / \"manifest.json\").read_text()), manifest)"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 39,
          "text": "",
          "label": "test_datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 40,
          "text": "    def test_split_does_not_mutate_input(self):",
          "label": "test_datasets.py: def test_split_does_not_mutate_input(self):"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 41,
          "text": "        records = [{\"id\": i} for i in range(8)]",
          "label": "test_datasets.py: records = [{\"id\": i} for i in range(8)]"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 42,
          "text": "        original = records.copy()",
          "label": "test_datasets.py: original = records.copy()"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 43,
          "text": "        split_records(records, random.Random(42))",
          "label": "test_datasets.py: split_records(records, random.Random(42))"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 44,
          "text": "        self.assertEqual(records, original)",
          "label": "test_datasets.py: self.assertEqual(records, original)"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 45,
          "text": "",
          "label": "test_datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 46,
          "text": "    def test_unknown_label_is_rejected(self):",
          "label": "test_datasets.py: def test_unknown_label_is_rejected(self):"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 47,
          "text": "        with self.assertRaises(ValueError):",
          "label": "test_datasets.py: with self.assertRaises(ValueError):"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 48,
          "text": "            make_image(\"unknown\", random.Random(42))",
          "label": "test_datasets.py: make_image(\"unknown\", random.Random(42))"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 49,
          "text": "",
          "label": "test_datasets.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 50,
          "text": "    def test_text_duplicate_filter_and_disjoint_split(self):",
          "label": "test_datasets.py: def test_text_duplicate_filter_and_disjoint_split(self):"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 51,
          "text": "        with tempfile.TemporaryDirectory() as directory:",
          "label": "test_datasets.py: with tempfile.TemporaryDirectory() as directory:"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 52,
          "text": "            corpus = Path(directory) / \"corpus.txt\"",
          "label": "test_datasets.py: corpus = Path(directory) / \"corpus.txt\""
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 53,
          "text": "            corpus.write_text(\"one\\ntwo\\nthree\\nfour\\none\\n\\n\", encoding=\"utf-8\")",
          "label": "test_datasets.py: corpus.write_text(\"one\\ntwo\\nthree\\nfour\\none\\n\\n\", encoding=\"utf-8\")"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 54,
          "text": "            train, validation = build_text(corpus)",
          "label": "test_datasets.py: train, validation = build_text(corpus)"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 55,
          "text": "            self.assertEqual((len(train), len(validation)), (3, 1))",
          "label": "test_datasets.py: self.assertEqual((len(train), len(validation)), (3, 1))"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 56,
          "text": "            self.assertTrue({row[\"text\"] for row in train}.isdisjoint(row[\"text\"] for row in validation))",
          "label": "test_datasets.py: self.assertTrue({row[\"text\"] for row in train}.isdisjoint(row[\"text\"] for row in v"
        },
        {
          "kind": "terminal",
          "command": "python -m unittest discover -s tests -v",
          "label": "Discover two realistic integrity bugs in the draft dataset service",
          "output": "Phase 1: 3 tests passed\nDataset tests: 4 passed, 2 failed\nFAIL: test_split_does_not_mutate_input — the shuffle mutated the caller's list.\nFAIL: test_unknown_label_is_rejected — ValueError not raised.\nRan 9 tests\nFAILED (failures=2)"
        },
        {
          "kind": "strike",
          "file": "generative_ai_studio/datasets.py",
          "at": 34,
          "label": "Review: Copy the list before shuffling so the input ordering is preserved"
        },
        {
          "kind": "remove",
          "file": "generative_ai_studio/datasets.py",
          "at": 34,
          "label": "Remove obsolete source line"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/datasets.py",
          "at": 34,
          "text": "    shuffled = records.copy()",
          "label": "Copy the list before shuffling so the input ordering is preserved"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/datasets.py",
          "at": 15,
          "text": "    if label not in LABELS:",
          "label": "datasets.py: if label not in LABELS:"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/datasets.py",
          "at": 16,
          "text": "        raise ValueError(f\"Unknown image label: {label}\")",
          "label": "datasets.py: raise ValueError(f\"Unknown image label: {label}\")"
        },
        {
          "kind": "terminal",
          "command": "python -m unittest discover -s tests -v",
          "label": "Verify the fixed split and unknown-label behavior",
          "output": "Phase 1: 3 tests passed\nDataset tests: 6 passed\nRan 9 tests\nOK"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 4,
          "text": "from pathlib import Path",
          "label": "cli.py: from pathlib import Path"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 5,
          "text": "",
          "label": "cli.py: Separate code blocks"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 7,
          "text": "from .datasets import DEFAULT_SEED, prepare_datasets",
          "label": "cli.py: from .datasets import DEFAULT_SEED, prepare_datasets"
        },
        {
          "kind": "strike",
          "file": "generative_ai_studio/cli.py",
          "at": 16,
          "label": "Review: Extend the existing CLI instead of replacing its startup behavior"
        },
        {
          "kind": "remove",
          "file": "generative_ai_studio/cli.py",
          "at": 16,
          "label": "Remove obsolete source line"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 16,
          "text": "    commands = parser.add_subparsers(dest=\"command\")",
          "label": "Extend the existing CLI instead of replacing its startup behavior"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 17,
          "text": "    prepare = commands.add_parser(\"prepare-data\", help=\"Create toy datasets\")",
          "label": "cli.py: prepare = commands.add_parser(\"prepare-data\", help=\"Create toy datasets\")"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 18,
          "text": "    prepare.add_argument(\"--output\", type=Path, default=Path(\"artifacts/datasets\"))",
          "label": "cli.py: prepare.add_argument(\"--output\", type=Path, default=Path(\"artifacts/datasets\"))"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 19,
          "text": "    prepare.add_argument(\"--seed\", type=int, default=DEFAULT_SEED)",
          "label": "cli.py: prepare.add_argument(\"--seed\", type=int, default=DEFAULT_SEED)"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 20,
          "text": "    args = parser.parse_args(argv)",
          "label": "cli.py: args = parser.parse_args(argv)"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 21,
          "text": "    if args.command == \"prepare-data\":",
          "label": "cli.py: if args.command == \"prepare-data\":"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 22,
          "text": "        manifest = prepare_datasets(args.output, args.seed)",
          "label": "cli.py: manifest = prepare_datasets(args.output, args.seed)"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 23,
          "text": "        for name, count in manifest[\"counts\"].items():",
          "label": "cli.py: for name, count in manifest[\"counts\"].items():"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 24,
          "text": "            print(f\"{name}: {count}\")",
          "label": "cli.py: print(f\"{name}: {count}\")"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 25,
          "text": "        print(f\"Saved manifest to {args.output / 'manifest.json'}\")",
          "label": "cli.py: print(f\"Saved manifest to {args.output / 'manifest.json'}\")"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 26,
          "text": "        return 0",
          "label": "cli.py: return 0"
        },
        {
          "kind": "terminal",
          "command": "python -m generative_ai_studio --help",
          "label": "Inspect the new subcommand without changing the original entry point",
          "output": "usage: generative-ai-studio [-h] [--version] {prepare-data} ..."
        },
        {
          "kind": "terminal",
          "command": "python -m generative_ai_studio prepare-data --help",
          "label": "Inspect the dataset configuration options",
          "output": "usage: generative-ai-studio prepare-data [-h] [--output OUTPUT] [--seed SEED]"
        },
        {
          "kind": "insert",
          "file": "tests/test_cli.py",
          "at": 1,
          "text": "import tempfile",
          "label": "test_cli.py: import tempfile"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 31,
          "text": "",
          "label": "test_cli.py: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 32,
          "text": "    def test_prepare_data_command(self):",
          "label": "test_cli.py: def test_prepare_data_command(self):"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 33,
          "text": "        with tempfile.TemporaryDirectory() as directory:",
          "label": "test_cli.py: with tempfile.TemporaryDirectory() as directory:"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 34,
          "text": "            output = io.StringIO()",
          "label": "test_cli.py: output = io.StringIO()"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 35,
          "text": "            with redirect_stdout(output):",
          "label": "test_cli.py: with redirect_stdout(output):"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 36,
          "text": "                status = main([\"prepare-data\", \"--output\", directory, \"--seed\", \"42\"])",
          "label": "test_cli.py: status = main([\"prepare-data\", \"--output\", directory, \"--seed\", \"42\"])"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 37,
          "text": "            self.assertEqual(status, 0)",
          "label": "test_cli.py: self.assertEqual(status, 0)"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 38,
          "text": "            self.assertTrue((Path(directory) / \"manifest.json\").is_file())",
          "label": "test_cli.py: self.assertTrue((Path(directory) / \"manifest.json\").is_file())"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 39,
          "text": "            self.assertIn(\"images_train: 48\", output.getvalue())",
          "label": "test_cli.py: self.assertIn(\"images_train: 48\", output.getvalue())"
        },
        {
          "kind": "terminal",
          "command": "python -m generative_ai_studio prepare-data --seed 42",
          "label": "Generate image and text datasets in the existing workspace",
          "output": "images_train: 48\nimages_validation: 16\ntext_train: 9\ntext_validation: 3\nSaved manifest to artifacts/datasets/manifest.json"
        },
        {
          "kind": "terminal",
          "command": "Get-ChildItem artifacts/datasets | Select-Object Name",
          "label": "Inspect the generated output files (PowerShell)",
          "output": "images_train.jsonl\nimages_validation.jsonl\nmanifest.json\ntext_train.jsonl\ntext_validation.jsonl"
        },
        {
          "kind": "terminal",
          "command": "Get-Content artifacts/datasets/manifest.json",
          "label": "Review the manifest and confirm provenance",
          "output": "{\n  \"seed\": 42,\n  \"image_shape\": [\n    8,\n    8\n  ],\n  \"image_value_range\": [\n    0,\n    255\n  ],\n  \"labels\": [\n    \"horizontal\",\n    \"vertical\",\n    \"diagonal\",\n    \"box\"\n  ],\n  \"train_fraction\": 0.75,\n  \"counts\": {\n    \"images_train\": 48,\n    \"images_validation\": 16,\n    \"text_train\": 9,\n    \"text_validation\": 3\n  },\n  \"source\": \"Synthetic grayscale patterns and original toy text\"\n}"
        },
        {
          "kind": "terminal",
          "command": "git check-ignore artifacts/datasets/manifest.json",
          "label": "Verify generated data does not enter source control",
          "output": "artifacts/datasets/manifest.json"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 26,
          "text": "",
          "label": "README.md: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 27,
          "text": "## Phase 2 — Dataset preparation",
          "label": "README.md: ## Phase 2 — Dataset preparation"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 28,
          "text": "",
          "label": "README.md: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 29,
          "text": "Continue in the same checkout and activated environment. Generate the learning dataset:",
          "label": "README.md: Continue in the same checkout and activated environment. Generate the learning dat"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 30,
          "text": "",
          "label": "README.md: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 31,
          "text": "```sh",
          "label": "README.md: ```sh"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 32,
          "text": "python -m generative_ai_studio prepare-data --seed 42",
          "label": "README.md: python -m generative_ai_studio prepare-data --seed 42"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 33,
          "text": "python -m unittest discover -s tests -v",
          "label": "README.md: python -m unittest discover -s tests -v"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 34,
          "text": "```",
          "label": "README.md: ```"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 35,
          "text": "",
          "label": "README.md: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 36,
          "text": "Output: `artifacts/datasets/` (excluded from Git).",
          "label": "README.md: Output: `artifacts/datasets/` (excluded from Git)."
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 37,
          "text": "- Images: 64 synthetic 8×8 grayscale patterns, four balanced labels; 48 training, 16 validation.",
          "label": "README.md: - Images: 64 synthetic 8×8 grayscale patterns, four balanced labels; 48 training, "
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 38,
          "text": "- Text: 12 original toy sentences, deduplicated; 9 training, 3 validation.",
          "label": "README.md: - Text: 12 original toy sentences, deduplicated; 9 training, 3 validation."
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 39,
          "text": "- A manifest records the seed, counts, labels, shape, pixel range, split fraction and provenance.",
          "label": "README.md: - A manifest records the seed, counts, labels, shape, pixel range, split fraction "
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 40,
          "text": "",
          "label": "README.md: Separate code blocks"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 41,
          "text": "These tiny fixtures are for learning and smoke tests, not production training.",
          "label": "README.md: These tiny fixtures are for learning and smoke tests, not production training."
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 42,
          "text": "The original corpus is versioned under `data/`. Use the source checkout for the dataset command.",
          "label": "README.md: The original corpus is versioned under `data/`. Use the source checkout for the da"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 43,
          "text": "No real personal information or external datasets are required.",
          "label": "README.md: No real personal information or external datasets are required."
        },
        {
          "kind": "terminal",
          "command": "python -m unittest discover -s tests -v",
          "label": "Run the entire existing plus new suite before committing",
          "output": "CLI tests: 4 passed\nDataset tests: 6 passed\nRan 10 tests\nOK"
        },
        {
          "kind": "terminal",
          "command": "git status --short",
          "label": "Review all changes before staging",
          "output": " M .gitignore\n M README.md\n M generative_ai_studio/cli.py\n M tests/test_cli.py\n?? data/\n?? generative_ai_studio/datasets.py\n?? tests/test_datasets.py"
        },
        {
          "kind": "terminal",
          "command": "git add .gitignore README.md data generative_ai_studio tests",
          "label": "Stage the Phase 2 source changes, excluding generated artifacts"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --check",
          "label": "Review whitespace in the staged patch"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --stat",
          "label": "Confirm the scope of the second phase commit",
          "output": "7 files changed (dataset source, CLI integration, tests and documentation)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Prepare reproducible image and text datasets\"",
          "label": "Commit the Phase 2 foundation on top of Phase 1",
          "output": "[main <example-hash>] Prepare reproducible image and text datasets"
        },
        {
          "kind": "terminal",
          "command": "git status --short --branch",
          "label": "Confirm the second phase ends with a clean workspace",
          "output": "## main"
        },
        {
          "kind": "terminal",
          "command": "git log -2 --oneline",
          "label": "Inspect the two consecutive milestones, ready for VAE development",
          "output": "<example-hash> Prepare reproducible image and text datasets\n<example-hash> Initialize Generative AI Studio CLI and tests"
        }
      ]
    }
  ]
};
