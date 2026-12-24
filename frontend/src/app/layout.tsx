import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/globals.css";
import { CartHydrator } from "@/components/cart/cart-hydrator";
import { storefrontConfig } from "@/lib/storefront-config";

export const metadata: Metadata = {
  metadataBase: new URL("https://acquythanhtuan.com.vn"),
  title: {
    default: "Ắc Quy Thanh Tuấn | Ắc quy chính hãng",
    template: "%s | Ắc Quy Thanh Tuấn",
  },
  description:
    "Tìm ắc quy phù hợp cho ô tô và xe máy. Thông số rõ ràng, bảo hành minh bạch, hỗ trợ tư vấn chọn đúng bình.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="vi">
      <body>
        {storefrontConfig.onlineOrderingEnabled ? <CartHydrator>{children}</CartHydrator> : children}
      </body>
    </html>
  );
}
