"""Local screening for recognizable sensitive input."""

import re

from .llm import LLMError


class PrivacyError(LLMError):
    """A hosted request was rejected before contacting the model."""


PATTERNS = {
    "email": re.compile(r"(?i)\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b"),
    "api_key": re.compile(r"(?i)\b(?:sk-|ghp_|github_pat_)[A-Z0-9_-]{12,}\b"),
    "private_key": re.compile(r"-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----"),
    "credential": re.compile(r"""(?i)\b(?:password|api[_ -]?key|access[_ -]?token)\s*[:=]\s*["']?[^\s"',;}{]{8,}"""),
    "phone": re.compile(r"(?<!\w)(?:\+\d{1,3}[ -])?(?:\(\d{3}\)|\d{3})[ .-]\d{3}[ .-]\d{4}(?!\w)"),
}


def sensitive_categories(text: str) -> tuple[str, ...]:
    """Return category names only, never matching substrings."""
    return tuple(name for name, pattern in PATTERNS.items() if pattern.search(text))


def require_safe_hosted_input(prompt: str, instructions: str | None = None) -> None:
    categories = set(sensitive_categories(prompt))
    if instructions is not None:
        categories.update(sensitive_categories(instructions))
    if categories:
        names = ", ".join(sorted(categories))
        raise PrivacyError(f"Hosted input blocked: possible {names}. Remove sensitive data and retry.")
