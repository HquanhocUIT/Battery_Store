"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabaseEnvironment } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/client";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!getSupabaseEnvironment()) {
      setLoading(false);
      return;
    }

    const supabase = createClient();
    let active = true;
    let authEventSeen = false;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      authEventSeen = true;
      setUser(session?.user ?? null);
      setLoading(false);
    });

    void supabase.auth.getUser().then(({ data: authData, error }) => {
      if (!active) return;
      if (!authEventSeen) setUser(error ? null : authData.user);
      setLoading(false);
    }).catch(() => {
      if (!active) return;
      if (!authEventSeen) setUser(null);
      setLoading(false);
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  return { user, loading };
}
