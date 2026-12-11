# Backend

FastAPI entry point for Ắc Quy Thanh Tuấn. The backend validates checkout input; the transactional order write is handled by the Supabase `create_order` RPC from the frontend so the browser never receives a service-role key.

## Run locally

From the repository root:

```powershell
python -m venv backend/.venv
backend\.venv\Scripts\Activate.ps1
pip install -r backend/requirements.txt
npm run dev:backend
```

If the `uvicorn` executable is not on `PATH`, run the equivalent command directly:

```powershell
python -m uvicorn backend.main:app --reload --port 8000
```

The API is available at `http://localhost:8000`.

## Current API contract

- `GET /api/health` — local readiness check.
- `GET /api/payment-methods` — Phase 1 payment options and configuration status.
- `POST /api/orders/validate` — validates checkout fields and item quantities before the final write.

The final submit calls `public.create_order(jsonb, jsonb, text, text)`. That function rechecks product price and stock, locks product rows, inserts `orders`, `order_items`, and `payments`, and decrements inventory in one transaction. It accepts both authenticated and guest checkout; an authenticated order is linked to `auth.uid()`.
