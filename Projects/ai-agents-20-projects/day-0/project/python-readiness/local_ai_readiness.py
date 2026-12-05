import argparse
import json
import math
import os
from time import perf_counter
from urllib.error import URLError
from urllib.request import ProxyHandler, Request, build_opener
from uuid import uuid4
from cloud_readiness import NoRedirect

def local_request(endpoint, payload):
    if endpoint not in ("/api/generate", "/api/embed"):
        raise ValueError("unsupported local endpoint")
    request = Request("http://127.0.0.1:11434" + endpoint,
                      data=json.dumps(payload).encode("utf-8"),
                      headers={"Content-Type": "application/json"})
    with build_opener(ProxyHandler({}), NoRedirect()).open(request, timeout=60) as response:
        raw = response.read(1_048_577)
        if len(raw) > 1_048_576:
            raise ValueError("local response too large")
        return json.loads(raw)

def fixture_request(endpoint, payload):
    if endpoint == "/api/generate":
        return {"done": True, "response": "fixture answer"}
    if endpoint == "/api/embed":
        return {"embeddings": [[0.1, 0.2, 0.3], [0.2, 0.1, 0.4]]}
    raise ValueError("unsupported fixture endpoint")

def traced_step(run_id, mode, stage, action, emit):
    started = perf_counter()
    status = "error"
    try:
        result = action()
        status = "ok"
        return result
    finally:
        emit(json.dumps({"trace_id": run_id, "mode": mode, "stage": stage,
                         "status": status, "duration_ms": round((perf_counter() - started) * 1000, 3)}))

def validate_generation(data):
    if not isinstance(data, dict) or data.get("done") is not True:
        raise ValueError("incomplete generation")
    text = data.get("response")
    if not isinstance(text, str) or not text.strip():
        raise ValueError("empty generation")

def embedding_dimensions(data):
    vectors = data.get("embeddings") if isinstance(data, dict) else None
    if not isinstance(vectors, list) or len(vectors) != 2:
        raise ValueError("unexpected embedding count")
    if not all(isinstance(v, list) and v for v in vectors):
        raise ValueError("empty embedding")
    if len(vectors[0]) != len(vectors[1]):
        raise ValueError("inconsistent embedding dimensions")
    if not all(type(x) in (int, float) and math.isfinite(x) for v in vectors for x in v):
        raise ValueError("nonfinite or invalid embedding")
    return len(vectors[0])

def main(argv=None, send=None, emit=print, env=None):
    parser = argparse.ArgumentParser(description="Trace a fixture or an explicitly requested local Ollama smoke check.")
    parser.add_argument("--live", action="store_true")
    args = parser.parse_args(argv)
    env = os.environ if env is None else env
    mode = "local" if args.live else "fixture"
    send = send if send is not None else (local_request if args.live else fixture_request)
    run_id = str(uuid4())
    generator = env.get("OLLAMA_MODEL") or "llama3.1:8b"
    embedder = env.get("OLLAMA_EMBED_MODEL") or "nomic-embed-text"
    try:
        traced_step(run_id, mode, "generate", lambda: validate_generation(send("/api/generate",
            {"model": generator, "prompt": "Reply with a short greeting.", "stream": False,
             "options": {"num_predict": 32}})), emit)
        dimensions = traced_step(run_id, mode, "embed", lambda: embedding_dimensions(send("/api/embed",
            {"model": embedder, "input": ["Python functions", "Python modules"]})), emit)
        emit(json.dumps({"trace_id": run_id, "mode": mode, "embedding_dimensions": dimensions}))
        return 0
    except (URLError, TimeoutError, OSError, ValueError, TypeError, OverflowError):
        emit(json.dumps({"trace_id": run_id, "mode": mode, "status": "failed"}))
        return 1

if __name__ == "__main__":
    raise SystemExit(main())
