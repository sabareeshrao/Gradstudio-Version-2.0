"""Read-only quality and representation audit for the prepared fixtures."""

import hashlib
import json
import unicodedata
from collections import Counter
from pathlib import Path

from .datasets import LABELS, SIZE
from .privacy import sensitive_categories


MAX_FILE_BYTES = 2_000_000
PARTITIONS = ("images_train", "images_validation", "text_train", "text_validation")


def unique_object(pairs: list[tuple[str, object]]) -> dict:
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("Duplicate JSON field.")
        result[key] = value
    return result



def read_bounded(path: Path) -> bytes:
    with path.open("rb") as stream:
        data = stream.read(MAX_FILE_BYTES + 1)
    if len(data) > MAX_FILE_BYTES:
        raise ValueError("Audit input exceeds the fixture size limit.")
    return data


def canonical_text(value: str) -> str:
    return " ".join(unicodedata.normalize("NFKC", value).casefold().split())


def record_key(record: dict, image: bool) -> str:
    if image:
        payload = json.dumps(record["pixels"], separators=(",", ":"))
    else:
        payload = canonical_text(record["text"])
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()


def utf8_text(value: str) -> bool:
    try:
        value.encode("utf-8")
    except UnicodeEncodeError:
        return False
    return True



def valid_record(record: object, image: bool) -> bool:
    if not isinstance(record, dict):
        return False
    identifier = record.get("id")
    if not isinstance(identifier, str) or not identifier.strip() or len(identifier) > 128 or not utf8_text(identifier):
        return False
    if image:
        if set(record) != {"id", "label", "pixels"}:
            return False
        pixels = record["pixels"]
        return (
            record["label"] in LABELS
            and isinstance(pixels, list) and len(pixels) == SIZE * SIZE
            and all(type(pixel) is int and 0 <= pixel <= 255 for pixel in pixels)
        )
    return (
        set(record) == {"id", "text"} and isinstance(record["text"], str)
        and utf8_text(record["text"])
        and bool(record["text"].strip()) and len(record["text"]) <= 12000
    )


def record_categories(value: object) -> set[str]:
    pending = [value]
    categories: set[str] = set()
    while pending:
        item = pending.pop()
        if isinstance(item, str):
            categories.update(sensitive_categories(item))
        elif isinstance(item, dict):
            pending.extend(item.values())
            pending.extend(item.keys())
        elif isinstance(item, list):
            pending.extend(item)
    return categories


def inspect_partition(path: Path, image: bool) -> tuple[dict, set[str], set[str]]:
    ids: set[str] = set()
    content: set[str] = set()
    labels = Counter()
    sensitive = Counter()
    report = {
        "rows": 0, "valid": 0, "invalid": 0, "duplicate_ids": 0,
        "duplicate_content": 0, "sensitive_rows": 0, "available": True,
    }
    try:
        lines = read_bounded(path).decode("utf-8").splitlines()
    except (OSError, UnicodeError, ValueError):
        report["available"] = False
        lines = []
    for line in lines:
        report["rows"] += 1
        try:
            record = json.loads(line, object_pairs_hook=unique_object)
        except (ValueError, RecursionError):
            categories = sensitive_categories(line)
            if categories:
                report["sensitive_rows"] += 1
                sensitive.update(categories)
            report["invalid"] += 1
            continue
        categories = record_categories(record)
        if categories:
            report["sensitive_rows"] += 1
            sensitive.update(categories)
        if not valid_record(record, image):
            report["invalid"] += 1
            continue
        report["valid"] += 1
        identifier = record["id"]
        key = record_key(record, image)
        if identifier in ids:
            report["duplicate_ids"] += 1
        if key in content:
            report["duplicate_content"] += 1
        ids.add(identifier)
        content.add(key)
        if image:
            labels[record["label"]] += 1
    report["sensitive_categories"] = dict(sorted(sensitive.items()))
    if image:
        counts = {label: labels[label] for label in LABELS}
        report["label_counts"] = counts
        report["missing_labels"] = [label for label, count in counts.items() if count == 0]
        report["minority_majority_ratio"] = min(counts.values()) / max(counts.values()) if max(counts.values()) else None
    return report, ids, content


def audit_datasets(root: Path) -> dict:
    summaries = {}
    fingerprints = {}
    issues = []
    for name in PARTITIONS:
        summary, ids, content = inspect_partition(root / f"{name}.jsonl", name.startswith("images"))
        summaries[name] = summary
        fingerprints[name] = (ids, content)
        if not summary["available"]:
            issues.append(f"{name}:unavailable")
        if not summary["valid"]:
            issues.append(f"{name}:empty")
        for field in ("invalid", "duplicate_ids", "duplicate_content", "sensitive_rows", "missing_labels"):
            if summary.get(field):
                issues.append(f"{name}:{field}")
    overlap = {}
    for family in ("images", "text"):
        train_ids, train_content = fingerprints[f"{family}_train"]
        val_ids, val_content = fingerprints[f"{family}_validation"]
        overlap[family] = {
            "ids": len(train_ids & val_ids),
            "content": len(train_content & val_content),
        }
        if any(overlap[family].values()):
            issues.append(f"{family}:train_validation_overlap")
    try:
        manifest = json.loads(read_bounded(root / "manifest.json"), object_pairs_hook=unique_object)
        counts = manifest.get("counts") if isinstance(manifest, dict) else None
        if not isinstance(counts, dict) or any(
            type(counts.get(name)) is not int or counts[name] != summaries[name]["rows"]
            for name in PARTITIONS
        ):
            issues.append("manifest:count_mismatch")
    except (OSError, UnicodeError, ValueError, RecursionError):
        issues.append("manifest:unavailable")
    return {
        "passed": not issues,
        "partitions": summaries, "overlap": overlap, "issues": issues,
        "limitations": [
            "Label balance measures synthetic class representation, not demographic fairness.",
            "Fingerprints detect exact or normalized duplicates, not semantic similarity.",
            "Pattern screening is incomplete and does not establish anonymization.",
        ],
    }
