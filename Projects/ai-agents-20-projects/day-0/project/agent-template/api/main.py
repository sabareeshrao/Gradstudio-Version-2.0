from fastapi import FastAPI, HTTPException
from pydantic import ValidationError

from my_agent.agent import run_agent
from my_agent.schemas import AgentRequest, AgentResponse

app = FastAPI(title="Agent Template", version="0.1.0")

@app.get("/health")
def health():
    return {"status": "ok", "mode": "fixture"}

@app.post("/ask", response_model=AgentResponse)
def ask(request: AgentRequest):
    try:
        return run_agent(request)
    except ValidationError:
        raise HTTPException(status_code=503, detail="Fixture configuration unavailable") from None
