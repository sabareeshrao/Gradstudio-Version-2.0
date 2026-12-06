# Agent Template — Day 0
A reusable, deterministic agent foundation with one typed core, a FastAPI API, a Streamlit demo and reproducible evaluations.
## Results
| Metric | Fixture result | Original agent baseline |
|---|---:|---|
| Exact answer + evidence contract | 4 / 4 (100%) | Not run |
| Scope | Four synthetic fixture cases | Not selected |
See [the measured fixture report](evals/results/fixture.json).
## Run locally
Install uv, then run `uv python install 3.12` and `uv sync --locked`.
- API: `uv run --locked uvicorn api.main:app --host 127.0.0.1 --port 8000` (open `/docs`).
- UI: `uv run --locked streamlit run ui/app.py --server.address 127.0.0.1`
- Tests: `uv run --locked python -m pytest -q`
- Evals: `uv run --locked python evals/run_evals.py`
- Container (conditional): `docker compose build` then `docker compose up api`.
Ask `What is uv?` or `What is a lockfile?`; unknown questions should return no fixture evidence.
## Architecture and design decisions
See [architecture](docs/architecture.md). The core is packaged under `src/my_agent`; API, UI and evals share it. A fixture is used instead of live inference so initial verification is deterministic and credential-free.
## Limitations and next steps
This is not a production or model-quality benchmark. The fixture has only two curated facts; Docker execution was not verified. Real agent baselines, traces, screenshots and resume metrics require later measured work.
## Credits
Reference collection: https://github.com/ashishpatel26/500-AI-Agents-Projects — see [baseline provenance](baseline/README.md).
