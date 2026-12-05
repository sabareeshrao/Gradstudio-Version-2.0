# Day 0 — AI Engineering Setup

Part of [AI Agents · 20 Projects](../). One continuous workstation-setup replay, preceding twenty independent agent repositories.

**Status: Phases 1–2 complete (2/10); actions 1–95, D01 09:00–10:34.** Primary path is Windows PowerShell; macOS/Linux equivalents are included in the reusable checklist. All replay outputs and timestamps are illustrative, not evidence of software installed on a learner's machine.

## Phase plan

| ID | Phase | Status | Scope |
|---|---|---|---|
| D0-P01 | Workstation Inspection | Implemented | OS, shell, CPU/RAM/storage, virtualization, command inventory and private workspace |
| D0-P02 | Python & Dependency Management | Implemented | Python 3.12, uv, lockfiles and isolation |
| D0-P03 | Git & GitHub | Planned | Git, gh, authentication and repository conventions |
| D0-P04 | Development Workspace | Planned | VS Code/Cursor, Python and Jupyter |
| D0-P05 | Container Infrastructure | Planned | Docker, WSL and smoke container |
| D0-P06 | Cloud AI Services | Planned | Provider keys, model names, Tavily, secret handling and spending controls |
| D0-P07 | Observability & Local AI | Planned | LangSmith/Langfuse tracing, Ollama and embeddings |
| D0-P08 | Supporting Toolchain | Planned | Node.js, FFmpeg and original 500-agents repository |
| D0-P09 | Reusable Project Foundation | Planned | src, API/UI, evals, tests, baseline, docs, environment and packaging |
| D0-P10 | Engineering & Portfolio Standards | Planned | Smoke checks, README, measured metrics, resume and interview practice |

## Phase 1 chapters
- D0-P01-C1: Establish the workstation baseline — actions 1–8
- D0-P01-C2: Discover existing tools without installing anything — actions 9–13
- D0-P01-C3: Create a private workspace and record the checks — actions 14–31
- D0-P01-C4: Readiness review and phase handoff — actions 32–33

## Phase 2 chapters
- D0-P02-C1: Install and verify the Python toolchain — actions 34–40
- D0-P02-C2: Create the isolated practice project — actions 41–47
- D0-P02-C3: Manage and lock development dependencies — actions 48–57
- D0-P02-C4: Build a minimal runtime readiness check — actions 58–77
- D0-P02-C5: Test positive and negative cases — actions 78–91
- D0-P02-C6: Verify reproducibility and hand off to Git — actions 92–95

## Deliverable and acceptance

The original learning requirement is workstation inspection; supplementary topics are shell resolution, hardware capacity, privacy and workspace boundaries. The practical output is [workstation-checklist.md](project/workstation-checklist.md). Phase 1 is inspection only. Phase 2 creates [a runnable Python readiness lab](project/python-readiness/) using uv. Its metadata, Python pin, generated lock, readiness checker and tests are tracked; the virtual environment and secrets stay local. No cloud credentials or external services are configured.

The simulator uses the approved Generative AI Studio workbench and deterministic replay engine. 95 unique action IDs, 86 contextual mentor notes, 5121 narration words. The next phase must append actions from 96 (D01 10:35), not rewrite earlier history.

## Verification

Phase 2 verification on Linux: uv 0.13.9, CPython 3.12.16. Actual uv init, Python pin, uv add --dev pytest, uv lock --check and uv sync --locked succeeded. `uv run --locked python main.py` reported Python 3.12, isolation True and readiness True. `uv run --locked python -m pytest -q` collected and passed 4 cases (0 failed, 0 skipped). Windows WinGet installation and Windows-specific commands are illustrative, not executed here.

To reproduce locally, install uv from its [official installation guide](https://docs.astral.sh/uv/getting-started/installation/), run `uv python install 3.12`, then in `project/python-readiness` run `uv sync --locked`, `uv run --locked python main.py` and `uv run --locked python -m pytest -q`. The lab is a disposable readiness exercise, not Day 1's agent.

Run `node verify.mjs` from this directory to check timeline continuity, full narration, chapter boundaries, reverse seeking and final checklist reconstruction. The learner's Windows environment and installations are not executed by this browser simulator.

[Open overview](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/) · [Open Phase 1](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=1)

[Open Phase 2](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=2)
