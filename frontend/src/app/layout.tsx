import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/globals.css";
import { CartHydrator } from "@/components/cart/cart-hydrator";

export const metadata: Metadata = {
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
        <CartHydrator>{children}</CartHydrator>
      </body>
    </html>
  );
}
