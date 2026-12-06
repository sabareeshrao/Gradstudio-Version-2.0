from pathlib import Path

from streamlit.testing.v1 import AppTest

APP = Path(__file__).resolve().parents[1] / 'ui' / 'app.py'

def test_ui_question(monkeypatch):
    monkeypatch.setenv("AGENT_MODE", "fixture")
    app = AppTest.from_file(str(APP)).run()
    app.text_input[0].input("What is uv?")
    app.button[0].click().run()
    assert not app.exception
    assert any("uv manages Python" in item.value for item in app.markdown)
    assert any("fixture-uv" in item.value for item in app.caption)

def test_ui_invalid_question(monkeypatch):
    monkeypatch.setenv("AGENT_MODE", "fixture")
    app = AppTest.from_file(str(APP)).run()
    app.button[0].click().run()
    assert not app.exception
    assert any("Enter a valid question" in item.value for item in app.error)
