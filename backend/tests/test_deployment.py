"""Checks for the public API's deployment boundary."""

import os
import unittest
from unittest.mock import patch

from fastapi.testclient import TestClient

from backend.main import create_app


class DeploymentTests(unittest.TestCase):
    def make_client(self, origins: str) -> TestClient:
        with patch.dict(os.environ, {"CORS_ORIGINS": origins}):
            return TestClient(create_app())

    def test_health_check_is_public(self) -> None:
        with self.make_client("https://shop.example.com") as client:
            response = client.get("/api/health")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["status"], "ok")

    def test_preflight_accepts_configured_frontend(self) -> None:
        with self.make_client(" https://shop.example.com/ ") as client:
            response = client.options(
                "/api/orders/validate",
                headers={
                    "Origin": "https://shop.example.com",
                    "Access-Control-Request-Method": "POST",
                    "Access-Control-Request-Headers": "content-type",
                },
            )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.headers["access-control-allow-origin"], "https://shop.example.com"
        )

    def test_preflight_rejects_unlisted_frontend(self) -> None:
        with self.make_client("https://shop.example.com") as client:
            response = client.options(
                "/api/orders/validate",
                headers={
                    "Origin": "https://another.example.com",
                    "Access-Control-Request-Method": "POST",
                },
            )
        self.assertEqual(response.status_code, 400)
        self.assertNotIn("access-control-allow-origin", response.headers)

    def test_invalid_origins_fail_at_startup(self) -> None:
        for origin in ("*", "https://shop.example.com/path", "https://user:pass@shop.example.com"):
            with self.subTest(origin=origin), self.assertRaises(ValueError):
                self.make_client(origin)


if __name__ == "__main__":
    unittest.main()
