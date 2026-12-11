"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useCartStore } from "@/hooks/useCart";

const CartHydrationContext = createContext(false);

export function useCartHydrated() {
  return useContext(CartHydrationContext);
}

export function CartHydrator({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    const unsubscribe = useCartStore.persist.onFinishHydration(() => {
      if (active) setHydrated(true);
    });

    if (useCartStore.persist.hasHydrated()) {
      setHydrated(true);
    } else {
      void Promise.resolve(useCartStore.persist.rehydrate()).then(() => {
        if (active) setHydrated(true);
      }).catch(() => {
        if (active) setHydrated(true);
      });
    }

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  return <CartHydrationContext.Provider value={hydrated}>{children}</CartHydrationContext.Provider>;
}
