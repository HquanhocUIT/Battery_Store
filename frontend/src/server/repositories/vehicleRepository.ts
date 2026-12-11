import { getSupabaseEnvironment } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import type { VehicleMakeOption } from "@/types/vehicle";

export async function getVehicleSearchOptions() {
  const empty = { makes: [] as VehicleMakeOption[] };
  if (!getSupabaseEnvironment()) return empty;

  const supabase = await createClient();
  const { data, error } = await supabase.from("vehicle_makes").select("id, name").eq("is_active", true).order("name");
  return error ? empty : { makes: data as VehicleMakeOption[] };
}
