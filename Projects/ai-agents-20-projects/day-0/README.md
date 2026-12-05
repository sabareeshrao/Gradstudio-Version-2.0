# Day 0 — AI Engineering Setup

Part of [AI Agents · 20 Projects](../). One continuous workstation-setup replay, preceding twenty independent agent repositories.

**Status: Phases 1–7 replay complete (7/10); actions 1–632, D01 09:00–19:31.** Primary path is Windows PowerShell; macOS/Linux equivalents are included in the reusable checklist. All replay outputs and timestamps are illustrative, not evidence of software installed on a learner's machine.

## Phase plan

| ID | Phase | Status | Scope |
|---|---|---|---|
| D0-P01 | Workstation Inspection | Implemented | OS, shell, CPU/RAM/storage, virtualization, command inventory and private workspace |
| D0-P02 | Python & Dependency Management | Implemented | Python 3.12, uv, lockfiles and isolation |
| D0-P03 | Git & GitHub | Implemented | Git, staging, commits, branch, merge, local remote, fresh clone and optional GitHub authentication/publication |
| D0-P04 | Development Workspace | Implemented | VS Code, portable extension/test/debug configuration, notebook experiment and conditional kernel setup |
| D0-P05 | Container Infrastructure | Implemented | Docker/WSL setup, smoke checks, Dockerfile, context allowlist, Compose and runtime-only fallback |
| D0-P06 | Cloud AI Services | Implemented | OpenAI/Tavily configuration, spend boundaries, blank environment template, opt-in bounded probe, offline tests |
| D0-P07 | Observability & Local AI | Implemented | Hosted trace configuration, Langfuse alternative, Ollama model setup, local trace fixture, embedding checks |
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

## Phase 5 chapters
- D0-P05-C1: Check virtualization and Docker prerequisites — actions 248–254
- D0-P05-C2: Install Docker Desktop and validate the engine — actions 255–263
- D0-P05-C3: Define precisely what may enter the image — actions 264–272
- D0-P05-C4: Build a reusable, non-root Python runtime image — actions 273–289
- D0-P05-C5: Describe repeatable container runs with Compose — actions 290–304
- D0-P05-C6: Verify source and production dependencies without fabricating Docker results — actions 305–313
- D0-P05-C7: Commit the container foundation and hand off to cloud services — actions 314–318

## Phase 6 chapters
- D0-P06-C1: Choose providers and configure spending boundaries — actions 319–325
- D0-P06-C2: Create the public configuration contract and protect real secrets — actions 326–336
- D0-P06-C3: Build a validation-first cloud readiness command — actions 337–408
- D0-P06-C4: Prove the request policy with offline tests — actions 409–455
- D0-P06-C5: Run offline validation and document optional live checks — actions 456–460
- D0-P06-C6: Commit the public contract and preserve the local security boundary — actions 461–465

## Phase 7 chapters
- D0-P07-C1: Choose an observability boundary and prepare tracing configuration — actions 466–485
- D0-P07-C2: Prepare Ollama and the two distinct local model roles — actions 486–493
- D0-P07-C3: Build a traced local AI readiness command — actions 494–577
- D0-P07-C4: Test the local trace and embedding contracts — actions 578–622
- D0-P07-C5: Run the fixture and prepare the optional real local smoke check — actions 623–627
- D0-P07-C6: Commit the observability and local AI foundation — actions 628–632

## Deliverable and acceptance

