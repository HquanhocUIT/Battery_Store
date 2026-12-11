# Deployment: Vercel + Render + Supabase

The repository contains two applications. Supabase must be hosted separately;
the local Docker addresses in `.env.local` cannot be used by either platform.

## Configured targets

- Frontend: https://battery-store-kappa.vercel.app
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
rejected. Add a custom domain to this list when the storefront domain changes.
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

## Verify the deployed version

- API `/api/health` returns HTTP 200.
- An OPTIONS request from the frontend origin to `/api/orders/validate` succeeds.
- The storefront catalog and product detail pages load from the cloud database.
- Authentication redirects stay on the deployed frontend.
- Admin pages reject visitors and customer accounts.
- Submit a controlled test order only after actual prices and stock are entered.
