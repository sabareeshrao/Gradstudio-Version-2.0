import os

from typing import Literal
from pydantic import BaseModel

class Settings(BaseModel):
    mode: Literal["fixture"] = "fixture"

def load_settings() -> Settings:
    return Settings(mode=os.getenv("AGENT_MODE", "fixture"))
