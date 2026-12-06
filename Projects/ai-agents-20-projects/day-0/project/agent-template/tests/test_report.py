import json
from pathlib import Path
import pytest
from evals.report import summarize
ROOT = Path(__file__).resolve().parents[1] / 'evals'
def test_report_uses_measured_counts():
    text = summarize(ROOT / 'dataset.jsonl', ROOT / 'results/fixture.json')
    assert text.count('4/4 (100.0%)') == 3
    assert text.count('Not run') == 3
@pytest.mark.parametrize('change', ['missing_case', 'string_grade', 'wrong_total'])
def test_invalid_evidence_is_rejected(tmp_path, change):
    data = json.loads((ROOT / 'results/fixture.json').read_text(encoding='utf-8'))
    if change == 'missing_case':
        data['results'].pop()
    elif change == 'string_grade':
        data['results'][0]['answer_ok'] = 'false'
    else:
        data['passed'] = 99
    path = tmp_path / 'bad.json'
    path.write_text(json.dumps(data), encoding='utf-8')
    with pytest.raises(ValueError):
        summarize(ROOT / 'dataset.jsonl', path)
