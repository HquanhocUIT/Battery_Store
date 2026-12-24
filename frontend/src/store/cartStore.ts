"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Product } from "@/types/product";
import { storefrontConfig } from "@/lib/storefront-config";

export interface CartLine {
  product: Product;
  quantity: number;
}

interface CartState {
  lines: CartLine[];
  add: (product: Product) => void;
  setQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (product) =>
        set((state) => {
          if (!storefrontConfig.onlineOrderingEnabled || !product.in_stock || product.retail_price <= 0) return state;
          const existing = state.lines.find((line) => line.product.id === product.id);
          if (!existing) return { lines: [...state.lines, { product, quantity: 1 }] };
          return {
            lines: state.lines.map((line) =>
              line.product.id === product.id
                ? { ...line, product, quantity: Math.min(line.quantity + 1, 99) }
                : line
            ),
          };
        }),
      setQuantity: (productId, quantity) =>
        set((state) => ({
          lines: state.lines
            .map((line) =>
              line.product.id === productId
                ? { ...line, quantity: Math.max(1, Math.min(quantity, 99)) }
                : line
            ),
        })),
      remove: (productId) =>
        set((state) => ({ lines: state.lines.filter((line) => line.product.id !== productId) })),
      clear: () => set({ lines: [] }),
    }),
    {
      name: "battery-shop-cart",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);
