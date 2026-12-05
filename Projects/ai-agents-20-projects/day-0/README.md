# Day 0 — AI Engineering Setup

Part of [AI Agents · 20 Projects](../). One continuous workstation-setup replay, preceding twenty independent agent repositories.

**Status: Phases 1–4 replay complete (4/10); actions 1–247, D01 09:00–13:06.** Primary path is Windows PowerShell; macOS/Linux equivalents are included in the reusable checklist. All replay outputs and timestamps are illustrative, not evidence of software installed on a learner's machine.

## Phase plan

| ID | Phase | Status | Scope |
|---|---|---|---|
| D0-P01 | Workstation Inspection | Implemented | OS, shell, CPU/RAM/storage, virtualization, command inventory and private workspace |
| D0-P02 | Python & Dependency Management | Implemented | Python 3.12, uv, lockfiles and isolation |
| D0-P03 | Git & GitHub | Implemented | Git, staging, commits, branch, merge, local remote, fresh clone and optional GitHub authentication/publication |
| D0-P04 | Development Workspace | Implemented | VS Code, portable extension/test/debug configuration, notebook experiment and conditional kernel setup |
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

## Phase 4 chapters
- D0-P04-C1: Open the existing Git repository in VS Code — actions 158–163
- D0-P04-C2: Install and recommend the editor extensions — actions 164–177
- D0-P04-C3: Align the editor, terminal and test runner — actions 178–192
- D0-P04-C4: Configure a reproducible debugging session — actions 193–211
- D0-P04-C5: Prepare a Jupyter experiment and handle missing dependencies — actions 212–241
- D0-P04-C6: Review and commit the portable workspace — actions 242–247

## Deliverable and acceptance

The original learning requirement is workstation inspection; supplementary topics are shell resolution, hardware capacity, privacy and workspace boundaries. The practical output is [workstation-checklist.md](project/workstation-checklist.md). Phase 1 is inspection only. Phase 2 creates [a runnable Python readiness lab](project/python-readiness/) using uv. Its metadata, Python pin, generated lock, readiness checker and tests are tracked; the virtual environment and secrets stay local. Phase 3 adds stronger ignore rules and a [run guide](project/python-readiness/README.md). The local Git demonstration uses a disposable bare remote; GitHub authentication and publishing are optional learner actions, not performed during authoring. The replay records cumulative authored files rather than emulating branch checkout file removal. Phase 4 adds portable `.vscode/extensions.json`, `.vscode/settings.json`, `.vscode/launch.json` and an unexecuted [readiness notebook](project/python-readiness/readiness.ipynb). The optional IPyKernel dependency could not be resolved in the authoring environment; the original lock is deliberately retained. On a connected workstation, run `uv add --dev ipykernel`, review and commit both changed dependency files after tests, then select the project `.venv` in the notebook kernel picker and run all cells. VS Code UI interactions are illustrative. No cloud credentials or external services are configured.

The simulator uses the approved Generative AI Studio workbench and deterministic replay engine. 247 unique action IDs, 238 contextual mentor notes, 11836 narration words. The next phase must append actions from 248 (D01 13:07), not rewrite earlier history.

## Verification

Phase 2 verification on Linux: uv 0.13.9, CPython 3.12.16. Actual uv init, Python pin, uv add --dev pytest, uv lock --check and uv sync --locked succeeded. `uv run --locked python main.py` reported Python 3.12, isolation True and readiness True. `uv run --locked python -m pytest -q` collected and passed 4 cases (0 failed, 0 skipped). Windows WinGet installation and Windows-specific commands are illustrative, not executed here.

Phase 3 verification: Git 2.56.1; created the initial commit, documentation branch and merge commit (three total); pushed to a local bare remote, fetched and cloned it. The clone had seven committed files, no local override or virtual environment copied, and passed `uv sync --locked`, readiness execution and all four tests. GitHub-specific operations were not executed. No actual credentials were used. See [gh auth login](https://cli.github.com/manual/gh_auth_login) and [gh repo create](https://cli.github.com/manual/gh_repo_create) for learner-side instructions.

Phase 4 verification: IPyKernel was unavailable offline and the package registry request timed out. After the attempt completed, both original dependency files were unchanged, `uv lock --check` and `uv sync --locked --offline` succeeded, the readiness check passed, and pytest collected and passed all four cases. All three VS Code JSON files parsed; the notebook has one Markdown and two unexecuted code cells with unique IDs and empty outputs. Both code cells executed successfully in a shared namespace using the locked Python runtime (not a Jupyter kernel). Created a real local workspace commit. VS Code and Jupyter GUI execution were not available in authoring. See [Python environments](https://code.visualstudio.com/docs/python/environments), [debugging](https://code.visualstudio.com/docs/python/debugging), [testing](https://code.visualstudio.com/docs/python/testing), and [Jupyter notebooks](https://code.visualstudio.com/docs/datascience/jupyter-notebooks).

To reproduce locally, install uv from its [official installation guide](https://docs.astral.sh/uv/getting-started/installation/), run `uv python install 3.12`, then in `project/python-readiness` run `uv sync --locked`, `uv run --locked python main.py` and `uv run --locked python -m pytest -q`. The lab is a disposable readiness exercise, not Day 1's agent.

Run `node verify.mjs` from this directory to check timeline continuity, full narration, chapter boundaries, reverse seeking and final checklist reconstruction. The learner's Windows environment and installations are not executed by this browser simulator.

[Open overview](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/) · [Open Phase 1](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=1)

[Open Phase 2](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=2)

[Open Phase 3](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=3)

[Open Phase 4](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=4)