The original learning requirement is workstation inspection; supplementary topics are shell resolution, hardware capacity, privacy and workspace boundaries. The practical output is [workstation-checklist.md](project/workstation-checklist.md). Phase 1 is inspection only. Phase 2 creates [a runnable Python readiness lab](project/python-readiness/) using uv. Its metadata, Python pin, generated lock, readiness checker and tests are tracked; the virtual environment and secrets stay local. Phase 3 adds stronger ignore rules and a [run guide](project/python-readiness/README.md). The local Git demonstration uses a disposable bare remote; GitHub authentication and publishing are optional learner actions, not performed during authoring. The replay records cumulative authored files rather than emulating branch checkout file removal. Phase 4 adds portable `.vscode/extensions.json`, `.vscode/settings.json`, `.vscode/launch.json` and an unexecuted [readiness notebook](project/python-readiness/readiness.ipynb). The optional IPyKernel dependency could not be resolved in the authoring environment; the original lock is deliberately retained. On a connected workstation, run `uv add --dev ipykernel`, review and commit both changed dependency files after tests, then select the project `.venv` in the notebook kernel picker and run all cells. VS Code UI interactions are illustrative. Phase 5 adds [Dockerfile](project/python-readiness/Dockerfile), `.dockerignore` and [compose.yaml](project/python-readiness/compose.yaml) for a non-root, read-only, network-free one-shot checker. Actual Docker build and execution require a working local Linux-container engine and registry access. The base image tag is not a digest and the pinned uv image tag still needs a successful pull. On a configured learner workstation, first run `docker run --rm hello-world`, then `docker compose -p day0-readiness config`, `docker compose -p day0-readiness build readiness`, and `docker compose -p day0-readiness run --rm --no-deps readiness`. Verify each exit status before continuing. Phase 6 adds a blank [environment example](project/python-readiness/.env.example), [cloud readiness command](project/python-readiness/cloud_readiness.py), and five offline [cloud tests](project/python-readiness/tests/test_cloud_readiness.py). The optional learner dashboard steps create or select a dedicated project, configure an appropriate enforced spend limit where supported, review usage/alerts, and choose current model IDs. Copy `.env.example` to an ignored `.env` only when absent; fill credentials locally and use `openai:<actual_model_id>` for both model roles. Run `uv run --locked --env-file .env python cloud_readiness.py` to validate local shapes with no network requests. Only after checking limits and deliberately allowing calls, append `--live` for up to two model metadata GETs and one basic Tavily search that may consume credits. No generation calls, automatic retries, redirects or secret output. A successful status is not proof of generation access or remaining budget. The existing Docker recipe remains scoped to the Python checker. No real cloud credentials or external service account changes were made during authoring. Phase 7 extends the environment template for optional LangSmith tracing and the local model tags. The current LangSmith agent/environment routing requires a compatible SDK; configure the actual agent ID, blank credential and privacy controls locally, then enable hosted tracing deliberately. Merge new fields into existing `.env` rather than overwriting it. Langfuse is an alternative; its self-hosted deployment is reserved for Day 18. [local_ai_readiness.py](project/python-readiness/local_ai_readiness.py) emits correlated redacted JSON stage events in fixture mode by default. With Ollama installed and the two local tags pulled, `uv run --locked --env-file .env python local_ai_readiness.py --live` contacts only the fixed loopback endpoint, requesting generation and batch embeddings. Use locally installed models, not cloud tags. The existing Docker recipe remains unchanged. No hosted trace, model download or real inference was performed during authoring.

The simulator uses the approved Generative AI Studio workbench and deterministic replay engine. 632 unique action IDs, 623 contextual mentor notes, 23320 narration words. The next phase must append actions from 633 (D01 19:32), not rewrite earlier history.

## Verification

Phase 2 verification on Linux: uv 0.13.9, CPython 3.12.16. Actual uv init, Python pin, uv add --dev pytest, uv lock --check and uv sync --locked succeeded. `uv run --locked python main.py` reported Python 3.12, isolation True and readiness True. `uv run --locked python -m pytest -q` collected and passed 4 cases (0 failed, 0 skipped). Windows WinGet installation and Windows-specific commands are illustrative, not executed here.

