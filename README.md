# Ắc Quy Thanh Tuấn

Website bán ắc quy của Ắc Quy Thanh Tuấn tại 301 Cộng Hòa, Tân Bình, TP.HCM. Frontend và backend nằm ở hai thư mục riêng để chạy độc lập.

## Deployment targets

- Storefront: https://battery-store-kappa.vercel.app
- API health: https://battery-store-api-4st1.onrender.com/api/health
- Supabase: https://supabase.com/dashboard/project/vubrjzntbyevavxpckye

Deployment configuration and verification steps are in [docs/deployment.md](docs/deployment.md).
Production uses a separate database; local Auth users, customer records and
orders are not copied by migrations. Create the production administrator using
the provisioning instructions below. Keep all passwords and access tokens out
of Git.

## Project layout

```text
battery-shop/
├── frontend/                  # Next.js storefront and admin app
│   └── src/
│       ├── app/               # App Router pages and reserved API route areas
│       ├── components/        # Storefront, product, cart, auth, and admin UI
│       ├── hooks/             # Client hooks such as cart and auth state
│       ├── lib/               # Formatting, image helpers, and Supabase clients
│       ├── server/            # Product/order repositories, services, validators
│       ├── store/             # Browser-persisted cart state
│       ├── styles/            # Global styles
│       └── types/             # Shared domain types
├── backend/                   # FastAPI entry point and Uvicorn configuration
├── supabase/
│   ├── functions/             # Payment and notification Edge Function areas
│   └── migrations/            # Database schema, RLS, seed, and storage policy
└── n8n/workflows/             # Phase 3 automation workflow area
```

## Start locally

### Frontend

```powershell
npm install --prefix frontend
Copy-Item frontend/.env.example frontend/.env.local
npm run dev
```

The storefront opens at `http://localhost:3000`.

### Backend

In a second terminal:

```powershell
python -m venv backend/.venv
backend\.venv\Scripts\Activate.ps1
pip install -r backend/requirements.txt
npm run dev:backend
```

The API opens at `http://localhost:8000`; check `http://localhost:8000/api/health`.

Checkout uses the backend contract at `POST /api/orders/validate` for the first review, then calls the Supabase `create_order` RPC for the transactional write. The RPC rechecks current prices, locks stock, creates the order/payment snapshots, and decrements inventory atomically.

Root scripts `build`, `start`, `lint`, and `typecheck` delegate to `frontend`. Run `npm run dev` and `npm run dev:backend` in separate terminals.

## Local database

The project uses the Supabase local stack in Docker so PostgreSQL, Auth, Storage, and RLS work without a hosted database bill.

Make sure Docker Desktop is running, then run these commands from the repository root:

```powershell
npm run db:start
npm run db:status
```

The local Studio is available at `http://127.0.0.1:54323`. Migrations in `supabase/migrations` are applied automatically in order. To recreate the local database from the migrations and seed data, use `npm run db:reset`. Stop the containers with `npm run db:stop`.

The local frontend environment is stored in `frontend/.env.local` and is intentionally ignored by git.

The Supabase publishable key is intended for browser use. Never expose a service-role key, MoMo secret, or other private credential through a `NEXT_PUBLIC_` variable.

Payment availability and customer-facing instructions live in `public.payment_method_settings`. Admins can edit them at `/admin/thanh-toan`; Supabase Studio remains available for direct database changes. Manual bank transfer and MoMo are enabled for the current local setup; automated provider callbacks can be added later without changing the checkout contract:

```sql
update public.payment_method_settings
set payment_instructions = 'Cập nhật hướng dẫn thanh toán thủ công tại đây.',
    recipient_bank = 'Tên ngân hàng hoặc ví',
    recipient_name = 'Tên người nhận',
    recipient_account = 'Số tài khoản hoặc số điện thoại',
    qr_image_url = '/payment/momo-qr.png'
where code = 'momo';
```

## Provision the first administrator

