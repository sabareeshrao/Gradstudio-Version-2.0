import argparse
import json
import os
import re
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import HTTPRedirectHandler, Request, build_opener

FIELDS = ("OPENAI_API_KEY", "LLM_MODEL", "FAST_MODEL", "TAVILY_API_KEY")
MODEL = re.compile(r"openai:[A-Za-z0-9][A-Za-z0-9_.:-]*")

def invalid_fields(env):
    invalid = []
    for name in FIELDS:
        value = env.get(name, "").strip()
        if not value or any(c.isspace() for c in value):
            invalid.append(name)
        elif name in ("LLM_MODEL", "FAST_MODEL") and not MODEL.fullmatch(value):
            invalid.append(name)
    return invalid

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

def request_status(request):
    try:
        with build_opener(NoRedirect()).open(request, timeout=10) as response:
            return str(response.status)
    except HTTPError as exc:
        return str(exc.code)
    except (URLError, TimeoutError, OSError, ValueError):
        return "transport error"

def authorized(url, key, data=None):
    headers = {"Authorization": f"Bearer {key.strip()}"}
    body = None
    if data is not None:
        headers["Content-Type"] = "application/json"
        body = json.dumps(data).encode("utf-8")
    return Request(url, data=body, headers=headers)

def live_probe(env, send=request_status):
    for field in ("LLM_MODEL", "FAST_MODEL"):
        model_id = quote(env[field].strip().removeprefix("openai:"), safe="")
        url = f"https://api.openai.com/v1/models/{model_id}"
        status = send(authorized(url, env["OPENAI_API_KEY"]))
        print(f"{field}: {status}")
        if not status.startswith("2"):
            return 1
    payload = {"query": "Python documentation", "search_depth": "basic", "max_results": 1, "auto_parameters": False}
    status = send(authorized("https://api.tavily.com/search", env["TAVILY_API_KEY"], payload))
    print(f"TAVILY_SEARCH: {status}")
    return 0 if status.startswith("2") else 1

def main(argv=None, env=None, send=request_status):
    parser = argparse.ArgumentParser(description="Validate cloud configuration without network by default.")
    parser.add_argument("--live", action="store_true", help="Allow up to three provider requests; Tavily may consume credits.")
    args = parser.parse_args(argv)
    env = os.environ if env is None else env
    invalid = invalid_fields(env)
    if invalid:
        print("Missing or invalid fields: " + ", ".join(invalid))
        return 2
    if not args.live:
        print("Configuration shape valid; no network requests made.")
        return 0
    return live_probe(env, send)

if __name__ == "__main__":
    raise SystemExit(main())
