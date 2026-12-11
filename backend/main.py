"""FastAPI entry point for Ắc Quy Thanh Tuấn."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.routes.checkout import router as checkout_router


app = FastAPI(
    title="Ắc Quy Thanh Tuấn API",
    version="0.1.0",
    description="Backend entry point for Ắc Quy Thanh Tuấn.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(checkout_router)


@app.get("/api/health", tags=["system"])
def health() -> dict[str, str]:
    """Return a lightweight readiness response for local development."""

    return {"status": "ok", "service": "ac-quy-thanh-tuan-api"}
