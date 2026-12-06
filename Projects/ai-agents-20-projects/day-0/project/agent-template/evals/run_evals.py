import json
from pathlib import Path

from my_agent.agent import run_agent
from my_agent.schemas import AgentRequest

ROOT = Path(__file__).resolve().parent

def main() -> int:
    dataset = ROOT / "dataset.jsonl"
    cases = [json.loads(line) for line in dataset.read_text(encoding="utf-8").splitlines() if line.strip()]
    if not cases:
        raise ValueError("Evaluation dataset is empty")
    results = []
    for case in cases:
        result = run_agent(AgentRequest(question=case["question"]))
        answer_ok = result.answer == case["expected_answer"]
        evidence_ok = result.evidence_id == case["expected_evidence"]
        results.append({"id": case["id"], "answer_ok": answer_ok, "evidence_ok": evidence_ok})
    passed = sum(r["answer_ok"] and r["evidence_ok"] for r in results)
    report = {"dataset": "dataset.jsonl", "mode": "fixture", "cases": len(results),
              "passed": passed, "pass_rate": passed / len(results), "results": results}
    output = ROOT / "results" / "latest.json"
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report))
    return 0 if passed == len(results) else 1

if __name__ == "__main__":
    raise SystemExit(main())
