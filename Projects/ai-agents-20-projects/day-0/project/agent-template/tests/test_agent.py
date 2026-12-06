import pytest
from pydantic import ValidationError

from my_agent.agent import run_agent
from my_agent.schemas import AgentRequest

def test_known_question(monkeypatch):
    monkeypatch.setenv("AGENT_MODE", "fixture")
    response = run_agent(AgentRequest(question=" What is uv? "))
    assert response.evidence_id == "fixture-uv"
    assert response.answer == "uv manages Python environments and dependencies."

def test_unknown_refuses(monkeypatch):
    monkeypatch.setenv("AGENT_MODE", "fixture")
    response = run_agent(AgentRequest(question="Unknown topic"))
    assert response.evidence_id is None
    assert "do not have fixture evidence" in response.answer

@pytest.mark.parametrize("question", ["", "   ", "x" * 501])
def test_invalid_request(question):
    with pytest.raises(ValidationError):
        AgentRequest(question=question)

def test_live_mode_is_not_implemented(monkeypatch):
    monkeypatch.setenv("AGENT_MODE", "live")
    with pytest.raises(ValidationError):
        run_agent(AgentRequest(question="What is uv?"))
