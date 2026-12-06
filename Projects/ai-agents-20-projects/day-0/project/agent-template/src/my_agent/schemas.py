from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

class AgentRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")
    question: str = Field(min_length=1, max_length=500)

class AgentResponse(BaseModel):
    answer: str
    evidence_id: str | None
    mode: Literal["fixture"] = "fixture"
