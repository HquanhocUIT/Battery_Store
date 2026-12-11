"use client";

import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseEnvironment } from "./env";

export function createClient() {
  const environment = getSupabaseEnvironment();
  if (!environment) {
    throw new Error("Thiếu cấu hình Supabase. Hãy điền các biến NEXT_PUBLIC_SUPABASE_*.");
  }

  return createBrowserClient(environment.url, environment.publishableKey);
}
