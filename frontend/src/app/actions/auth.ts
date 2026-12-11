"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { getSupabaseEnvironment } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

const signInSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

const signUpSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  phone: z.string().trim().max(30),
  email: z.email(),
  password: z.string().min(8).max(128),
});

function field(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function safeInternalRedirect(value: string, fallback: string) {
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return fallback;
  return value;
}

export async function signIn(formData: FormData) {
  const email = field(formData, "email");
  const password = field(formData, "password");
  const adminLogin = field(formData, "adminLogin") === "true";
  const destination = adminLogin
    ? "/admin"
    : safeInternalRedirect(field(formData, "redirectTo"), "/tai-khoan");
  const signInPage = (error: string) => adminLogin
    ? `/admin/dang-nhap?error=${error}`
    : `/dang-nhap?error=${error}&next=${encodeURIComponent(destination)}`;

  if (!signInSchema.safeParse({ email, password }).success) {
    redirect(signInPage("missing"));
  }
  if (!getSupabaseEnvironment()) {
    redirect(signInPage("configuration"));
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    redirect(signInPage("invalid"));
  }

  if (adminLogin) {
    const { data: claims } = await supabase.auth.getClaims();
    const userId = typeof claims?.claims?.sub === "string" ? claims.claims.sub : null;
    const { data: profile } = userId
      ? await supabase.from("profiles").select("role").eq("id", userId).maybeSingle()
      : { data: null };

    if (profile?.role !== "admin") {
      await supabase.auth.signOut();
      redirect("/admin/dang-nhap?error=not-admin");
    }
    redirect("/admin");
  }

  redirect(destination);
}

export async function signUp(formData: FormData) {
  const input = {
    fullName: field(formData, "fullName"),
    phone: field(formData, "phone"),
    email: field(formData, "email"),
    password: field(formData, "password"),
  };

  const parsed = signUpSchema.safeParse(input);
  if (!parsed.success) {
    redirect("/dang-ky?error=invalid");
  }
  if (!getSupabaseEnvironment()) redirect("/dang-ky?error=configuration");

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: {
        full_name: parsed.data.fullName,
        phone: parsed.data.phone || null,
      },
    },
  });

  if (error) redirect("/dang-ky?error=failed");
  redirect("/dang-ky?registered=1");
}
