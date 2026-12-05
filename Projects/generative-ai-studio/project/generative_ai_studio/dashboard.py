"""Aggregate local experiment reports for the Studio dashboard."""

from .agent_tools import MODEL_INFO, ToolError, ToolRegistry
from .data_audit import audit_datasets
from .evaluation import evaluate_artifacts


def build_dashboard(tools: ToolRegistry) -> dict:
    """Read configured artifacts without contacting a provider."""
    audit = audit_datasets(tools.root / "datasets")
    evaluation = evaluate_artifacts(tools.root)
    available = sum(row["status"] == "evaluated" for row in evaluation["models"].values())
    models = {}
    for model, description in MODEL_INFO.items():
        metrics = None
        try:
            metrics = tools.execute("experiment_summary", {"model": model})
        except ToolError:
            pass
        models[model] = {
            "description": description,
            "experiment": metrics,
            **evaluation["models"][model],
        }
    return {
        "dataset_audit": audit,
        "models": models,
        "evaluated_models": available,
        "total_models": len(MODEL_INFO),
        "human_review_required": evaluation["human_review_required"],
        "limitations": [*audit["limitations"], evaluation["limitation"],
                        "Evaluation availability is not a production readiness score."],
    }
