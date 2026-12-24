import { redirect } from "next/navigation";
import CartPageContent from "@/components/cart/cart-page-content";
import { storefrontConfig } from "@/lib/storefront-config";

export default function CartPage() {
  if (!storefrontConfig.onlineOrderingEnabled) redirect("/san-pham");

  return <CartPageContent />;
}
