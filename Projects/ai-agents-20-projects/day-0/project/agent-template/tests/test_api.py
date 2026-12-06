from fastapi.testclient import TestClient

from api.main import app

client = TestClient(app)

def test_health():
    result = client.get("/health")
    assert result.status_code == 200
    assert result.json() == {"status": "ok", "mode": "fixture"}

def test_ask(monkeypatch):
    monkeypatch.setenv("AGENT_MODE", "fixture")
    result = client.post("/ask", json={"question": "What is a lockfile?"})
    assert result.status_code == 200
    assert result.json()["evidence_id"] == "fixture-lock"

def test_invalid_request():
    assert client.post("/ask", json={"question": " "}).status_code == 422

def test_bad_runtime_settings(monkeypatch):
    monkeypatch.setenv("AGENT_MODE", "live")
    result = client.post("/ask", json={"question": "What is uv?"})
    assert result.status_code == 503
    assert result.json() == {"detail": "Fixture configuration unavailable"}
