# Frontend

Next.js storefront and administration app.

Install and run it from the repository root:

```powershell
npm install --prefix frontend
npm run dev
```

Copy `.env.example` to `.env.local` in this directory for local Supabase settings. Request interception and auth-cookie refresh use `src/proxy.ts`.

The `src/app/api` and `src/server` folders contain the storefront server boundary and repositories. Checkout review uses the root `backend` FastAPI service; final order creation uses `src/app/api/orders/route.ts`, which calls the Supabase `create_order` transaction.

Checkout validation calls `POST http://localhost:8000/api/orders/validate`; run the backend terminal alongside the frontend when testing checkout.
