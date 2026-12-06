FACTS = {
    "what is uv": ("uv manages Python environments and dependencies.", "fixture-uv"),
    "what is a lockfile": ("A lockfile records a resolved dependency set.", "fixture-lock"),
}

def lookup(question: str) -> tuple[str, str] | None:
    normalized = question.strip().lower().rstrip("?").strip()
    return FACTS.get(normalized)
