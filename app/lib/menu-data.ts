export type Category = {
  id: string; name_tr: string; name_en: string | null;
  sort_order: number | null; active: boolean | null; catalog_version: number;
};
export type Product = {
  id: string; category_id: string; name_tr: string; name_en: string | null;
  name_tr_display_en: string | null; description_tr: string | null; description_en: string | null;
  price: number; price_updated_at: string | null; price_label: string | null; image_url: string | null;
  sort_order: number | null; active: boolean | null; catalog_version: number;
  portion_tr: string | null; portion_en: string | null;
  calories_tr: string | null; calories_en: string | null;
  allergens_tr: string[] | null; allergens_en: string[] | null;
};
export const CATALOG = 1;
export const PHOTO_BUCKET = "bh-menu-photos";
export const categoryColumns = "id,name_tr,name_en,sort_order,active,catalog_version";
export const productColumns = "id,category_id,name_tr,name_en,name_tr_display_en,description_tr,description_en,price,price_updated_at,price_label,image_url,sort_order,active,catalog_version,portion_tr,portion_en,calories_tr,calories_en,allergens_tr,allergens_en";
export function priceText(item: Pick<Product, "price" | "price_label">) {
  return item.price_label || Number(item.price).toLocaleString("tr-TR", {maximumFractionDigits: 2}) + "₺";
}
export function safeImage(value: string | null | undefined): string | undefined {
  if (!value) return;
  if (value.startsWith("/menu/") && !value.includes("..") && !value.includes("\\")) return value;
  try {
    const u = new URL(value);
    const project = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL || "https://invalid.invalid");
    if (u.protocol === "https:" && u.origin === project.origin && u.pathname.startsWith("/storage/v1/object/public/" + PHOTO_BUCKET + "/")) return value;
  } catch { /* invalid path */ }
}
export function toMenu(categories: Category[], products: Product[], english: boolean) {
  return categories.filter(c => c.active === true).map(c => ({
    title: english ? c.name_en || c.name_tr : c.name_tr,
    items: products.filter(p => p.category_id === c.id && p.active === true).map(p => ({
      name: english ? p.name_en || p.name_tr : p.name_tr,
      turkish: p.name_tr_display_en && p.name_tr_display_en.length <= 90 ? p.name_tr_display_en : p.name_tr,
      desc: (english ? p.description_en || p.description_tr : p.description_tr) || "",
      price: priceText(p), priceUpdatedAt: p.price_updated_at || undefined,
      portion: (english ? p.portion_en || p.portion_tr : p.portion_tr) || undefined,
      calories: (english ? p.calories_en || p.calories_tr : p.calories_tr) || undefined,
      allergens: (english ? (p.allergens_en?.length ? p.allergens_en : p.allergens_tr) : p.allergens_tr) || undefined,
      image: safeImage(p.image_url),
    })),
  }));
}

