from my_agent.config import load_settings
from my_agent.prompts import NO_EVIDENCE
from my_agent.schemas import AgentRequest, AgentResponse
from my_agent.tools import lookup

def run_agent(request: AgentRequest) -> AgentResponse:
    settings = load_settings()
    result = lookup(request.question)
    if result is None:
        return AgentResponse(answer=NO_EVIDENCE, evidence_id=None, mode=settings.mode)
    answer, evidence_id = result
    return AgentResponse(answer=answer, evidence_id=evidence_id, mode=settings.mode)
