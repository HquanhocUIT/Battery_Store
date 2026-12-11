"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Check, Copy, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import { useCartHydrated } from "@/components/cart/cart-hydrator";
import { formatVnd } from "@/lib/formatVnd";
import { createOrder, validateOrder, type CreateOrderResponse, type OrderValidationPayload } from "@/lib/api";
import { PaymentMethodSelector, type PaymentMethod, type PaymentMethodOption } from "@/components/checkout/payment-method-selector";

const fieldClass = "mt-1.5 min-h-11 w-full rounded-xl border border-[var(--line)] bg-white px-3 text-sm text-[var(--ink)] outline-none transition placeholder:text-slate-400 focus:border-[var(--forest)] focus:ring-2 focus:ring-[var(--forest)]/15";
const paymentLabels: Record<PaymentMethod, string> = {
  momo: "Ví MoMo",
  bank_transfer: "Chuyển khoản ngân hàng",
  cod: "Thanh toán khi nhận hàng (COD)",
};

type CheckoutReview = {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  note: string;
  paymentMethod: PaymentMethod;
};

export function CheckoutForm() {
  const hydrated = useCartHydrated();
  const { user, loading: authLoading } = useAuth();
  const lines = useCartStore((state) => state.lines);
  const clearCart = useCartStore((state) => state.clear);
  const subtotal = lines.reduce((sum, line) => sum + line.product.retail_price * line.quantity, 0);
  const needsQuote = lines.some((line) => line.product.retail_price <= 0);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [reviewed, setReviewed] = useState(false);
  const [review, setReview] = useState<CheckoutReview | null>(null);
  const [pendingPayload, setPendingPayload] = useState<OrderValidationPayload | null>(null);
  const [orderResult, setOrderResult] = useState<CreateOrderResponse | null>(null);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodOption[]>([]);
  const [copied, setCopied] = useState(false);
  const [validating, setValidating] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading || !user) return;
    const metadataName = user.user_metadata?.full_name;
    const metadataPhone = user.user_metadata?.phone;
    setFullName((current) => current || (typeof metadataName === "string" ? metadataName : ""));
    setPhone((current) => current || (typeof metadataPhone === "string" ? metadataPhone : ""));
    setEmail((current) => current || user.email || "");
  }, [authLoading, user]);

  async function handleReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const fullName = value("full_name");
    const phoneValue = value("phone");
    const emailValue = value("email");
    const addressLine = value("address_line");
    const ward = value("ward");
    const district = value("district");
    const province = value("province");
    const note = value("note");

    setValidationError(null);
    setValidating(true);
    const payload: OrderValidationPayload = {
        items: lines.map(({ product, quantity }) => ({ product_id: product.id, quantity })),
        shipping_address: {
          full_name: fullName,
          phone: phoneValue,
          email: emailValue || null,
          address_line: addressLine,
          ward,
          district,
          province,
        },
        payment_method: paymentMethod,
        note: note || null,
    };

    try {
      await validateOrder(payload);
      setPendingPayload(payload);
      setReview({
        fullName,
        phone: phoneValue,
        email: emailValue,
        address: [addressLine, ward, district, province].filter(Boolean).join(", "),
        note,
        paymentMethod,
      });
      setReviewed(true);
    } catch (error) {
      setValidationError(error instanceof Error ? error.message : "Không thể kiểm tra thông tin checkout.");
    } finally {
      setValidating(false);
    }
  }

  async function handlePlaceOrder() {
    if (!pendingPayload) return;

    setValidationError(null);
    setPlacing(true);
    try {
      const result = await createOrder(pendingPayload);
      setOrderResult(result);
      clearCart();
    } catch (error) {
      setValidationError(error instanceof Error ? error.message : "Không thể tạo đơn hàng.");
    } finally {
      setPlacing(false);
    }
  }

  if (!hydrated) {
    return <div className="mt-7 rounded-2xl border border-[var(--line)] bg-white p-6 text-sm text-[var(--muted)]" role="status" aria-busy="true">Đang tải giỏ hàng…</div>;
  }

  if (orderResult) {
    const selectedPayment = paymentMethods.find((method) => method.value === (review?.paymentMethod ?? "cod"));
    const transferContent = `TT ${orderResult.order_code}`;
    const isManualPayment = review?.paymentMethod === "bank_transfer" || review?.paymentMethod === "momo";
    const CopyIcon = copied ? Check : Copy;

    async function copyTransferContent() {
      try {
        await navigator.clipboard.writeText(transferContent);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } catch {
        setCopied(false);
      }
    }

    return (
      <div className="mt-7 rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8" role="status" aria-live="polite">
        <div className="grid size-12 place-items-center rounded-full bg-emerald-100 text-emerald-700">✓</div>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[var(--forest)]">Đặt hàng thành công</p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight">Cảm ơn bạn đã đặt hàng</h2>
        <p className="mt-3 text-sm leading-6 text-[var(--muted)]">Mã đơn hàng của bạn là <strong className="font-mono text-[var(--ink)]">{orderResult.order_code}</strong>. Cửa hàng sẽ gọi xác nhận trước khi giao.</p>
        <div className="mt-5 grid gap-3 rounded-xl bg-[var(--canvas)] p-4 text-sm sm:grid-cols-3">
          <div><p className="text-xs text-[var(--muted)]">Tạm tính</p><p className="mt-1 font-mono font-bold">{formatVnd(orderResult.subtotal)}</p></div>
          <div><p className="text-xs text-[var(--muted)]">Phí giao hàng</p><p className="mt-1 font-mono font-bold">{formatVnd(orderResult.shipping_fee)}</p></div>
          <div><p className="text-xs text-[var(--muted)]">Tổng cộng</p><p className="mt-1 font-mono font-bold text-[var(--forest)]">{formatVnd(orderResult.total)}</p></div>
        </div>
        <p className="mt-4 rounded-xl border border-[var(--line)] bg-white p-4 text-sm leading-6 text-[var(--muted)]">Phương thức thanh toán: <strong className="text-[var(--ink)]">{paymentLabels[review?.paymentMethod ?? "cod"]}</strong>. Cửa hàng sẽ kiểm tra và xác nhận thủ công trước khi giao.</p>
        {isManualPayment && (
          <section className="mt-4 rounded-2xl border border-[var(--rose)] bg-[var(--rose-soft)] p-4 sm:p-5" aria-label="Hướng dẫn thanh toán thủ công">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--forest)]">Thanh toán thủ công</p>
            <h3 className="mt-2 text-base font-bold">Làm theo hướng dẫn để cửa hàng đối soát nhanh</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{selectedPayment?.paymentInstructions ?? "Cửa hàng sẽ gửi thông tin nhận tiền sau khi tiếp nhận đơn."}</p>
            {selectedPayment?.qrImageUrl && (
              <div className="mt-4 overflow-hidden rounded-xl border border-[var(--line)] bg-white p-3">
                <img src={selectedPayment.qrImageUrl} alt={`Mã QR ${selectedPayment.title}`} className="mx-auto max-h-64 w-full object-contain" />
              </div>
            )}
            {(selectedPayment?.recipientBank || selectedPayment?.recipientName || selectedPayment?.recipientAccount) && (
              <dl className="mt-4 grid gap-3 rounded-xl bg-white p-4 text-sm sm:grid-cols-2">
                {selectedPayment.recipientBank && <div><dt className="text-xs text-[var(--muted)]">Ngân hàng / ví</dt><dd className="mt-1 font-semibold">{selectedPayment.recipientBank}</dd></div>}
                {selectedPayment.recipientName && <div><dt className="text-xs text-[var(--muted)]">Người nhận</dt><dd className="mt-1 font-semibold">{selectedPayment.recipientName}</dd></div>}
                {selectedPayment.recipientAccount && <div><dt className="text-xs text-[var(--muted)]">Tài khoản / số nhận</dt><dd className="mt-1 font-mono font-semibold">{selectedPayment.recipientAccount}</dd></div>}
              </dl>
            )}
            <div className="mt-4 rounded-xl bg-white p-4">
              <p className="text-xs text-[var(--muted)]">Nội dung chuyển khoản</p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <code className="font-mono text-sm font-bold text-[var(--ink)]">{transferContent}</code>
                {review?.paymentMethod === "bank_transfer" && <button type="button" onClick={() => void copyTransferContent()} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--line)] px-3 text-xs font-bold text-[var(--forest)] hover:border-[var(--forest)]"><CopyIcon size={14} aria-hidden="true" />{copied ? "Đã sao chép" : "Sao chép"}</button>}
              </div>
            </div>
            <p className="mt-3 text-xs leading-5 text-[var(--muted)]">Sau khi chuyển, bạn có thể giữ ảnh giao dịch để gửi cho cửa hàng khi được liên hệ. Không chia sẻ mã OTP hoặc mật khẩu.</p>
          </section>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          {user && <Link href={`/don-hang/${orderResult.order_id}`} className="inline-flex min-h-11 items-center rounded-full bg-[var(--action)] px-5 text-sm font-bold text-[var(--on-action)] hover:bg-[var(--action-hover)]">Theo dõi đơn hàng</Link>}
          <Link href="/san-pham" className="inline-flex min-h-11 items-center rounded-full border border-[var(--line)] px-5 text-sm font-bold hover:border-[var(--forest)]">Tiếp tục xem sản phẩm</Link>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mt-7 rounded-2xl border border-dashed border-[var(--line)] bg-white px-6 py-14 text-center">
        <ShoppingBag className="mx-auto text-[var(--forest)]" size={34} aria-hidden="true" />
        <h2 className="mt-4 text-lg font-bold">Giỏ hàng đang trống</h2>
        <p className="mt-2 text-sm text-[var(--muted)]">Thêm sản phẩm vào giỏ trước khi điền thông tin nhận hàng.</p>
        <Link href="/san-pham" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[var(--action)] px-5 text-sm font-bold text-[var(--on-action)] hover:bg-[var(--action-hover)]">Xem sản phẩm</Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleReview} onChange={() => { setReviewed(false); setReview(null); setValidationError(null); }} className="mt-7 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
      <div className="space-y-5">
        <section className="rounded-2xl border border-[var(--line)] bg-white p-5 sm:p-6">
          <h2 className="text-lg font-bold">Thông tin nhận hàng</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">Điền địa chỉ để cửa hàng xác nhận khu vực giao hàng.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-semibold text-[var(--muted)] sm:col-span-2">Họ và tên
              <input className={fieldClass} name="full_name" autoComplete="name" value={fullName} onChange={(event) => setFullName(event.target.value)} required minLength={2} maxLength={120} placeholder="Tên người nhận" />
            </label>
            <label className="text-xs font-semibold text-[var(--muted)]">Số điện thoại
              <input className={fieldClass} name="phone" type="tel" autoComplete="tel" inputMode="tel" value={phone} onChange={(event) => setPhone(event.target.value)} pattern="0[0-9]{9}" required placeholder="0xxxxxxxxx" title="Nhập số điện thoại 10 chữ số bắt đầu bằng 0" />
            </label>
            <label className="text-xs font-semibold text-[var(--muted)]">Email (không bắt buộc)
              <input className={fieldClass} name="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="ban@example.com" />
            </label>
            <label className="text-xs font-semibold text-[var(--muted)] sm:col-span-2">Địa chỉ cụ thể
              <input className={fieldClass} name="address_line" autoComplete="street-address" required minLength={5} maxLength={300} placeholder="Số nhà, tên đường" />
            </label>
            <label className="text-xs font-semibold text-[var(--muted)]">Phường / xã
              <input className={fieldClass} name="ward" required maxLength={120} />
            </label>
            <label className="text-xs font-semibold text-[var(--muted)]">Quận / huyện
              <input className={fieldClass} name="district" required maxLength={120} />
            </label>
            <label className="text-xs font-semibold text-[var(--muted)] sm:col-span-2">Tỉnh / thành phố
              <input className={fieldClass} name="province" autoComplete="address-level1" required maxLength={120} />
            </label>
            <label className="text-xs font-semibold text-[var(--muted)] sm:col-span-2">Ghi chú giao hàng <span className="font-normal">(không bắt buộc)</span>
              <textarea className={`${fieldClass} min-h-24 py-3`} name="note" maxLength={1000} placeholder="Khung giờ nhận hàng hoặc hướng dẫn thêm" />
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-[var(--line)] bg-white p-5 sm:p-6">
          <PaymentMethodSelector value={paymentMethod} onChange={setPaymentMethod} onMethodsChange={setPaymentMethods} />
        </section>
      </div>

      <aside className="rounded-2xl border border-[var(--line)] bg-white p-5 sm:p-6 lg:sticky lg:top-28">
        <h2 className="text-lg font-bold">Đơn hàng của bạn</h2>
        <ul className="mt-4 divide-y divide-[var(--line)]">
          {lines.map(({ product, quantity }) => (
            <li key={product.id} className="flex justify-between gap-4 py-3 text-sm">
              <span className="min-w-0">
                <span className="block font-medium leading-5">{product.name}</span>
                <span className="mt-1 block text-xs text-[var(--muted)]">{quantity} × {product.retail_price > 0 ? formatVnd(product.retail_price) : "Liên hệ báo giá"}</span>
              </span>
              <span className="shrink-0 text-right font-mono text-xs font-semibold">{product.retail_price > 0 ? formatVnd(product.retail_price * quantity) : "Chưa có giá"}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex justify-between gap-3 border-t border-[var(--line)] pt-4 text-sm">
          <span className="text-[var(--muted)]">Tạm tính</span>
          <span className="font-mono font-bold">{formatVnd(subtotal)}</span>
        </div>
        <div className="mt-3 flex justify-between gap-3 text-sm">
          <span className="text-[var(--muted)]">Phí giao hàng</span>
          <span className="text-right text-xs text-[var(--muted)]">Sẽ xác nhận theo khu vực</span>
        </div>
        {needsQuote && <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-950">Có sản phẩm chưa được niêm yết giá. Vui lòng liên hệ cửa hàng để xác nhận trước.</p>}
        {!reviewed ? (
          <>
            {validationError && <p className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-900" role="alert">{validationError} Hãy kiểm tra backend đang chạy ở cổng 8000.</p>}
            <button type="submit" disabled={needsQuote || validating} className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--action)] px-5 text-sm font-bold text-[var(--on-action)] transition hover:bg-[var(--action-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forest)] disabled:cursor-not-allowed disabled:bg-slate-300">
              {validating ? "Đang kiểm tra thông tin..." : "Xem lại thông tin"}
            </button>
          </>
        ) : review && (
          <div className="mt-5 rounded-xl border border-[var(--line)] bg-[var(--canvas)] p-4" aria-live="polite">
            <h3 className="text-sm font-bold">Kiểm tra thông tin</h3>
            <dl className="mt-3 space-y-2 text-xs leading-5">
              <div><dt className="font-semibold text-[var(--muted)]">Người nhận</dt><dd>{review.fullName} · {review.phone}</dd></div>
              {review.email && <div><dt className="font-semibold text-[var(--muted)]">Email</dt><dd>{review.email}</dd></div>}
              <div><dt className="font-semibold text-[var(--muted)]">Địa chỉ</dt><dd>{review.address}</dd></div>
              <div><dt className="font-semibold text-[var(--muted)]">Thanh toán</dt><dd>{paymentLabels[review.paymentMethod]}</dd></div>
              {review.note && <div><dt className="font-semibold text-[var(--muted)]">Ghi chú</dt><dd>{review.note}</dd></div>}
            </dl>
            <p className="mt-3 border-t border-[var(--line)] pt-3 text-xs leading-5 text-amber-900">
              Kiểm tra lại giá và tồn kho lần cuối trước khi gửi đơn. Cửa hàng sẽ xác nhận đơn qua số điện thoại bạn đã cung cấp.
            </p>
            {validationError && <p className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-900" role="alert">{validationError}</p>}
            <button type="button" onClick={() => void handlePlaceOrder()} disabled={placing} className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[var(--action)] px-5 text-sm font-bold text-[var(--on-action)] transition hover:bg-[var(--action-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forest)] disabled:cursor-not-allowed disabled:bg-slate-300">
              {placing ? "Đang tạo đơn hàng..." : "Đặt hàng"}
            </button>
            <button type="button" onClick={() => { setReviewed(false); setReview(null); }} className="mt-3 min-h-10 rounded-full border border-[var(--line)] bg-white px-4 text-xs font-semibold hover:border-[var(--forest)]">
              Chỉnh sửa thông tin
            </button>
          </div>
        )}
        <Link href="/gio-hang" className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 text-sm font-semibold text-[var(--muted)] hover:text-[var(--forest)]">
          <ArrowLeft size={15} aria-hidden="true" /> Quay lại giỏ hàng
        </Link>
      </aside>
    </form>
  );
}