Customer registration assigns `customer` in a database trigger. The browser cannot insert a profile or change its role. To grant the first administrator role:

1. Register the intended administrator through `/dang-ky`.
2. Confirm the email if Supabase email confirmation is enabled.
3. In the Supabase SQL Editor, replace the email below with the intended account:

```sql
update public.profiles as p
set role = 'admin'
from auth.users as u
where u.id = p.id
  and lower(u.email) = lower('owner@example.com');
```

The `/admin` layout checks a verified Supabase claim and the profile role. RLS policies independently protect customer, order, payment, and administration data.

## Current implementation

- `/`, `/san-pham` (search, brand and sort filters), `/san-pham/[slug]`, `/gio-hang`, `/lien-he`
- `/dang-ky`, `/dang-nhap`, `/tai-khoan`, `/tai-khoan/don-hang`, `/don-hang/[id]`
- `/thanh-toan` with address validation and MoMo, bank transfer, and COD selection
- `/admin/dang-nhap`, `/admin`, `/admin/san-pham`, `/admin/don-hang`, `/admin/kho`, `/admin/thanh-toan`
- Admin product CRUD for sample and real catalog data: create, edit, hide, selling price, reference price, stock, battery type, and condition
- Admin order workflow: review items and delivery details, move orders through confirmation/packing/shipping/completed, update payment status, and cancel with one-time stock restoration
- Admin inventory workflow: search stock, filter low-stock products, adjust quantities with a required reason, and keep an adjustment audit trail
- Supabase schema and RLS for catalog, customers, orders, payments, warranties, coupons, and messaging
- Extensible catalog migrations `0005_extensible_catalog.sql`, `0006_battery_type_and_condition.sql`, and `0007_seed_market_catalog.sql` for dynamic specifications, vehicle fitment, media, future price tiers, wet/dry battery types, new/used goods, and temporary market-informed demo products
- Checkout and operations migrations `0008_checkout_transaction.sql` and `0009_admin_order_workflow.sql` for atomic order creation, payment snapshots, status transitions, and one-time stock restoration on cancellation
- Inventory migration `0010_inventory_adjustments.sql` for low-stock thresholds, guarded stock adjustments, and adjustment history
- Payment migration `0011_payment_method_settings.sql` for database-managed COD, bank transfer, and MoMo availability
- Notification migration `0012_notification_outbox.sql` for order/payment/low-stock events ready for email, Zalo, Messenger, or n8n delivery
- Manual payment migration `0013_manual_payment_instructions.sql` for editable recipient details, instructions, and optional QR image URLs
- Pricing migration `0014_compare_at_price.sql` for editable reference prices and automatic savings percentages on the storefront
- Brand catalog migration `0015_brand_catalog_contact_prices.sql` for the GS, Đồng Nai, Rocket, Solite, Europower, and Prolite model catalog with contact pricing
- Demo image migrations `0016_market_demo_images.sql` and `0017_clean_market_demo_images.sql` for local product imagery and product-only crops
- Public catalog access hides wholesale prices and exact inventory counts
- FastAPI checkout contract exposes `/api/payment-methods` and `/api/orders/validate`; Supabase RPC `create_order` persists checkout transactions for signed-in customers and guests
- Supabase RPC `admin_update_order` protects status changes and inventory restoration for admin operations

The checkout flow supports address review and order creation with database-managed COD, bank transfer, and manual MoMo instructions. Orders show the order code as transfer content, while an admin confirms payment manually in `/admin/don-hang`. Automated payment callbacks, transfer reconciliation, shipping rates, and external notification delivery still require provider setup; the database outbox is ready for that integration. The four n8n JSON files are inactive empty workflow shells; n8n, Zalo OA, and Messenger remain Phase 3.

Next.js 16 uses `src/proxy.ts` for request interception and Supabase session refresh. Supabase browser and server clients are kept separate under `src/lib/supabase/`.

Catalog research and the schema rationale are recorded in `docs/catalog-research.md`.
