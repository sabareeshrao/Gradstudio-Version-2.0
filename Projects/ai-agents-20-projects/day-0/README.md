# Day 0 — AI Engineering Setup

Part of [AI Agents · 20 Projects](../). One continuous workstation-setup replay, preceding twenty independent agent repositories.

**Status: Phases 1–3 complete (3/10); actions 1–157, D01 09:00–11:36.** Primary path is Windows PowerShell; macOS/Linux equivalents are included in the reusable checklist. All replay outputs and timestamps are illustrative, not evidence of software installed on a learner's machine.

## Phase plan

| ID | Phase | Status | Scope |
|---|---|---|---|
| D0-P01 | Workstation Inspection | Implemented | OS, shell, CPU/RAM/storage, virtualization, command inventory and private workspace |
| D0-P02 | Python & Dependency Management | Implemented | Python 3.12, uv, lockfiles and isolation |
| D0-P03 | Git & GitHub | Implemented | Git, staging, commits, branch, merge, local remote, fresh clone and optional GitHub authentication/publication |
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

## Phase 3 chapters
- D0-P03-C1: Install and verify source-control tools — actions 96–100
- D0-P03-C2: Initialize the existing readiness lab and protect local files — actions 101–112
- D0-P03-C3: Stage and commit the tested foundation — actions 113–118
- D0-P03-C4: Write a run guide on a feature branch — actions 119–138
- D0-P03-C5: Practice a remote and rebuild a clean clone — actions 139–149
- D0-P03-C6: Prepare GitHub authentication and publication — actions 150–157

## Deliverable and acceptance

The original learning requirement is workstation inspection; supplementary topics are shell resolution, hardware capacity, privacy and workspace boundaries. The practical output is [workstation-checklist.md](project/workstation-checklist.md). Phase 1 is inspection only. Phase 2 creates [a runnable Python readiness lab](project/python-readiness/) using uv. Its metadata, Python pin, generated lock, readiness checker and tests are tracked; the virtual environment and secrets stay local. Phase 3 adds stronger ignore rules and a [run guide](project/python-readiness/README.md). The local Git demonstration uses a disposable bare remote; GitHub authentication and publishing are optional learner actions, not performed during authoring. The replay records cumulative authored files rather than emulating branch checkout file removal. No cloud credentials or external services are configured.

The simulator uses the approved Generative AI Studio workbench and deterministic replay engine. 157 unique action IDs, 148 contextual mentor notes, 8366 narration words. The next phase must append actions from 158 (D01 11:37), not rewrite earlier history.

## Verification

Phase 2 verification on Linux: uv 0.13.9, CPython 3.12.16. Actual uv init, Python pin, uv add --dev pytest, uv lock --check and uv sync --locked succeeded. `uv run --locked python main.py` reported Python 3.12, isolation True and readiness True. `uv run --locked python -m pytest -q` collected and passed 4 cases (0 failed, 0 skipped). Windows WinGet installation and Windows-specific commands are illustrative, not executed here.

Phase 3 verification: Git 2.56.1; created the initial commit, documentation branch and merge commit (three total); pushed to a local bare remote, fetched and cloned it. The clone had seven committed files, no local override or virtual environment copied, and passed `uv sync --locked`, readiness execution and all four tests. GitHub-specific operations were not executed. No actual credentials were used. See [gh auth login](https://cli.github.com/manual/gh_auth_login) and [gh repo create](https://cli.github.com/manual/gh_repo_create) for learner-side instructions.

To reproduce locally, install uv from its [official installation guide](https://docs.astral.sh/uv/getting-started/installation/), run `uv python install 3.12`, then in `project/python-readiness` run `uv sync --locked`, `uv run --locked python main.py` and `uv run --locked python -m pytest -q`. The lab is a disposable readiness exercise, not Day 1's agent.

Run `node verify.mjs` from this directory to check timeline continuity, full narration, chapter boundaries, reverse seeking and final checklist reconstruction. The learner's Windows environment and installations are not executed by this browser simulator.

[Open overview](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/) · [Open Phase 1](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=1)

[Open Phase 2](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=2)

[Open Phase 3](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=3)
