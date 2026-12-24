# Battery Store

> Full Stack E-commerce Application · Ắc Quy Thanh Tuấn

A Vietnamese battery retail application with a customer storefront and an operations dashboard for products, orders, inventory, and payment instructions. Built with **Next.js, TypeScript, FastAPI, and PostgreSQL**, with separate deployments on Vercel, Render, and Supabase.

[Live Demo](https://battery-store-kappa.vercel.app) · [API Docs](https://battery-store-api-4st1.onrender.com/docs) · [API Health](https://battery-store-api-4st1.onrender.com/api/health) · [Deployment Guide](docs/deployment.md)

> **Current storefront mode:** Product catalog and quote enquiries. Online cart,
> checkout and listed prices are temporarily disabled while prices are updated.
> Existing orders and the implemented checkout code are retained. See the
> [deployment guide](docs/deployment.md#temporary-catalog-only-mode) for reopening.

![Next.js 16.5.1](https://img.shields.io/badge/Next.js-16.5.1-111111?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)

![Battery Store homepage with a responsive brand showcase and product search](docs/images/storefront-desktop.png)

## Project overview

Battery selection depends on more than a product name: customers need to compare brands, battery codes, capacity, compatibility, and warranty information. Store staff also need a consistent way to maintain the catalog, confirm orders, and adjust stock.

This project brings those workflows into one application. Its engineering scope covers responsive UI, client state, API contracts, relational modeling, database transactions, access control, and cloud deployment.

The demo includes **99 product models**, **17 SQL migrations**, and **12 automated tests** covering catalog filtering and API deployment boundaries. The interface is in Vietnamese; this documentation is in English for portfolio review.

## Features

| Area | Implemented capabilities |
| --- | --- |
| Product discovery | Instant single- or multi-brand filtering, Vietnamese search with or without accents, battery-code search, sorting, result counts, and shareable filter URLs. |
| Product details | Battery specifications, product images, reference pricing, warranty information, and availability. |
| Shopping cart | Quantities and cart contents persisted in browser storage with Zustand. |
| Checkout | Address review, FastAPI payload validation, guest or signed-in order creation, COD, and configurable manual payment instructions. |
| Customer accounts | Supabase authentication, account pages, order history, and order details. |
| Product administration | Create, edit, and hide products; maintain prices, stock, specifications, battery types, and condition. |
| Order administration | Review orders, update fulfillment and payment status, and cancel orders with guarded stock restoration. |
| Inventory administration | Low-stock filtering, stock adjustments with required reasons, and an adjustment audit trail. |
| Storefront experience | Responsive navigation, warranty guidance, contact links, interactive brand tiles, product hover effects, and reduced-motion support. |

<details>
<summary><strong>View the product catalog</strong></summary>

![Product catalog with brand filters, search, sorting, and battery cards](docs/images/catalog-desktop.png)

</details>

## Architecture

```mermaid
flowchart TD
    Browser["Browser · React + Zustand"]
    Next["Next.js · Vercel<br/>Pages, Server Actions, Route Handlers"]
    API["FastAPI · Render<br/>Checkout contract validation"]
    Auth["Supabase Auth<br/>Sessions and identity"]
    DB["PostgreSQL · Supabase<br/>SQL RPCs, RLS, catalog and orders"]

    Browser -->|Pages and application requests| Next
    Browser -->|Review checkout payload| API
    Browser -->|Authentication| Auth
    Next -->|Verify session| Auth
    Next -->|Queries and transactional RPCs| DB
```

FastAPI currently provides checkout contract validation. The final order submission goes through a Next.js Route Handler and the PostgreSQL `create_order` function. Inventory and pricing rules are enforced at the database boundary.

### Engineering highlights

- **Transactional checkout.** The order function reads current prices from the database, locks product rows, checks stock, writes order and payment snapshots, and decrements inventory in one transaction.
- **Independent access controls.** Server-side admin checks work alongside PostgreSQL Row Level Security. Customer registration assigns a customer role; privileged role changes remain outside the browser.
- **Separate public and private catalog data.** The public catalog view exposes storefront fields while withholding wholesale prices and exact inventory quantities.
- **Traceable inventory changes.** Administrative stock adjustments record a reason and audit history. Cancellation logic guards against restoring the same order's stock more than once.
- **Reusable filter logic.** Pure TypeScript functions handle brand selection, normalized search, sorting, and URL serialization independently of the React interface.
- **Explicit deployment configuration.** The frontend, API, and database use Singapore. The API uses an exact-origin CORS allowlist, a health endpoint, and configuration supplied through environment variables.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Lucide icons |
| Client state | Zustand with browser persistence, reusable React hooks |
| API and validation | Python, FastAPI, Pydantic, Uvicorn |
| Database and identity | PostgreSQL, Supabase Auth, SQL RPCs, Row Level Security |
| Media | Locally hosted product assets and fonts; Supabase Storage bucket and policy setup |
| Testing | Node.js test runner, Python unittest, FastAPI TestClient |
| Deployment | Vercel, Render, Supabase Cloud, Git-connected deployments |
| Local development | Node.js 24, Python 3.13, Docker, Supabase CLI |

## Repository structure

```text
Battery_Store/
├── frontend/
│   ├── src/app/               # Storefront, auth, admin, actions, and API routes
│   ├── src/components/        # Storefront and administration UI
│   ├── src/hooks/             # Authentication, cart, and catalog hooks
│   ├── src/lib/               # Filter logic, formatting, and Supabase clients
│   ├── src/server/            # Repositories, validation, and service modules
│   ├── src/store/             # Persisted cart state
│   └── tests/                 # Catalog filtering tests
├── backend/
│   ├── routes/               # Checkout validation endpoints
│   ├── schemas/              # Pydantic request and response contracts
│   └── tests/                # Health and CORS tests
├── supabase/
│   ├── migrations/           # Schema, RLS, transactions, catalog, and storage
│   └── functions/            # Reserved payment and notification integrations
├── n8n/workflows/            # Inactive workflow templates
├── docs/                     # Deployment notes, research, and screenshots
└── render.yaml               # API deployment configuration
```

## Run locally

Prerequisites: **Node.js 24**, **Python 3.13**, **Git**, and **Docker Desktop** running for the local Supabase stack. Commands below use PowerShell.

### 1. Install dependencies

```powershell
git clone https://github.com/HquanhocUIT/Battery_Store.git
cd Battery_Store
npm ci
npm --prefix frontend ci
```

### 2. Start the database and configure the frontend

```powershell
npm run db:start
npm run db:status
Copy-Item frontend/.env.example frontend/.env.local
```

Update `frontend/.env.local` using the local API URL and public key shown by Supabase:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-local-publishable-or-anon-key
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

Local Studio is available at `http://127.0.0.1:54323`. The migration files create the initial schema and catalog. Local data and Auth users are separate from the deployed cloud project.

### 3. Start the API

```powershell
python -m venv backend/.venv
backend\.venv\Scripts\Activate.ps1
python -m pip install -r backend/requirements-dev.txt
python -m uvicorn backend.main:app --reload --port 8000
```

### 4. Start the frontend in another terminal

```powershell
npm run dev
```

Open the storefront at `http://localhost:3000` and the API documentation at `http://localhost:8000/docs`.

### Administrator access

Register a local account through `/dang-ky`, confirm its email if required, and grant the role through the Supabase SQL Editor:

```sql
update public.profiles as p
set role = 'admin'
from auth.users as u
where u.id = p.id
  and lower(u.email) = lower('owner@example.com');
```

Replace the example email with the intended administrator. Admin credentials are not published in this repository. Cloud administrator accounts must be provisioned separately.

## Verification

Run from the repository root after installing the frontend and backend development dependencies:

```powershell
npm run build
node --experimental-strip-types --test frontend/tests/catalog-filters.test.mjs
python -m unittest discover -s backend/tests -v
npm --prefix frontend audit
```

The automated suite contains **8 catalog tests** and **4 API health/CORS tests**. It covers normalized search, combined filters, contact-only price sorting, URL round trips, configured origins, and rejected origins. It is not a complete checkout or concurrency test suite.

Deployment verification on **11 December 2026** included a successful build, all 12 tests passing, public page checks, an anonymous admin redirect, and a browser check where selecting GS reduced the catalog from 99 to 12 products without JavaScript errors. The dependency audit reported **0 known vulnerabilities at that verification point**.

## Deployment and current scope

| Service | Hosting | Responsibility |
| --- | --- | --- |
| [Storefront](https://battery-store-kappa.vercel.app) | Vercel | Next.js UI, server actions, and application routes |
| [API](https://battery-store-api-4st1.onrender.com/api/health) | Render | Checkout validation and API documentation |
| Database and Auth | Supabase Cloud | PostgreSQL, identity, RLS, and a configured media bucket |

Pushes to `main` trigger application deployments. Render filters changes to the API's relevant files. See the [deployment guide](docs/deployment.md) for environment variables, CORS, and platform configuration.

The online application is a **portfolio/demo deployment**. Catalog entries currently use contact pricing; operational prices, stock, warranty terms, a cloud administrator, and SMTP setup need to be completed before accepting real orders.

| Integration | Current status |
| --- | --- |
| COD and manual transfers | Order flow and configurable instructions implemented; staff confirm payments manually. |
| Automated MoMo payments | Integration endpoints are placeholders; provider callbacks and reconciliation are not implemented. |
| Notifications | Database outbox persists events; external delivery workers and n8n workflows are not active. |
| Contact form | Opens the visitor's email application; server-side submission storage and email delivery are not implemented. |
| Product image uploads | Storage bucket, URL helper, and policies are configured; an admin upload interface remains future work. |
| Shipping | Rate calculation and carrier integration remain future work. |

Environment files and private credentials are excluded from Git. Browser configuration uses a Supabase public key; service-role and payment secrets must remain server-side.

## Related documentation

- [Deployment and environment configuration](docs/deployment.md)
- [Backend API overview](backend/README.md)
- [Catalog research and schema rationale](docs/catalog-research.md)
- [Product image sources](docs/catalog-image-sources.md)

---

**Developer:** [HquanhocUIT](https://github.com/HquanhocUIT) · **Project:** [Battery_Store](https://github.com/HquanhocUIT/Battery_Store)
