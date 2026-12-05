import json
from local_ai_readiness import main

def test_fixture_trace_is_correlated_and_redacted():
    lines = []
    assert main([], emit=lines.append, env={}) == 0
    records = [json.loads(line) for line in lines]
    assert [r["stage"] for r in records[:2]] == ["generate", "embed"]
    assert all(r["mode"] == "fixture" for r in records)
    assert len({r["trace_id"] for r in records}) == 1
    assert all(r["status"] == "ok" and r["duration_ms"] >= 0 for r in records[:2])
    assert records[2]["embedding_dimensions"] == 3
    assert set(records[0]) == {"trace_id", "mode", "stage", "status", "duration_ms"}
    assert "fixture answer" not in "\n".join(lines)

def test_live_mode_sends_bounded_requests_to_injected_transport():
    calls, lines = [], []
    def fake(endpoint, payload):
        calls.append((endpoint, payload))
        return {"done": True, "response": "inert"} if endpoint == "/api/generate" else {"embeddings": [[1.0], [2.0]]}
    assert main(["--live"], fake, lines.append, {"OLLAMA_MODEL": "test-gen", "OLLAMA_EMBED_MODEL": "test-embed"}) == 0
    assert [path for path, _ in calls] == ["/api/generate", "/api/embed"]
    assert calls[0][1]["model"] == "test-gen" and calls[0][1]["options"]["num_predict"] == 32
    assert calls[1][1]["model"] == "test-embed" and len(calls[1][1]["input"]) == 2
    assert all(json.loads(line)["mode"] == "local" for line in lines)

def test_invalid_embedding_records_failure_without_payload():
    lines = []
    def bad_embed(endpoint, payload):
        return {"done": True, "response": "private-fixture"} if endpoint == "/api/generate" else {"embeddings": [[1.0], [2.0, 3.0]]}
    assert main(["--live"], bad_embed, lines.append, {}) == 1
    assert json.loads(lines[1])["status"] == "error"
    assert json.loads(lines[-1])["status"] == "failed"
    assert "private-fixture" not in "\n".join(lines)

def test_generation_failure_stops_before_embedding():
    calls, lines = [], []
    def broken(endpoint, payload):
        calls.append(endpoint)
        raise OSError("inert-private-error")
    assert main(["--live"], broken, lines.append, {}) == 1
    assert calls == ["/api/generate"]
    assert json.loads(lines[0])["status"] == "error"
    assert "inert-private-error" not in "\n".join(lines)
