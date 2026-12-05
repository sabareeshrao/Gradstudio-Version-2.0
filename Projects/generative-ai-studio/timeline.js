export const project = {
  "name": "generative-ai-studio",
  "startMinute": 1,
  "plannedPhaseCount": 12,
  "stages": [
    {
      "id": 1,
      "title": "Project initialization and environment setup",
      "actions": [
        {
          "kind": "terminal",
          "command": "python --version",
          "label": "Verify Python version",
          "output": "Python 3.12.4 (example)"
        },
        {
          "kind": "terminal",
          "command": "git --version",
          "label": "Confirm Git is available",
          "output": "git version 2.45.2 (example)"
        },
        {
          "kind": "terminal",
          "command": "mkdir generative-ai-studio",
          "label": "Create an isolated project directory"
        },
        {
          "kind": "terminal",
          "command": "cd generative-ai-studio",
          "label": "Enter the project workspace"
        },
        {
          "kind": "terminal",
          "command": "git init -b main",
          "label": "Initialize local Git history",
          "output": "Initialized empty Git repository in generative-ai-studio/.git/"
        },
        {
          "kind": "terminal",
          "command": "code .",
          "label": "Open the workspace in the editor"
        },
        {
          "kind": "terminal",
          "command": "python -m venv .venv",
          "label": "Create the project virtual environment"
        },
        {
          "kind": "terminal",
          "command": ".\\.venv\\Scripts\\Activate.ps1",
          "label": "Activate the virtual environment (PowerShell; macOS/Linux: source .venv/bin/activate)",
          "output": "(.venv) PS generative-ai-studio>"
        },
        {
          "kind": "terminal",
          "command": "python -c \"import sys; print(sys.executable)\"",
          "label": "Verify the active Python interpreter",
          "output": "generative-ai-studio\\.venv\\Scripts\\python.exe (example)"
        },
        {
          "kind": "terminal",
          "command": "python -m pip --version",
          "label": "Confirm pip belongs to the virtual environment",
          "output": "pip 24.0 from .venv\\Lib\\site-packages\\pip (python 3.12) (example)"
        },
        {
          "kind": "terminal",
          "command": "mkdir generative_ai_studio",
          "label": "Create the application package"
        },
        {
          "kind": "terminal",
          "command": "mkdir tests",
          "label": "Create a separate test directory"
        },
        {
          "kind": "create",
          "file": ".gitignore",
          "language": "text",
          "command": "Editor: New File → .gitignore",
          "label": "Keep generated and local files out of version control"
        },
        {
          "kind": "add",
          "file": ".gitignore",
          "at": 0,
          "text": ".venv/",
          "label": "Ignore the virtual environment"
        },
        {
          "kind": "add",
          "file": ".gitignore",
          "at": 1,
          "text": "__pycache__/",
          "label": "Ignore Python bytecode cache"
        },
        {
          "kind": "add",
          "file": ".gitignore",
          "at": 2,
          "text": "*.py[cod]",
          "label": "Ignore compiled Python artifacts"
        },
        {
          "kind": "add",
          "file": ".gitignore",
          "at": 3,
          "text": ".env",
          "label": "Prevent local environment secrets from entering Git"
        },
        {
          "kind": "terminal",
          "command": "git status --short",
          "label": "Review the initial repository state",
          "output": "?? .gitignore"
        },
        {
          "kind": "create",
          "file": "pyproject.toml",
          "language": "toml",
          "command": "Editor: New File → pyproject.toml",
          "label": "Create project metadata"
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 0,
          "text": "[project]",
          "label": "Declare standard project metadata"
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 1,
          "text": "name = \"generative-ai-studio\"",
          "label": "Set distribution name"
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 2,
          "text": "version = \"0.1.0\"",
          "label": "Set the first development version"
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 3,
          "text": "description = \"A guided generative AI laboratory\"",
          "label": "Document the purpose of the application"
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 4,
          "text": "requires-python = \">=3.12\"",
          "label": "Set an initial Python version requirement"
        },
        {
          "kind": "add",
          "file": "pyproject.toml",
          "at": 5,
          "text": "dependencies = []",
          "label": "No external packages are necessary for this phase"
        },
        {
          "kind": "terminal",
          "command": "python -c \"import tomllib; print(tomllib.load(open('pyproject.toml', 'rb'))['project']['name'])\"",
          "label": "Parse project metadata using the standard library",
          "output": "generative-ai-studio"
        },
        {
          "kind": "strike",
          "file": "pyproject.toml",
          "at": 4,
          "label": "Review: Support Python 3.11+ because tomllib is the newest required standard-library feature — mark old line for replacement"
        },
        {
          "kind": "remove",
          "file": "pyproject.toml",
          "at": 4,
          "label": "Remove obsolete line from pyproject.toml"
        },
        {
          "kind": "insert",
          "file": "pyproject.toml",
          "at": 4,
          "text": "requires-python = \">=3.11\"",
          "label": "Apply correction: Support Python 3.11+ because tomllib is the newest required standard-library feature"
        },
        {
          "kind": "create",
          "file": "generative_ai_studio/__init__.py",
          "language": "python",
          "command": "Editor: New File → generative_ai_studio/__init__.py",
          "label": "Mark the package as importable"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__init__.py",
          "at": 0,
          "text": "\"\"\"Generative AI Studio application package.\"\"\"",
          "label": "Document package responsibility"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__init__.py",
          "at": 1,
          "text": "",
          "label": "Separate module documentation from code"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__init__.py",
          "at": 2,
          "text": "__version__ = \"0.1.0\"",
          "label": "Expose the initial package version"
        },
        {
          "kind": "create",
          "file": "generative_ai_studio/cli.py",
          "language": "python",
          "command": "Editor: New File → generative_ai_studio/cli.py",
          "label": "Create a command-line entry function"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 0,
          "text": "\"\"\"Command-line interface for Generative AI Studio.\"\"\"",
          "label": "Document the CLI module"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 1,
          "text": "",
          "label": "Separate module documentation"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 2,
          "text": "",
          "label": "Reserve space before the main function"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 3,
          "text": "def main() -> int:",
          "label": "Define the CLI entry point with an integer exit status"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 4,
          "text": "    print(\"GenAI Studio started\")",
          "label": "Print the initial startup message"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/cli.py",
          "at": 5,
          "text": "    return 0",
          "label": "Report a successful run"
        },
        {
          "kind": "create",
          "file": "generative_ai_studio/__main__.py",
          "language": "python",
          "command": "Editor: New File → generative_ai_studio/__main__.py",
          "label": "Enable package execution with python -m"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__main__.py",
          "at": 0,
          "text": "\"\"\"Run Generative AI Studio as a Python module.\"\"\"",
          "label": "Document module execution"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__main__.py",
          "at": 1,
          "text": "",
          "label": "Separate documentation from imports"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__main__.py",
          "at": 2,
          "text": "from .cli import main",
          "label": "Import the reusable CLI entry point"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__main__.py",
          "at": 3,
          "text": "",
          "label": "Separate import from entry guard"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__main__.py",
          "at": 4,
          "text": "",
          "label": "Preserve standard Python spacing"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__main__.py",
          "at": 5,
          "text": "if __name__ == \"__main__\":",
          "label": "Protect the module entry point"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__main__.py",
          "at": 6,
          "text": "    raise SystemExit(main())",
          "label": "Pass the CLI return value to the operating system"
        },
        {
          "kind": "terminal",
          "command": "python -m generative_ai_studio",
          "label": "Run the first working package entry point",
          "output": "GenAI Studio started"
        },
        {
          "kind": "create",
          "file": "tests/test_cli.py",
          "language": "python",
          "command": "Editor: New File → tests/test_cli.py",
          "label": "Add a test for the startup contract"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 0,
          "text": "import io",
          "label": "Import in-memory text streams for capture"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 1,
          "text": "import unittest",
          "label": "Use Python's built-in unit test framework"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 2,
          "text": "from contextlib import redirect_stdout",
          "label": "Capture console output without a real terminal"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 3,
          "text": "",
          "label": "Separate standard-library and application imports"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 4,
          "text": "from generative_ai_studio.cli import main",
          "label": "Import the function under test"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 5,
          "text": "",
          "label": "Separate imports and test class"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 6,
          "text": "",
          "label": "Preserve class spacing"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 7,
          "text": "class CliTests(unittest.TestCase):",
          "label": "Create the CLI smoke-test class"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 8,
          "text": "    def test_main_prints_startup_message(self):",
          "label": "Verify the public startup message and exit status"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 9,
          "text": "        output = io.StringIO()",
          "label": "Allocate an in-memory output stream"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 10,
          "text": "        with redirect_stdout(output):",
          "label": "Temporarily redirect standard output"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 11,
          "text": "            result = main()",
          "label": "Execute the CLI entry function"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 12,
          "text": "        self.assertEqual(result, 0)",
          "label": "Check that the return code reports success"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 13,
          "text": "        self.assertEqual(output.getvalue().strip(), \"Generative AI Studio ready.\")",
          "label": "Check the agreed application startup text"
        },
        {
          "kind": "add",
          "file": "tests/test_cli.py",
          "at": 14,
          "text": "",
          "label": "End the test method"
        },
        {
          "kind": "terminal",
          "command": "python -m unittest discover -s tests -v",
          "label": "Run the smoke test; identify a mismatch in the CLI contract",
          "output": "test_main_prints_startup_message (test_cli.CliTests.test_main_prints_startup_message) ... FAIL\n\nAssertionError: 'GenAI Studio started' != 'Generative AI Studio ready.'\n\nRan 1 test\nFAILED (failures=1)"
        },
        {
          "kind": "strike",
          "file": "generative_ai_studio/cli.py",
          "at": 4,
          "label": "Review: Use the full agreed startup message — mark old line for replacement"
        },
        {
          "kind": "remove",
          "file": "generative_ai_studio/cli.py",
          "at": 4,
          "label": "Remove obsolete line from generative_ai_studio/cli.py"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 4,
          "text": "    print(\"Generative AI Studio ready.\")",
          "label": "Apply correction: Use the full agreed startup message"
        },
        {
          "kind": "terminal",
          "command": "python -m unittest discover -s tests -v",
          "label": "Re-run the test after the correction",
          "output": "test_main_prints_startup_message (test_cli.CliTests.test_main_prints_startup_message) ... ok\n\nRan 1 test\nOK"
        },
        {
          "kind": "terminal",
          "command": "python -m generative_ai_studio",
          "label": "Manually confirm the updated command-line behavior",
          "output": "Generative AI Studio ready."
        },
        {
          "kind": "create",
          "file": "README.md",
          "language": "markdown",
          "command": "Editor: New File → README.md",
          "label": "Document the project and its current scope"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 0,
          "text": "# Generative AI Studio",
          "label": "Introduce the repository"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 1,
          "text": "",
          "label": "Separate the heading from its description"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 2,
          "text": "Independent chapter project: Fundamentals of Generative AI.",
          "label": "Map this project to Chapter 1"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 3,
          "text": "",
          "label": "Separate the project purpose"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 4,
          "text": "## Phase 1 — Initialization and environment setup",
          "label": "Identify the completed implementation phase"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 5,
          "text": "",
          "label": "Separate the setup heading"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 6,
          "text": "Python 3.11 or later. Phase 1 uses only the standard library.",
          "label": "Declare the runtime requirement and dependency policy"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 7,
          "text": "",
          "label": "Separate requirements from installation"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 8,
          "text": "### Run locally",
          "label": "Introduce the local setup instructions"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 9,
          "text": "",
          "label": "Separate heading and commands"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 10,
          "text": "```sh",
          "label": "Start the shell command block"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 11,
          "text": "python -m venv .venv",
          "label": "Document creation of the virtual environment"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 12,
          "text": "# Windows PowerShell: .\\.venv\\Scripts\\Activate.ps1",
          "label": "Document Windows activation"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 13,
          "text": "# macOS/Linux: source .venv/bin/activate",
          "label": "Document macOS/Linux activation"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 14,
          "text": "python -m generative_ai_studio",
          "label": "Document application startup"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 15,
          "text": "python -m unittest discover -s tests -v",
          "label": "Document the verification command"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 16,
          "text": "```",
          "label": "Close shell commands"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 17,
          "text": "",
          "label": "Separate the run and scope sections"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 18,
          "text": "Phase 1 establishes the project structure, entry point, and smoke test.",
          "label": "State the completed scope explicitly"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 19,
          "text": "Model implementations and third-party dependencies begin in later phases.",
          "label": "Avoid claiming future phases are implemented"
        },
        {
          "kind": "terminal",
          "command": "python -m compileall -q generative_ai_studio tests",
          "label": "Check syntax of all Python modules and tests"
        },
        {
          "kind": "terminal",
          "command": "python -m unittest discover -s tests -v",
          "label": "Run the final smoke test before committing",
          "output": "test_main_prints_startup_message (test_cli.CliTests.test_main_prints_startup_message) ... ok\n\nRan 1 test\nOK"
        },
        {
          "kind": "terminal",
          "command": "git status --short",
          "label": "Inspect all intended tracked files",
          "output": "?? .gitignore\n?? README.md\n?? generative_ai_studio/\n?? pyproject.toml\n?? tests/"
        },
        {
          "kind": "terminal",
          "command": "git add .gitignore README.md pyproject.toml generative_ai_studio tests",
          "label": "Stage the reviewed application and test files"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --stat",
          "label": "Review the staged changes before committing",
          "output": " .gitignore                     |  4 ++++\n README.md                      | 20 ++++++++++++++++++++\n generative_ai_studio/__init__.py |  3 +++\n generative_ai_studio/__main__.py |  7 +++++++\n generative_ai_studio/cli.py      |  6 ++++++\n pyproject.toml                  |  6 ++++++\n tests/test_cli.py               | 15 +++++++++++++++\n 7 files changed, 61 insertions(+)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Initialize Generative AI Studio and verify CLI startup\"",
          "label": "Commit the Phase 1 foundation (example; local Git identity must be configured)",
          "output": "[main (root-commit) <example-hash>] Initialize Generative AI Studio and verify CLI startup\n 7 files changed, 61 insertions(+)"
        },
        {
          "kind": "terminal",
          "command": "git status --short",
          "label": "Verify a clean working tree",
          "output": ""
        },
        {
          "kind": "terminal",
          "command": "git log -1 --oneline",
          "label": "Review the phase milestone",
          "output": "<example-hash> Initialize Generative AI Studio and verify CLI startup"
        }
      ]
    },
    {
      "id": 2,
      "title": "Dataset preparation",
      "actions": [
        {
          "kind": "terminal",
          "command": "git status --short",
          "label": "Confirm Phase 1 was committed",
          "output": ""
        },
        {
          "kind": "terminal",
          "command": "python -m generative_ai_studio",
          "label": "Confirm the baseline entry point",
          "output": "Generative AI Studio ready."
        },
        {
          "kind": "terminal",
          "command": "mkdir data",
          "label": "Create a directory for versioned synthetic source data"
        },
        {
          "kind": "add",
          "file": ".gitignore",
          "at": 4,
          "text": "artifacts/",
          "label": "Keep generated dataset files out of Git"
        },
        {
          "kind": "create",
          "file": "data/corpus.txt",
          "language": "text",
          "command": "Editor: New File → data/corpus.txt",
          "label": "Create a small original text corpus for the later language-model phases"
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 0,
          "text": "A model learns patterns from examples.",
          "label": "Write a synthetic, non-personal training sentence"
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 1,
          "text": "A dataset contains observations and labels.",
          "label": "Write a synthetic, non-personal training sentence"
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 2,
          "text": "A neural network transforms input into output.",
          "label": "Write a synthetic, non-personal training sentence"
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 3,
          "text": "A generator produces new samples from noise.",
          "label": "Write a synthetic, non-personal training sentence"
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 4,
          "text": "A discriminator compares real and generated samples.",
          "label": "Write a synthetic, non-personal training sentence"
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 5,
          "text": "An encoder maps observations into a latent space.",
          "label": "Write a synthetic, non-personal training sentence"
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 6,
          "text": "A decoder reconstructs observations from latent vectors.",
          "label": "Write a synthetic, non-personal training sentence"
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 7,
          "text": "A token represents a unit of text.",
          "label": "Write a synthetic, non-personal training sentence"
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 8,
          "text": "A transformer attends to relationships between tokens.",
          "label": "Write a synthetic, non-personal training sentence"
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 9,
          "text": "A validation set evaluates a model on unseen examples.",
          "label": "Write a synthetic, non-personal training sentence"
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 10,
          "text": "A seed makes a random experiment reproducible.",
          "label": "Write a synthetic, non-personal training sentence"
        },
        {
          "kind": "add",
          "file": "data/corpus.txt",
          "at": 11,
          "text": "A good experiment records its data and configuration.",
          "label": "Write a synthetic, non-personal training sentence"
        },
        {
          "kind": "create",
          "file": "generative_ai_studio/datasets.py",
          "language": "python",
          "command": "Editor: New File → generative_ai_studio/datasets.py",
          "label": "Implement a reproducible dataset pipeline"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 0,
          "text": "\"\"\"Prepare deterministic toy image and text datasets.\"\"\"",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 1,
          "text": "",
          "label": "Separate code blocks in generative_ai_studio/datasets.py"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 2,
          "text": "import json",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 3,
          "text": "import random",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 4,
          "text": "from pathlib import Path",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 5,
          "text": "",
          "label": "Separate code blocks in generative_ai_studio/datasets.py"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 6,
          "text": "LABELS = (\"horizontal\", \"vertical\", \"diagonal\", \"box\")",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 7,
          "text": "SIZE = 8",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 8,
          "text": "SAMPLES_PER_LABEL = 16",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 9,
          "text": "TRAIN_FRACTION = 0.50",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 10,
          "text": "DEFAULT_SEED = 42",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 11,
          "text": "",
          "label": "Separate code blocks in generative_ai_studio/datasets.py"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 12,
          "text": "",
          "label": "Separate code blocks in generative_ai_studio/datasets.py"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 13,
          "text": "def make_image(label: str, rng: random.Random) -> list[int]:",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 14,
          "text": "    \"\"\"Generate a small grayscale pattern with random brightness.\"\"\"",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 15,
          "text": "    position = rng.randrange(1, SIZE - 1)",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 16,
          "text": "    pixels = []",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 17,
          "text": "    for row in range(SIZE):",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 18,
          "text": "        for col in range(SIZE):",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 19,
          "text": "            if label == \"horizontal\":",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 20,
          "text": "                lit = row == position",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 21,
          "text": "            elif label == \"vertical\":",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 22,
          "text": "                lit = col == position",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 23,
          "text": "            elif label == \"diagonal\":",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 24,
          "text": "                lit = col == (row + position) % SIZE",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 25,
          "text": "            else:",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 26,
          "text": "                lit = (1 <= row <= 6 and col in (1, 6)) or (",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 27,
          "text": "                    1 <= col <= 6 and row in (1, 6)",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 28,
          "text": "                )",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 29,
          "text": "            pixels.append(rng.randrange(180, 256) if lit else rng.randrange(0, 16))",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 30,
          "text": "    return pixels",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 31,
          "text": "",
          "label": "Separate code blocks in generative_ai_studio/datasets.py"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 32,
          "text": "",
          "label": "Separate code blocks in generative_ai_studio/datasets.py"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 33,
          "text": "def split_records(records: list[dict], rng: random.Random) -> tuple[list, list]:",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 34,
          "text": "    shuffled = records.copy()",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 35,
          "text": "    rng.shuffle(shuffled)",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 36,
          "text": "    cutoff = int(len(shuffled) * TRAIN_FRACTION)",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 37,
          "text": "    return shuffled[:cutoff], shuffled[cutoff:]",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 38,
          "text": "",
          "label": "Separate code blocks in generative_ai_studio/datasets.py"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 39,
          "text": "",
          "label": "Separate code blocks in generative_ai_studio/datasets.py"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 40,
          "text": "def build_images(seed: int = DEFAULT_SEED) -> tuple[list, list]:",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 41,
          "text": "    rng = random.Random(seed)",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 42,
          "text": "    train, validation = [], []",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 43,
          "text": "    for label in LABELS:",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 44,
          "text": "        records = [",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 45,
          "text": "            {\"id\": f\"{label}-{i:02d}\", \"label\": label, \"pixels\": make_image(label, rng)}",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 46,
          "text": "            for i in range(SAMPLES_PER_LABEL)",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 47,
          "text": "        ]",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 48,
          "text": "        group_train, group_validation = split_records(records, rng)",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 49,
          "text": "        train.extend(group_train)",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 50,
          "text": "        validation.extend(group_validation)",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 51,
          "text": "    return train, validation",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 52,
          "text": "",
          "label": "Separate code blocks in generative_ai_studio/datasets.py"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 53,
          "text": "",
          "label": "Separate code blocks in generative_ai_studio/datasets.py"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 54,
          "text": "def build_text(corpus: Path, seed: int = DEFAULT_SEED) -> tuple[list, list]:",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 55,
          "text": "    sentences = [line.strip() for line in corpus.read_text(encoding=\"utf-8\").splitlines()]",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 56,
          "text": "    unique = list(dict.fromkeys(line for line in sentences if line))",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 57,
          "text": "    records = [{\"id\": f\"text-{i:02d}\", \"text\": text} for i, text in enumerate(unique)]",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 58,
          "text": "    if len(records) < 4:",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 59,
          "text": "        raise ValueError(\"Corpus must contain at least four unique sentences.\")",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 60,
          "text": "    return split_records(records, random.Random(seed))",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 61,
          "text": "",
          "label": "Separate code blocks in generative_ai_studio/datasets.py"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 62,
          "text": "",
          "label": "Separate code blocks in generative_ai_studio/datasets.py"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 63,
          "text": "def write_jsonl(path: Path, records: list[dict]) -> None:",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 64,
          "text": "    with path.open(\"w\", encoding=\"utf-8\") as stream:",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 65,
          "text": "        for record in records:",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 66,
          "text": "            stream.write(json.dumps(record) + \"\\n\")",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 67,
          "text": "",
          "label": "Separate code blocks in generative_ai_studio/datasets.py"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 68,
          "text": "",
          "label": "Separate code blocks in generative_ai_studio/datasets.py"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 69,
          "text": "def prepare_datasets(output: Path, seed: int = DEFAULT_SEED) -> dict:",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 70,
          "text": "    corpus = Path(__file__).resolve().parents[1] / \"data\" / \"corpus.txt\"",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 71,
          "text": "    image_train, image_validation = build_images(seed)",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 72,
          "text": "    text_train, text_validation = build_text(corpus, seed)",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 73,
          "text": "    output.mkdir(parents=True, exist_ok=True)",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 74,
          "text": "    datasets = {",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 75,
          "text": "        \"images_train\": image_train,",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 76,
          "text": "        \"images_validation\": image_validation,",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 77,
          "text": "        \"text_train\": text_train,",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 78,
          "text": "        \"text_validation\": text_validation,",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 79,
          "text": "    }",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 80,
          "text": "    for name, records in datasets.items():",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 81,
          "text": "        write_jsonl(output / f\"{name}.jsonl\", records)",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 82,
          "text": "    manifest = {",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 83,
          "text": "        \"seed\": seed,",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 84,
          "text": "        \"image_shape\": [SIZE, SIZE],",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 85,
          "text": "        \"image_value_range\": [0, 255],",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 86,
          "text": "        \"labels\": list(LABELS),",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 87,
          "text": "        \"train_fraction\": TRAIN_FRACTION,",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 88,
          "text": "        \"counts\": {name: len(records) for name, records in datasets.items()},",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 89,
          "text": "        \"source\": \"Synthetic grayscale patterns and original toy text\",",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 90,
          "text": "    }",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 91,
          "text": "    (output / \"manifest.json\").write_text(json.dumps(manifest, indent=2) + \"\\n\", encoding=\"utf-8\")",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/datasets.py",
          "at": 92,
          "text": "    return manifest",
          "label": "Implement deterministic generation, stratified split and JSONL output"
        },
        {
          "kind": "terminal",
          "command": "python -c \"from generative_ai_studio.datasets import build_images; print([len(x) for x in build_images()])\"",
          "label": "Inspect the first train/validation counts",
          "output": "[32, 32]"
        },
        {
          "kind": "create",
          "file": "tests/test_datasets.py",
          "language": "python",
          "command": "Editor: New File → tests/test_datasets.py",
          "label": "Add tests for dataset shape, split and reproducibility"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 0,
          "text": "import json",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 1,
          "text": "import tempfile",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 2,
          "text": "import unittest",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 3,
          "text": "from collections import Counter",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 4,
          "text": "from pathlib import Path",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 5,
          "text": "",
          "label": "Separate code blocks in tests/test_datasets.py"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 6,
          "text": "from generative_ai_studio.datasets import LABELS, build_images, prepare_datasets",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 7,
          "text": "",
          "label": "Separate code blocks in tests/test_datasets.py"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 8,
          "text": "",
          "label": "Separate code blocks in tests/test_datasets.py"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 9,
          "text": "class DatasetTests(unittest.TestCase):",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 10,
          "text": "    def test_image_split_and_shape(self):",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 11,
          "text": "        train, validation = build_images()",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 12,
          "text": "        self.assertEqual((len(train), len(validation)), (48, 16))",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 13,
          "text": "        self.assertEqual(Counter(row[\"label\"] for row in train), dict.fromkeys(LABELS, 12))",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 14,
          "text": "        self.assertEqual(Counter(row[\"label\"] for row in validation), dict.fromkeys(LABELS, 4))",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 15,
          "text": "        self.assertTrue({row[\"id\"] for row in train}.isdisjoint(row[\"id\"] for row in validation))",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 16,
          "text": "        for row in train + validation:",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 17,
          "text": "            self.assertEqual(len(row[\"pixels\"]), 64)",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 18,
          "text": "            self.assertTrue(all(0 <= value <= 255 for value in row[\"pixels\"]))",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 19,
          "text": "",
          "label": "Separate code blocks in tests/test_datasets.py"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 20,
          "text": "    def test_reproducibility(self):",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 21,
          "text": "        self.assertEqual(build_images(42), build_images(42))",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 22,
          "text": "        self.assertNotEqual(build_images(42), build_images(43))",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 23,
          "text": "",
          "label": "Separate code blocks in tests/test_datasets.py"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 24,
          "text": "    def test_manifest_and_generated_files(self):",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 25,
          "text": "        with tempfile.TemporaryDirectory() as directory:",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 26,
          "text": "            output = Path(directory)",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 27,
          "text": "            manifest = prepare_datasets(output)",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 28,
          "text": "            self.assertEqual(manifest[\"counts\"], {",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 29,
          "text": "                \"images_train\": 48, \"images_validation\": 16,",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 30,
          "text": "                \"text_train\": 9, \"text_validation\": 3,",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 31,
          "text": "            })",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 32,
          "text": "            for name, count in manifest[\"counts\"].items():",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 33,
          "text": "                rows = [json.loads(line) for line in (output / f\"{name}.jsonl\").read_text().splitlines()]",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 34,
          "text": "                self.assertEqual(len(rows), count)",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "add",
          "file": "tests/test_datasets.py",
          "at": 35,
          "text": "            self.assertEqual(json.loads((output / \"manifest.json\").read_text()), manifest)",
          "label": "Assert balanced and disjoint splits, deterministic samples and manifest counts"
        },
        {
          "kind": "terminal",
          "command": "python -m unittest discover -s tests -v",
          "label": "Review failures: the planned 75/25 split does not match the initial 50/50 configuration",
          "output": "test_main_prints_startup_message ... ok\ntest_image_split_and_shape ... FAIL\ntest_manifest_and_generated_files ... FAIL\ntest_reproducibility ... ok\nAssertionError: Tuples differ: (32, 32) != (48, 16)\nRan 4 tests\nFAILED (failures=2)"
        },
        {
          "kind": "strike",
          "file": "generative_ai_studio/datasets.py",
          "at": 9,
          "label": "Review: Correct the training fraction to the planned 75/25 split"
        },
        {
          "kind": "remove",
          "file": "generative_ai_studio/datasets.py",
          "at": 9,
          "label": "Remove obsolete line"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/datasets.py",
          "at": 9,
          "text": "TRAIN_FRACTION = 0.75",
          "label": "Correct the training fraction to the planned 75/25 split"
        },
        {
          "kind": "terminal",
          "command": "python -m unittest discover -s tests -v",
          "label": "Re-run dataset and baseline tests after correcting split",
          "output": "test_main_prints_startup_message ... ok\ntest_image_split_and_shape ... ok\ntest_manifest_and_generated_files ... ok\ntest_reproducibility ... ok\nRan 4 tests\nOK"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 2,
          "text": "import argparse",
          "label": "Import command parsing and the dataset preparation service"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 3,
          "text": "from pathlib import Path",
          "label": "Import command parsing and the dataset preparation service"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 4,
          "text": "",
          "label": "Import command parsing and the dataset preparation service"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 5,
          "text": "from .datasets import DEFAULT_SEED, prepare_datasets",
          "label": "Import command parsing and the dataset preparation service"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 6,
          "text": "",
          "label": "Import command parsing and the dataset preparation service"
        },
        {
          "kind": "strike",
          "file": "generative_ai_studio/cli.py",
          "at": 8,
          "label": "Review: Allow reusable CLI invocations with explicit arguments"
        },
        {
          "kind": "remove",
          "file": "generative_ai_studio/cli.py",
          "at": 8,
          "label": "Remove obsolete line"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 8,
          "text": "def main(argv: list[str] | None = None) -> int:",
          "label": "Allow reusable CLI invocations with explicit arguments"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 9,
          "text": "    parser = argparse.ArgumentParser(prog=\"generative-ai-studio\")",
          "label": "Add a prepare-data command while preserving the Phase 1 startup contract"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 10,
          "text": "    commands = parser.add_subparsers(dest=\"command\")",
          "label": "Add a prepare-data command while preserving the Phase 1 startup contract"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 11,
          "text": "    prepare = commands.add_parser(\"prepare-data\", help=\"Create toy datasets\")",
          "label": "Add a prepare-data command while preserving the Phase 1 startup contract"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 12,
          "text": "    prepare.add_argument(\"--output\", type=Path, default=Path(\"artifacts/datasets\"))",
          "label": "Add a prepare-data command while preserving the Phase 1 startup contract"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 13,
          "text": "    prepare.add_argument(\"--seed\", type=int, default=DEFAULT_SEED)",
          "label": "Add a prepare-data command while preserving the Phase 1 startup contract"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 14,
          "text": "    args = parser.parse_args(argv if argv is not None else [])",
          "label": "Add a prepare-data command while preserving the Phase 1 startup contract"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 15,
          "text": "    if args.command == \"prepare-data\":",
          "label": "Add a prepare-data command while preserving the Phase 1 startup contract"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 16,
          "text": "        manifest = prepare_datasets(args.output, args.seed)",
          "label": "Add a prepare-data command while preserving the Phase 1 startup contract"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 17,
          "text": "        for name, count in manifest[\"counts\"].items():",
          "label": "Add a prepare-data command while preserving the Phase 1 startup contract"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 18,
          "text": "            print(f\"{name}: {count}\")",
          "label": "Add a prepare-data command while preserving the Phase 1 startup contract"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 19,
          "text": "        print(f\"Saved manifest to {args.output / 'manifest.json'}\")",
          "label": "Add a prepare-data command while preserving the Phase 1 startup contract"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 20,
          "text": "        return 0",
          "label": "Add a prepare-data command while preserving the Phase 1 startup contract"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/cli.py",
          "at": 21,
          "text": "",
          "label": "Add a prepare-data command while preserving the Phase 1 startup contract"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/__main__.py",
          "at": 2,
          "text": "import sys",
          "label": "Read command-line arguments from the module invocation"
        },
        {
          "kind": "insert",
          "file": "generative_ai_studio/__main__.py",
          "at": 3,
          "text": "",
          "label": "Read command-line arguments from the module invocation"
        },
        {
          "kind": "strike",
          "file": "generative_ai_studio/__main__.py",
          "at": 8,
          "label": "Review: Forward user arguments from python -m to the CLI function"
        },
        {
          "kind": "remove",
          "file": "generative_ai_studio/__main__.py",
          "at": 8,
          "label": "Remove obsolete line"
        },
        {
          "kind": "add",
          "file": "generative_ai_studio/__main__.py",
          "at": 8,
          "text": "    raise SystemExit(main(sys.argv[1:]))",
          "label": "Forward user arguments from python -m to the CLI function"
        },
        {
          "kind": "terminal",
          "command": "python -m generative_ai_studio prepare-data --help",
          "label": "Discover the new command's arguments",
          "output": "usage: generative-ai-studio prepare-data [-h] [--output OUTPUT] [--seed SEED]"
        },
        {
          "kind": "terminal",
          "command": "python -m generative_ai_studio prepare-data --seed 42",
          "label": "Generate the dataset files from scratch",
          "output": "images_train: 48\nimages_validation: 16\ntext_train: 9\ntext_validation: 3\nSaved manifest to artifacts/datasets/manifest.json"
        },
        {
          "kind": "terminal",
          "command": "Get-ChildItem artifacts/datasets",
          "label": "Inspect the generated files (PowerShell)",
          "output": "images_train.jsonl\nimages_validation.jsonl\nmanifest.json\ntext_train.jsonl\ntext_validation.jsonl"
        },
        {
          "kind": "terminal",
          "command": "Get-Content artifacts/datasets/manifest.json",
          "label": "Review provenance and split counts (PowerShell)",
          "output": "{\n  \"seed\": 42,\n  \"image_shape\": [\n    8,\n    8\n  ],\n  \"image_value_range\": [\n    0,\n    255\n  ],\n  \"labels\": [\n    \"horizontal\",\n    \"vertical\",\n    \"diagonal\",\n    \"box\"\n  ],\n  \"train_fraction\": 0.75,\n  \"counts\": {\n    \"images_train\": 48,\n    \"images_validation\": 16,\n    \"text_train\": 9,\n    \"text_validation\": 3\n  },\n  \"source\": \"Synthetic grayscale patterns and original toy text\"\n}"
        },
        {
          "kind": "terminal",
          "command": "git status --short",
          "label": "Confirm generated artifacts are ignored",
          "output": " M .gitignore\n M generative_ai_studio/__main__.py\n M generative_ai_studio/cli.py\n?? data/\n?? generative_ai_studio/datasets.py\n?? tests/test_datasets.py"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 20,
          "text": "",
          "label": "Separate code blocks in README.md"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 21,
          "text": "## Phase 2 — Dataset preparation",
          "label": "Document data generation, reproducibility, safety and limitations"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 22,
          "text": "",
          "label": "Separate code blocks in README.md"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 23,
          "text": "Run `python -m generative_ai_studio prepare-data --seed 42` from the project directory.",
          "label": "Document data generation, reproducibility, safety and limitations"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 24,
          "text": "The generated datasets are stored in `artifacts/datasets/` and excluded from Git.",
          "label": "Document data generation, reproducibility, safety and limitations"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 25,
          "text": "The image set contains 64 synthetic 8×8 grayscale patterns across four labels.",
          "label": "Document data generation, reproducibility, safety and limitations"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 26,
          "text": "The text set contains 12 original toy sentences, deduplicated before splitting.",
          "label": "Document data generation, reproducibility, safety and limitations"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 27,
          "text": "Both datasets use a deterministic 75/25 training/validation split; the image split is stratified.",
          "label": "Document data generation, reproducibility, safety and limitations"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 28,
          "text": "These datasets are for learning and smoke tests, not production-quality model training.",
          "label": "Document data generation, reproducibility, safety and limitations"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 29,
          "text": "No real personal information or external dataset is required.",
          "label": "Document data generation, reproducibility, safety and limitations"
        },
        {
          "kind": "add",
          "file": "README.md",
          "at": 30,
          "text": "The manifest records the seed, counts, image shape, value range, labels and provenance.",
          "label": "Document data generation, reproducibility, safety and limitations"
        },
        {
          "kind": "terminal",
          "command": "python -m unittest discover -s tests -v",
          "label": "Run final verification before the phase commit",
          "output": "test_main_prints_startup_message ... ok\ntest_image_split_and_shape ... ok\ntest_manifest_and_generated_files ... ok\ntest_reproducibility ... ok\nRan 4 tests\nOK"
        },
        {
          "kind": "terminal",
          "command": "git add .gitignore README.md data generative_ai_studio tests",
          "label": "Stage source code, original corpus, and tests"
        },
        {
          "kind": "terminal",
          "command": "git diff --cached --stat",
          "label": "Review staged dataset pipeline changes",
          "output": "7 files changed (generated datasets excluded)"
        },
        {
          "kind": "terminal",
          "command": "git commit -m \"Prepare reproducible image and text datasets\"",
          "label": "Commit the Phase 2 dataset foundation",
          "output": "[main <example-hash>] Prepare reproducible image and text datasets"
        },
        {
          "kind": "terminal",
          "command": "git status --short",
          "label": "Confirm the repository is clean",
          "output": ""
        }
      ]
    }
  ],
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
  ]
};
