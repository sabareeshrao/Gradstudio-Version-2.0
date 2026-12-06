import hashlib
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parent
def summarize(dataset: Path, report: Path) -> str:
    raw = dataset.read_bytes()
    cases = [json.loads(line) for line in raw.splitlines() if line.strip()]
    ids = [case['id'] for case in cases]
    if not ids or len(set(ids)) != len(ids):
        raise ValueError('Dataset must contain nonempty, unique case IDs')
    data = json.loads(report.read_text(encoding='utf-8'))
    rows = data['results']
    if data['dataset'] != dataset.name or data['mode'] != 'fixture':
        raise ValueError('Report is not for this fixture dataset')
    if [row['id'] for row in rows] != ids:
        raise ValueError('Report case IDs do not match the dataset in order')
    if any(type(row[key]) is not bool for row in rows for key in ('answer_ok', 'evidence_ok')):
        raise ValueError('Grades must be JSON booleans')
    total = len(ids)
    answer = sum(row['answer_ok'] for row in rows)
    evidence = sum(row['evidence_ok'] for row in rows)
    joint = sum(row['answer_ok'] and row['evidence_ok'] for row in rows)
    if (data['cases'], data['passed'], data['pass_rate']) != (total, joint, joint / total):
        raise ValueError('Report totals disagree with case grades')
    fingerprint = hashlib.sha256(raw).hexdigest()
    metrics = [('Exact answer', answer), ('Evidence contract', evidence), ('Joint contract', joint)]
    lines = ['# Measured fixture results', '', '| Metric | Template | Original baseline |',
             '|---|---:|---|']
    for name, count in metrics:
        lines.append(f'| {name} | {count}/{total} ({100 * count / total:.1f}%) | Not run |')
    lines += ['', f'Dataset SHA-256: `{fingerprint}`', '',
              'Scope: four synthetic fixture cases; no model-quality or before/after claim.',
              'Source: `evals/dataset.jsonl` and `evals/results/fixture.json`.']
    return '\n'.join(lines) + '\n'
if __name__ == '__main__':
    text = summarize(ROOT / 'dataset.jsonl', ROOT / 'results' / 'fixture.json')
    (ROOT.parent / 'results.md').write_text(text, encoding='utf-8')
    print(text, end='')
