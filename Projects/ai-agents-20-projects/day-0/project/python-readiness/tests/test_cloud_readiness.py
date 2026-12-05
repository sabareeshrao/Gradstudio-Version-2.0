import json
from cloud_readiness import main

ENV = {"OPENAI_API_KEY": "inert-test-key", "LLM_MODEL": "openai:example-strong",
       "FAST_MODEL": "openai:example-fast", "TAVILY_API_KEY": "inert-search-key"}

def no_send(request):
    raise AssertionError("network transport must not be called")

def test_missing_fields_block_live(capsys):
    assert main(["--live"], {}, no_send) == 2
    assert "OPENAI_API_KEY" in capsys.readouterr().out

def test_wrong_provider_blocks_live(capsys):
    env = ENV | {"LLM_MODEL": "unsupported:example"}
    assert main(["--live"], env, no_send) == 2
    assert "LLM_MODEL" in capsys.readouterr().out

def test_offline_default_hides_values(capsys):
    assert main([], ENV, no_send) == 0
    out = capsys.readouterr().out
    assert "no network requests" in out
    assert all(value not in out for value in ENV.values())

def test_live_requests_are_bounded_and_separated(capsys):
    requests = []
    def fake_send(request): requests.append(request); return "200"
    assert main(["--live"], ENV, fake_send) == 0
    assert [r.get_method() for r in requests] == ["GET", "GET", "POST"]
    assert [r.full_url for r in requests] == ["https://api.openai.com/v1/models/example-strong",
                                              "https://api.openai.com/v1/models/example-fast", "https://api.tavily.com/search"]
    assert all(r.get_header("Authorization") == "Bearer inert-test-key" for r in requests[:2])
    assert requests[2].get_header("Authorization") == "Bearer inert-search-key"
    assert json.loads(requests[2].data) == {"query": "Python documentation", "search_depth": "basic", "max_results": 1, "auto_parameters": False}
    out = capsys.readouterr().out
    assert all(value not in out for value in ENV.values())

def test_live_failure_stops_without_retries(capsys):
    requests = []
    def fake_send(request): requests.append(request); return "429"
    assert main(["--live"], ENV, fake_send) == 1
    assert len(requests) == 1
    assert "LLM_MODEL: 429" in capsys.readouterr().out
