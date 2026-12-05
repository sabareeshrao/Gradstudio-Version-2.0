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

## Phase 2 — Dataset preparation

Run `python -m generative_ai_studio prepare-data --seed 42` from the project directory.
The generated datasets are stored in `artifacts/datasets/` and excluded from Git.
The image set contains 64 synthetic 8×8 grayscale patterns across four labels.
The text set contains 12 original toy sentences, deduplicated before splitting.
Both datasets use a deterministic 75/25 training/validation split; the image split is stratified.
These datasets are for learning and smoke tests, not production-quality model training.
No real personal information or external dataset is required.
The manifest records the seed, counts, image shape, value range, labels and provenance.
