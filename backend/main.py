"""FastAPI entry point for Ắc Quy Thanh Tuấn."""

import os
from urllib.parse import urlsplit

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.routes.checkout import router as checkout_router


def health() -> dict[str, str]:
    """Return a lightweight readiness response for deployment health checks."""

    return {"status": "ok", "service": "ac-quy-thanh-tuan-api"}


def create_app() -> FastAPI:
    """Build the API with an explicit, environment-specific origin allowlist."""
    origins = [
        value.strip().rstrip("/")
        for value in os.getenv(
            "CORS_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000"
        ).split(",")
        if value.strip()
    ]
    for origin in origins:
        parsed = urlsplit(origin)
        if (
            parsed.scheme not in {"http", "https"}
            or not parsed.netloc
            or parsed.path
            or parsed.query
            or parsed.fragment
            or parsed.username is not None
            or parsed.password is not None
        ):
            raise ValueError("CORS_ORIGINS must contain comma-separated HTTP(S) origins")

    application = FastAPI(
        title="Ắc Quy Thanh Tuấn API",
        version="0.1.0",
        description="Backend entry point for Ắc Quy Thanh Tuấn.",
    )
    application.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Content-Type", "Authorization"],
    )
    application.include_router(checkout_router)
    application.add_api_route("/api/health", health, methods=["GET"], tags=["system"])
    return application


app = create_app()
