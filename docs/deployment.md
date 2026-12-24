# Deployment: Vercel + Render + Supabase

The repository contains two applications. Supabase must be hosted separately;
the local Docker addresses in `.env.local` cannot be used by either platform.

## Configured targets

- Frontend: https://acquythanhtuan.com.vn
- Vercel fallback: https://battery-store-kappa.vercel.app
- Frontend project: https://vercel.com/quandeeptryuit/battery-store
- API: https://battery-store-api-4st1.onrender.com
- API dashboard: https://dashboard.render.com/web/srv-dce1pq61egvs738u4ojg
- Supabase: https://supabase.com/dashboard/project/vubrjzntbyevavxpckye

The frontend functions, API and database use Singapore. GitHub `main` is linked
to both application services for automatic deployment. Render's build filter
limits API deploys to backend and Render configuration changes.

## Render API

Use `render.yaml` to create the service, or configure a Python web service with:

- Repository: `https://github.com/HquanhocUIT/Battery_Store`
- Branch: `main`
- Root directory: repository root (leave blank)
- Build command: `pip install -r backend/requirements.txt`
- Start command: `uvicorn backend.main:app --host 0.0.0.0 --port $PORT`
- Health check: `/api/health`
- Python version: `.python-version`
- `CORS_ORIGINS`: exact frontend URL, for example `https://your-project.vercel.app`

Multiple permitted origins can be comma-separated. Paths and wildcards are
rejected. The deployed allowlist includes `https://acquythanhtuan.com.vn`,
`https://www.acquythanhtuan.com.vn` and the Vercel fallback. Add any future
storefront domain changes explicitly.
Vercel preview URLs are not automatically allowed.

The Blueprint explicitly selects the free plan. Free instances can sleep when
idle; the first checkout validation request after an idle period can be slow.

Run the deployment boundary checks locally with:

```sh
python -m pip install -r backend/requirements-dev.txt
python -m unittest discover -s backend/tests -v
```

## Supabase

1. Create or select the intended cloud project.
2. Link the CLI and inspect the pending migration list before applying it.
3. Apply the migrations in `supabase/migrations` to the cloud project. Do not
   reset a production database. These migrations include the initial catalog;
   review prices, stock, warranty information and payment settings before sales.
4. Copy the project's URL and publishable key to the Vercel environment settings.
5. Configure Auth Site URL and permitted redirect URLs for the deployed frontend.
6. Configure custom SMTP before enabling public email authentication.
7. Register the production administrator and grant its profile the `admin` role
   using the SQL example in the root README. Local Auth users are not deployed
   with the schema migrations.

Keep database passwords, access tokens and service-role keys outside Git.

## Vercel frontend

- Import the same GitHub repository.
- Root directory: `frontend`
- Framework preset: Next.js
- Node.js: 24.x, matching `.node-version`
- Install command: `npm ci`
- Build command: `npm run build`

`frontend/vercel.json` places server functions in `sin1`, close to the database
and API. The frontend Root Directory setting must remain `frontend`.

Configure these variables before building:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
NEXT_PUBLIC_API_BASE_URL=https://your-api.onrender.com
```

These three values are public browser configuration. Never put service-role or
payment secret keys in `NEXT_PUBLIC_*` variables. Rebuild after changing a public
environment variable. Verify that the Vercel plan permits the intended use.

## Temporary catalog-only mode

The storefront currently accepts enquiries rather than online orders while
prices are being updated. `frontend/src/lib/storefront-config.ts` disables the
cart, checkout and displayed prices. Product browsing, contact options, customer
accounts, existing order history and admin tools remain available.

- `/gio-hang` temporarily redirects to `/san-pham`.
- `/thanh-toan` temporarily redirects to `/lien-he`.
- `POST /api/orders` returns HTTP 503 with `ONLINE_ORDERING_PAUSED`.
- Migration `0018_pause_online_ordering.sql` revokes browser roles' access to
  `create_order`, including calls from already-open tabs and older deployments.
- Stored prices, stock and existing orders are preserved.

To reopen sales, first review actual prices, stock and payment settings. Create
a **new** migration granting `EXECUTE` on
`public.create_order(jsonb, jsonb, text, text)` to `anon, authenticated`; do not
edit an applied migration. Apply it, set `onlineOrderingEnabled` and `showPrices`
to `true`, redeploy and verify the checkout flow before advertising online sales.

## Custom domain

Both `acquythanhtuan.com.vn` and `www.acquythanhtuan.com.vn` are attached to the
Vercel project and verified with HTTPS certificates. The `www` host redirects
to the apex with HTTP 308 and preserves the request path. DNS is managed
externally through iNET.

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `216.198.79.1` |
| A | `@` | `64.29.17.1` |
| CNAME | `www` | `25bfb04cbbd7055b.vercel-dns-017.com` |

These are the project-specific values verified on 2026-12-24. For future DNS
changes, use the current recommendations from `vercel domains verify` and keep
existing email records intact.

Supabase Auth Site URL is `https://acquythanhtuan.com.vn`. Both custom hosts,
the Vercel fallback and local development remain in the redirect allowlist.

## Verify the deployed version

- API `/api/health` returns HTTP 200.
- An OPTIONS request from the frontend origin to `/api/orders/validate` succeeds.
- The storefront catalog and product detail pages load from the cloud database.
- Authentication redirects stay on the deployed frontend.
- Admin pages reject visitors and customer accounts.
- In catalog-only mode, cart and checkout redirect and order creation is rejected.
- Submit a controlled test order only after online ordering is deliberately reopened.
