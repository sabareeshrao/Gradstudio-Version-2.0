# Generative AI Studio — Chapter 1 project

**Book chapter:** Fundamentals of Generative AI  
**Status:** Phase 1 of 12 implemented. All later phases are planned, not simulated yet.

[Open the guided build](https://sabareeshrao.github.io/Gradstudio-Version-2.0/Projects/generative-ai-studio/)

## Phase 1 — Project initialization and environment setup

Follow all 100 development actions from D01 00:01 to D01 01:40. The replay demonstrates terminal and environment setup, Git initialization, package creation, metadata, a command-line entry point, a smoke test that detects a startup-message mismatch, explicit strike/remove/replacement edits, a passing test, and a final simulated Git commit.

The **terminal outputs and timestamps are illustrative**, not logs from your computer. Python package sources are in `project/`, separate from the workbench. Phase 1 only needs the Python standard library (Python 3.11+); run the application and test from that directory.

```sh
python -m generative_ai_studio
python -m unittest discover -s tests -v
```

## Planned phase order

1. Project initialization and environment setup — implemented
2. Dataset preparation — planned
3. Variational Autoencoder (VAE) — planned
4. Generative Adversarial Network (GAN) — planned
5. Autoregressive text generation — planned
6. Transformer architecture — planned
7. LLM integration — planned
8. LLM-powered AI agent — planned
9. Generative AI application interfaces — planned
10. Data quality, bias and privacy — planned
11. Computational performance, ethics and output evaluation — planned
12. Integrated dashboard and final testing — planned

## Replay foundation

This workbench uses the same reference HTML, CSS, replay engine, icons, timeline controls, inspector, and mobile file/stage navigation as [RAG from Scratch](../rag-from-scratch/). Future phases append new actions to `timeline.js` without rewriting earlier events. Keep the final source tree synchronized with the replay, and preserve the existing one-action-per-simulated-minute convention.
