import json
import tempfile
import threading
import unittest
from http.client import HTTPConnection
from http.server import HTTPServer
from pathlib import Path

from generative_ai_studio.application import create_service
from generative_ai_studio.web_server import make_handler


class ApplicationTests(unittest.TestCase):
    def test_offline_service_contract(self):
        with tempfile.TemporaryDirectory() as directory:
            service = create_service("mock", Path(directory))
            self.assertEqual(service.capabilities()["modes"], ["ask", "agent"])
            answer = service.ask({"prompt": "hello"})
            self.assertEqual(answer["provider"], "mock")
            self.assertIsNone(answer["input_tokens"])
            run = service.agent({"goal": "Explain attention", "max_steps": 2})
            self.assertEqual(run["status"], "completed")
            self.assertEqual(len(run["trace"]), 1)

    def test_service_rejects_provider_override(self):
        with tempfile.TemporaryDirectory() as directory:
            service = create_service("mock", Path(directory))
            with self.assertRaises(ValueError):
                service.ask({"prompt": "hello", "provider": "openai"})


class HTTPTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        service = create_service("mock", Path(directory.name))
        self.server = HTTPServer(("127.0.0.1", 0), make_handler(service))
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()
        self.addCleanup(self.stop_server)

    def stop_server(self):
        self.server.shutdown()
        self.server.server_close()
        self.thread.join(timeout=2)

    def request(self, method, path, payload=None, headers=None):
        connection = HTTPConnection("127.0.0.1", self.server.server_port, timeout=4)
        try:
            connection.request(method, path, body=payload, headers=headers or {})
            response = connection.getresponse()
            return response.status, response.read()
        finally:
            connection.close()

    def test_capabilities_and_assets(self):
        status, body = self.request("GET", "/api/capabilities")
        self.assertEqual(status, 200)
        self.assertEqual(json.loads(body)["provider"], "mock")
        for path, marker in (("/", b"Generative AI Studio"), ("/app.js", b"fetch("), ("/styles.css", b".workspace")):
            with self.subTest(path=path):
                status, body = self.request("GET", path)
                self.assertEqual(status, 200)
                self.assertIn(marker, body)

    def test_requires_json_content_type(self):
        status, _ = self.request("POST", "/api/ask", '{"prompt":"hello"}')
        self.assertEqual(status, 415)
        status, body = self.request("POST", "/api/ask", '{"prompt":"hello"}', {"Content-Type": "application/json"})
        self.assertEqual(status, 200)
        self.assertEqual(json.loads(body)["provider"], "mock")

    def test_rejects_wrong_origin_and_host(self):
        payload = '{"prompt":"hello"}'
        status, _ = self.request("POST", "/api/ask", payload, {"Content-Type": "application/json", "Origin": "https://example.test"})
        self.assertEqual(status, 403)
        status, _ = self.request("GET", "/api/capabilities", headers={"Host": "example.test"})
        self.assertEqual(status, 403)

    def test_rejects_unknown_routes_and_invalid_json(self):
        status, _ = self.request("GET", "/../pyproject.toml")
        self.assertEqual(status, 404)
        status, _ = self.request("POST", "/api/ask", "{", {"Content-Type": "application/json"})
        self.assertEqual(status, 400)

    def test_agent_step_limit_is_application_status(self):
        status, body = self.request("POST", "/api/agent", '{"goal":"hello","max_steps":1}', {"Content-Type": "application/json"})
        self.assertEqual(status, 200)
        result = json.loads(body)
        self.assertEqual(result["status"], "step_limit")
        self.assertIsNone(result["answer"])

    def test_dashboard_and_benchmark_routes(self):
        status, body = self.request("GET", "/api/dashboard")
        self.assertEqual(status, 200)
        report = json.loads(body)
        self.assertFalse(report["dataset_audit"]["passed"])
        self.assertEqual(report["total_models"], 4)
        status, _ = self.request("GET", "/api/benchmark")
        self.assertEqual(status, 404)
        status, body = self.request("POST", "/api/benchmark", "{}", {"Content-Type": "application/json"})
        self.assertEqual(status, 200)
        self.assertEqual(json.loads(body)["attempts"], 4)

    def test_dashboard_benchmark_rejects_override_and_wrong_origin(self):
        status, _ = self.request("POST", "/api/benchmark", '{"provider":"openai"}', {"Content-Type": "application/json"})
        self.assertEqual(status, 400)
        status, _ = self.request("POST", "/api/benchmark", "{}", {"Content-Type": "application/json", "Origin": "https://example.test"})
        self.assertEqual(status, 403)
        status, _ = self.request("GET", "/api/dashboard", headers={"Host": "example.test"})
        self.assertEqual(status, 403)
