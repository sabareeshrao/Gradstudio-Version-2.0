# Generative AI Studio

Independent chapter project: Fundamentals of Generative AI.

## Phase 1 — Initialization and environment setup

Python 3.11 or later. Phase 1 uses only the standard library.

### Run locally

```sh
python -m venv .venv
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
python -m generative_ai_studio
python -m unittest discover -s tests -v
```

Phase 1 establishes the project structure, entry point, and smoke test.
Model implementations and third-party dependencies begin in later phases.
