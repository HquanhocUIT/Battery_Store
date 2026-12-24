import { CheckoutForm } from "@/components/checkout/checkout-form";
import { redirect } from "next/navigation";
import { storefrontConfig } from "@/lib/storefront-config";

export default function CheckoutPage() {
  if (!storefrontConfig.onlineOrderingEnabled) redirect("/lien-he");

  return (
    <div className="page-wrap py-12 sm:py-16">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--forest)]">Thanh toán</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Thông tin đặt hàng</h1>
      <CheckoutForm />
    </div>
  );
}
