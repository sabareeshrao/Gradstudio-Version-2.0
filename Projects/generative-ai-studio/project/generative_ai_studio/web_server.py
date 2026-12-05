"""Local development HTTP server for Generative AI Studio."""

import json
from http.server import BaseHTTPRequestHandler, HTTPServer
from importlib.resources import files
from pathlib import Path
from urllib.parse import urlsplit

from .application import StudioService, create_service
from .llm import LLMError


from .privacy import PrivacyError


ASSETS = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/app.js": ("app.js", "text/javascript; charset=utf-8"),
    "/styles.css": ("styles.css", "text/css; charset=utf-8"),
}
MAX_BODY = 24000


def make_handler(service: StudioService):
    class Handler(BaseHTTPRequestHandler):
        def setup(self):
            super().setup()
            self.connection.settimeout(10.0)

        def log_message(self, format, *args):
            pass

        def _same_host(self) -> bool:
            expected = f"127.0.0.1:{self.server.server_port}"
            return self.headers.get("Host") == expected

        def _send(self, status: int, body: bytes, media: str):
            self.send_response(status)
            self.send_header("Content-Type", media)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Content-Security-Policy", "default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'")
            self.end_headers()
            self.wfile.write(body)

        def _json(self, status: int, payload: dict):
            body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
            self._send(status, body, "application/json; charset=utf-8")

        def do_GET(self):
            if not self._same_host():
                self._json(403, {"error": "Invalid host."})
                return
            path = urlsplit(self.path).path
            if path == "/api/capabilities":
                self._json(200, service.capabilities())
                return
            if path == "/api/dashboard":
                self._json(200, service.dashboard())
                return
            if path not in ASSETS:
                self._json(404, {"error": "Not found."})
                return
            filename, media = ASSETS[path]
            asset = files("generative_ai_studio").joinpath("web").joinpath(filename)
            try:
                body = asset.read_bytes()
            except OSError:
                self._json(500, {"error": "Application asset unavailable."})
                return
            self._send(200, body, media)

        def do_POST(self):
            if not self._same_host():
                self._json(403, {"error": "Invalid host."})
                return
            origin = self.headers.get("Origin")
            expected = f"http://127.0.0.1:{self.server.server_port}"
            if origin is not None and origin != expected:
                self._json(403, {"error": "Invalid origin."})
                return
            path = urlsplit(self.path).path
            routes = {"/api/ask": service.ask, "/api/agent": service.agent, "/api/benchmark": service.benchmark}
            if path not in routes:
                self._json(404, {"error": "Not found."})
                return
            if self.headers.get_content_type() != "application/json":
                self._json(415, {"error": "Expected application/json."})
                return
            try:
                length = int(self.headers.get("Content-Length", ""))
            except ValueError:
                self._json(400, {"error": "Missing or invalid content length."})
                return
            if not 1 <= length <= MAX_BODY:
                self._json(413, {"error": "Invalid request size."})
                return
            try:
                payload = json.loads(self.rfile.read(length))
                result = routes[path](payload)
            except (ValueError, UnicodeError):
                self._json(400, {"error": "Invalid request; check fields and limits."})
                return
            except PrivacyError as exc:
                self._json(400, {"error": str(exc)})
                return
            except LLMError:
                self._json(502, {"error": "Generation unavailable; check server configuration."})
                return
            self._json(200, result)

    return Handler


def serve(port: int, provider: str, artifact_root: Path, model: str, seed: int):
    if not 1 <= port <= 65535:
        raise ValueError("Port must be between 1 and 65535.")
    service = create_service(provider, artifact_root, model, seed)
    with HTTPServer(("127.0.0.1", port), make_handler(service)) as server:
        print(f"Generative AI Studio: http://127.0.0.1:{port} ({provider})")
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("Server stopped.")
