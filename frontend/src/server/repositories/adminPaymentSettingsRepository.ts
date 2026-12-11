import { createClient } from "@/lib/supabase/server";

export type AdminPaymentMethod = {
  code: "momo" | "bank_transfer" | "cod";
  display_name: string;
  description: string;
  is_enabled: boolean;
  is_public: boolean;
  sort_order: number;
  payment_instructions: string;
  recipient_bank: string | null;
  recipient_name: string | null;
  recipient_account: string | null;
  qr_image_url: string | null;
};

export async function getAdminPaymentSettings() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("payment_method_settings")
    .select("code, display_name, description, is_enabled, is_public, sort_order, payment_instructions, recipient_bank, recipient_name, recipient_account, qr_image_url")
    .order("sort_order");

  if (error) return { methods: [] as AdminPaymentMethod[], error: error.message };

  return {
    methods: (data ?? []).map((method) => ({
      code: method.code as AdminPaymentMethod["code"],
      display_name: method.display_name,
      description: method.description,
      is_enabled: method.is_enabled,
      is_public: method.is_public,
      sort_order: method.sort_order,
      payment_instructions: method.payment_instructions ?? "",
      recipient_bank: method.recipient_bank ?? null,
      recipient_name: method.recipient_name ?? null,
      recipient_account: method.recipient_account ?? null,
      qr_image_url: method.qr_image_url ?? null,
    })) as AdminPaymentMethod[],
    error: null,
  };
}
