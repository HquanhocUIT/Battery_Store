import { getSupabaseEnvironment } from "@/lib/supabase/env";

export function getPublicProductImageUrl(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  if (path.startsWith("/")) return path;
  const environment = getSupabaseEnvironment();
  if (!environment) return null;

  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  return `${environment.url}/storage/v1/object/public/product-images/${encodedPath}`;
}