Phase 3 verification: Git 2.56.1; created the initial commit, documentation branch and merge commit (three total); pushed to a local bare remote, fetched and cloned it. The clone had seven committed files, no local override or virtual environment copied, and passed `uv sync --locked`, readiness execution and all four tests. GitHub-specific operations were not executed. No actual credentials were used. See [gh auth login](https://cli.github.com/manual/gh_auth_login) and [gh repo create](https://cli.github.com/manual/gh_repo_create) for learner-side instructions.

Phase 4 verification: IPyKernel was unavailable offline and the package registry request timed out. After the attempt completed, both original dependency files were unchanged, `uv lock --check` and `uv sync --locked --offline` succeeded, the readiness check passed, and pytest collected and passed all four cases. All three VS Code JSON files parsed; the notebook has one Markdown and two unexecuted code cells with unique IDs and empty outputs. Both code cells executed successfully in a shared namespace using the locked Python runtime (not a Jupyter kernel). Created a real local workspace commit. VS Code and Jupyter GUI execution were not available in authoring. See [Python environments](https://code.visualstudio.com/docs/python/environments), [debugging](https://code.visualstudio.com/docs/python/debugging), [testing](https://code.visualstudio.com/docs/python/testing), and [Jupyter notebooks](https://code.visualstudio.com/docs/datascience/jupyter-notebooks).

Phase 5 verification: Docker CLI, daemon socket and alternative container tools were unavailable in authoring. No container image was built, pulled, inspected or executed. The Compose YAML parsed and the specified build/runtime contract and explicit build-context allowlist passed source-level checks. In a fresh sibling directory containing only pyproject.toml, uv.lock, .python-version and main.py, `uv sync --locked --no-dev --offline --no-cache` succeeded, direct runtime execution reported Python 3.12, isolation True and readiness True, and pytest was absent. All four development tests also passed. This fallback is a dependency/runtime check, not container isolation. A local configuration commit was made. Consult [Docker Desktop Windows installation](https://docs.docker.com/desktop/setup/install/windows-install/), [uv in Docker](https://docs.astral.sh/uv/guides/integration/docker/) and [Docker build context](https://docs.docker.com/build/concepts/context/).

Phase 6 verification: with a sanitized environment, the blank template caused the expected exit 2 and reported only field names. Git ignore checks excluded `.env` and `.env.local`; the tracked example contains empty values. All nine tests passed (four earlier, five new); the new tests use an injected transport to verify no network by default, configuration failure, safe output, exact request destinations/methods and early stopping after failure. The original lock remains valid and no new dependencies were installed. A weak repeated stdout-capture assertion was crossed out and replaced in the replay; final source contains the corrected version. A local configuration commit was made. No live credential validation or external provider requests were performed. Consult [OpenAI project controls](https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform), [model metadata API](https://platform.openai.com/docs/api-reference/models/retrieve), [pricing](https://platform.openai.com/pricing/), [Tavily search API](https://docs.tavily.com/documentation/api-reference/endpoint/search) and [uv dotenv loading](https://docs.astral.sh/uv/concepts/configuration-files/).

Phase 7 verification: the optional LangSmith package could not be resolved offline, and the original lock remained valid. Ollama and Docker were absent from the authoring environment. The fixture command emitted two successful JSON span records with a shared trace ID and a three-dimensional synthetic embedding summary; this is not a real model embedding dimension or inference benchmark. All 13 tests passed (nine earlier, four new), including no-network fixture behavior, fake local request bounds, malformed vector rejection, safe error logging and first-failure stopping. A real local source commit was made. Hosted trace submission and actual Ollama model execution remain conditional learner checks. See [LangSmith quickstart](https://docs.langchain.com/langsmith/observability-quickstart), [trace routing](https://docs.langchain.com/langsmith/log-traces-to-agent), [privacy controls](https://docs.langchain.com/langsmith/mask-inputs-outputs), [Langfuse tracing](https://langfuse.com/docs/observability/get-started), [Ollama Windows](https://docs.ollama.com/windows), [generation](https://docs.ollama.com/api/generate) and [embeddings](https://docs.ollama.com/api/embed).

To reproduce locally, install uv from its [official installation guide](https://docs.astral.sh/uv/getting-started/installation/), run `uv python install 3.12`, then in `project/python-readiness` run `uv sync --locked`, `uv run --locked python main.py` and `uv run --locked python -m pytest -q`. The lab is a disposable readiness exercise, not Day 1's agent.

Run `node verify.mjs` from this directory to check timeline continuity, full narration, chapter boundaries, reverse seeking and final checklist reconstruction. The learner's Windows environment and installations are not executed by this browser simulator.

[Open overview](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/) · [Open Phase 1](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=1)

[Open Phase 2](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=2)

[Open Phase 3](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=3)

[Open Phase 4](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=4)

[Open Phase 5](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=5)

[Open Phase 6](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=6)

[Open Phase 7](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/ai-agents-20-projects/day-0/?phase=7)
