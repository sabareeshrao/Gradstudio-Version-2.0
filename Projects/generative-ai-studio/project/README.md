# Generative AI Studio

Independent chapter project: Fundamentals of Generative AI.

## Phase 1 — Initialization and environment setup

Python 3.11 or later; no third-party runtime dependencies.

Create and activate a virtual environment, then install the package:

```sh
python -m venv .venv
# PowerShell: .\.venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
python -m pip install -e .
```

Run the app and its tests:

```sh
python -m generative_ai_studio
python -m generative_ai_studio --version
python -m unittest discover -s tests -v
```

Model and dataset implementation will follow in later phases.

## Phase 2 — Dataset preparation

Continue in the same checkout and activated environment. Generate the learning dataset:

```sh
python -m generative_ai_studio prepare-data --seed 42
python -m unittest discover -s tests -v
```

Output: `artifacts/datasets/` (excluded from Git).
- Images: 64 synthetic 8×8 grayscale patterns, four balanced labels; 48 training, 16 validation.
- Text: 12 original toy sentences, deduplicated; 9 training, 3 validation.
- A manifest records the seed, counts, labels, shape, pixel range, split fraction and provenance.

These tiny fixtures are for learning and smoke tests, not production training.
The original corpus is versioned under `data/`. Use the source checkout for the dataset command.
No real personal information or external datasets are required.
