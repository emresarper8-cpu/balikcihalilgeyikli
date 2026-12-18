import { createClient } from "@supabase/supabase-js";
import { CATALOG, categoryColumns, productColumns, toMenu, type Category, type Product } from "./menu-data";
export async function loadPublicMenu(english: boolean) {
  if (process.env.MENU_DATABASE_ENABLED !== "true") return null;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Menü bağlantısı yapılandırılmadı.");
  const client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  });
  const [cats, items] = await Promise.all([
    client.from("menu_categories").select(categoryColumns).eq("catalog_version", CATALOG).eq("active", true).order("sort_order").order("id"),
    client.from("menu_items").select(productColumns).eq("catalog_version", CATALOG).eq("active", true).order("sort_order").order("id"),
  ]);
  if (cats.error || items.error) throw new Error("Menü şu anda yüklenemedi.");
  return toMenu(cats.data as unknown as Category[], items.data as unknown as Product[], english);
}
