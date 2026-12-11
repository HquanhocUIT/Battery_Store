import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseEnvironment } from "@/lib/supabase/env";
import { formatVnd } from "@/lib/formatVnd";
import { orderStatusLabel } from "@/lib/orderLabels";
import { signOut } from "@/app/actions/sign-out";

export default async function AccountPage() {
  if (!getSupabaseEnvironment()) {
    return (
      <div className="page-wrap py-12 sm:py-16">
        <h1 className="text-3xl font-extrabold tracking-tight">Tài khoản khách hàng</h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--muted)]">Trang tài khoản hiện chưa khả dụng. Vui lòng thử lại sau.</p>
        <Link href="/dang-nhap" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[var(--action)] px-5 text-sm font-bold text-[var(--on-action)]">Đến trang đăng nhập</Link>
      </div>
    );
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = typeof data?.claims?.sub === "string" ? data.claims.sub : null;
  if (!userId) redirect("/dang-nhap");

  const [{ data: profile }, { data: orders, error: orderError }, { data: addresses, error: addressError }] = await Promise.all([
    supabase.from("profiles").select("full_name, phone, role").eq("id", userId).maybeSingle(),
    supabase
      .from("orders")
      .select("id, order_code, status, total, created_at")
      .eq("profile_id", userId)
      .order("created_at", { ascending: false })
      .limit(10),
    supabase
      .from("addresses")
      .select("id, receiver_name, phone, province, district, ward, street, is_default")
      .eq("profile_id", userId)
      .order("is_default", { ascending: false })
      .order("created_at", { ascending: false }),
  ]);

  return (
    <div className="page-wrap py-9 sm:py-12">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--forest)]">Tài khoản</p>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Xin chào{profile?.full_name ? ", " + profile.full_name : ""}</h1>
        </div>
        <form action={signOut}>
          <button type="submit" className="min-h-10 rounded-full border border-[var(--line)] px-4 text-sm font-semibold text-[var(--muted)] hover:border-[var(--forest)] hover:text-[var(--forest)]">Đăng xuất</button>
        </form>
      </div>

      <section className="mt-7 rounded-2xl border border-[var(--line)] bg-white p-5">
        <h2 className="font-bold">Thông tin liên hệ</h2>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
          <div><dt className="text-[var(--muted)]">Tên</dt><dd className="mt-1 font-medium">{profile?.full_name || "Chưa cập nhật"}</dd></div>
          <div><dt className="text-[var(--muted)]">Số điện thoại</dt><dd className="mt-1 font-medium">{profile?.phone || "Chưa cập nhật"}</dd></div>
        </dl>
      </section>

      <section className="mt-7">
        <h2 className="text-xl font-bold">Địa chỉ nhận hàng</h2>
        {addressError ? (
          <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950" role="status">Chưa tải được địa chỉ nhận hàng.</p>
        ) : addresses?.length ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {addresses.map((address) => (
              <li key={address.id} className="rounded-2xl border border-[var(--line)] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">{address.receiver_name}</p>
                  {address.is_default && <span className="rounded-full bg-[var(--rose-soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--forest)]">Mặc định</span>}
                </div>
                <p className="mt-1 text-sm text-[var(--muted)]">{address.phone}</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{[address.street, address.ward, address.district, address.province].filter(Boolean).join(", ")}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 rounded-xl border border-dashed border-[var(--line)] bg-white p-5 text-sm text-[var(--muted)]">Chưa lưu địa chỉ nhận hàng.</p>
        )}
      </section>

      <section className="mt-7">
        <h2 className="text-xl font-bold">Đơn hàng gần đây</h2>
        {orderError ? (
          <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950" role="status">
            Chưa tải được lịch sử đơn hàng.
          </p>
        ) : orders?.length ? (
          <ul className="mt-4 divide-y divide-[var(--line)] overflow-hidden rounded-2xl border border-[var(--line)] bg-white">
            {orders.map((order) => (
              <li key={order.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <Link href={`/don-hang/${order.id}`} className="font-mono text-sm font-bold text-[var(--forest)] hover:underline">{order.order_code}</Link>
                  <p className="mt-1 text-xs text-[var(--muted)]">{new Date(order.created_at).toLocaleDateString("vi-VN")}</p>
                </div>
                <span className="text-sm font-semibold">{formatVnd(Number(order.total))}</span>
                <span className="rounded-full bg-[var(--canvas)] px-3 py-1 text-xs font-semibold">{orderStatusLabel(order.status)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4 rounded-2xl border border-dashed border-[var(--line)] bg-white p-7 text-sm text-[var(--muted)]">
            Bạn chưa có đơn hàng nào. <Link href="/san-pham" className="font-semibold text-[var(--forest)] hover:underline">Xem danh mục sản phẩm</Link>
          </div>
        )}
      </section>
      <Link href="/tai-khoan/don-hang" className="mt-4 inline-flex text-sm font-semibold text-[var(--forest)] hover:underline">Xem toàn bộ lịch sử đơn hàng</Link>
    </div>
  );
}
