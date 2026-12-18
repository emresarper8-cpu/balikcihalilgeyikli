-- Balıkçı Halil — güncel site menüsü. Tek işlem, eski kayıtlar korunur.
-- Supabase SQL Editor / Primary Database üzerinde çalıştırın.
begin;

alter table public.menu_categories add column if not exists catalog_version integer not null default 0;
alter table public.menu_items
  add column if not exists catalog_version integer not null default 0,
  add column if not exists name_tr_display_en text,
  add column if not exists portion_tr text,
  add column if not exists portion_en text,
  add column if not exists calories_tr text,
  add column if not exists calories_en text,
  add column if not exists allergens_tr text[],
  add column if not exists allergens_en text[];

-- Yönetici üyeliği yalnızca Supabase yönetiminden verilir.
alter table public.menu_admins enable row level security;
alter table public.menu_categories enable row level security;
alter table public.menu_items enable row level security;

create or replace function public.is_menu_admin()
returns boolean language sql stable security definer set search_path = ''
as $$ select exists(select 1 from public.menu_admins where user_id = (select auth.uid())); $$;
revoke all on function public.is_menu_admin() from public;
grant execute on function public.is_menu_admin() to anon, authenticated;

revoke insert, update, delete, truncate on public.menu_admins from anon, authenticated, public;
grant select on public.menu_categories, public.menu_items to anon, authenticated;
grant insert, update on public.menu_categories, public.menu_items to authenticated;
revoke insert, update, delete, truncate on public.menu_categories, public.menu_items from anon, public;

-- Eski politikalar kalsa bile yönetici dışındaki yazma işlemleri geçemez.
do $policies$
declare t text;
begin
  foreach t in array array['menu_categories','menu_items'] loop
    execute format('drop policy if exists bh_admin_read on public.%I', t);
    execute format('create policy bh_admin_read on public.%I for select to authenticated using ((select public.is_menu_admin()))', t);
    execute format('drop policy if exists bh_active_read on public.%I', t);
    execute format('create policy bh_active_read on public.%I for select to anon, authenticated using (active is true)', t);
    execute format('drop policy if exists bh_read_limit on public.%I', t);
    execute format('create policy bh_read_limit on public.%I as restrictive for select to anon, authenticated using (active is true or (select public.is_menu_admin()))', t);
    execute format('drop policy if exists bh_admin_insert on public.%I', t);
    execute format('create policy bh_admin_insert on public.%I for insert to authenticated with check ((select public.is_menu_admin()))', t);
    execute format('drop policy if exists bh_insert_limit on public.%I', t);
    execute format('create policy bh_insert_limit on public.%I as restrictive for insert to anon, authenticated with check ((select public.is_menu_admin()))', t);
    execute format('drop policy if exists bh_admin_update on public.%I', t);
    execute format('create policy bh_admin_update on public.%I for update to authenticated using ((select public.is_menu_admin())) with check ((select public.is_menu_admin()))', t);
    execute format('drop policy if exists bh_update_limit on public.%I', t);
    execute format('create policy bh_update_limit on public.%I as restrictive for update to anon, authenticated using ((select public.is_menu_admin())) with check ((select public.is_menu_admin()))', t);
    execute format('drop policy if exists bh_delete_limit on public.%I', t);
    execute format('create policy bh_delete_limit on public.%I as restrictive for delete to anon, authenticated using ((select public.is_menu_admin()))', t);
  end loop;
end; $policies$;

-- Yeni fotoğraflar için sadece yetkili yönetici yükleyebilir.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('bh-menu-photos','bh-menu-photos',true,5242880,array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
drop policy if exists bh_photo_insert on storage.objects;
create policy bh_photo_insert on storage.objects for insert to authenticated
with check (bucket_id = 'bh-menu-photos' and (select public.is_menu_admin()));
drop policy if exists bh_photo_insert_limit on storage.objects;
create policy bh_photo_insert_limit on storage.objects as restrictive for insert to anon, authenticated
with check (bucket_id <> 'bh-menu-photos' or (select public.is_menu_admin()));
drop policy if exists bh_photo_update_limit on storage.objects;
create policy bh_photo_update_limit on storage.objects as restrictive for update to anon, authenticated
using (bucket_id <> 'bh-menu-photos' or (select public.is_menu_admin()))
with check (bucket_id <> 'bh-menu-photos' or (select public.is_menu_admin()));
drop policy if exists bh_photo_delete_limit on storage.objects;
create policy bh_photo_delete_limit on storage.objects as restrictive for delete to anon, authenticated
using (bucket_id <> 'bh-menu-photos' or (select public.is_menu_admin()));

-- Güncel ZIP'teki 7 kategori ve 35 ürün. Var olan satırlar değiştirilmez.
-- Kurulum daha önce yapıldıysa yeni değişiklikleri ezmemek için veri aktarımı durur.
do $seed$
begin
  if exists (select 1 from public.menu_categories where catalog_version = 1)
    or exists (select 1 from public.menu_items where catalog_version = 1) then
    raise notice 'Güncel katalog zaten mevcut, ilk veriler tekrar yazılmadı.';
    return;
  end if;
  insert into public.menu_categories (id, name_tr, name_en, sort_order, active, catalog_version) values
  ('b4100000-0000-4000-8000-000000000001', '🍳 Tava', '🍳 Pan Fried Fish', 1, true, 1),
  ('b4100000-0000-4000-8000-000000000002', '🦐 Ara Sıcak', '🦐 Hot Starters', 2, true, 1),
  ('b4100000-0000-4000-8000-000000000003', '🥪 Ekmek Arası', '🥪 Fish Sandwiches', 3, true, 1),
  ('b4100000-0000-4000-8000-000000000004', '🥗 Salatalar', '🥗 Salads', 4, true, 1),
  ('b4100000-0000-4000-8000-000000000005', '🔥 Izgara', '🔥 Grilled Fish', 5, true, 1),
  ('b4100000-0000-4000-8000-000000000006', '🥗 Mezeler', '🥗 Aegean Meze', 6, true, 1),
  ('b4100000-0000-4000-8000-000000000007', '🥤 İçecekler', '🥤 Drinks', 7, true, 1);
  insert into public.menu_items (id, category_id, name_tr, name_en, name_tr_display_en, description_tr, description_en, price, price_label, image_url, sort_order, active, catalog_version, portion_tr, portion_en, calories_tr, calories_en, allergens_tr, allergens_en) values
  ('b4100000-0000-4000-8001-000000000001', 'b4100000-0000-4000-8000-000000000001', 'Sardalya', 'Sardines', 'Sardalya', NULL, 'Aegean''s traditional fish delicacy', 300, NULL, '/menu/sardalye.jpg.png', 1, true, 1, '250 g, kılçıksız', '250 g, boneless', '600–800 kcal', '600–800 kcal', ARRAY['Balık', 'Gluten', 'Yumurta']::text[], ARRAY['Fish', 'Gluten', 'Egg']::text[]),
  ('b4100000-0000-4000-8001-000000000002', 'b4100000-0000-4000-8000-000000000001', 'İstavrit', 'Horse Mackerel', 'İstavrit', NULL, 'Freshly prepared and pan-fried', 350, NULL, NULL, 2, true, 1, '400 g, çiğ, kılçıklı, unlu', '400 g, with bones', '500–700 kcal', NULL, ARRAY['Balık', 'Gluten']::text[], ARRAY['Fish', 'Gluten']::text[]),
  ('b4100000-0000-4000-8001-000000000003', 'b4100000-0000-4000-8000-000000000001', 'Mezgit', 'Whiting', 'Mezgit', NULL, 'Crispy golden fried whiting', 450, NULL, NULL, 3, true, 1, '200 g, kılçıksız, özel soslu', '200 g, boneless', '350–500 kcal', NULL, ARRAY['Balık', 'Gluten', 'Yumurta']::text[], ARRAY['Fish', 'Gluten', 'Egg']::text[]),
  ('b4100000-0000-4000-8001-000000000004', 'b4100000-0000-4000-8000-000000000001', 'Dil Balığı', 'Sole', 'Dil balığı', NULL, 'Delicately prepared fried sole', 400, NULL, '/menu/dil.jpg.png', 4, true, 1, '200 g, kılçıksız, özel soslu', '200 g', '350–500 kcal', NULL, ARRAY['Balık', 'Gluten', 'Yumurta']::text[], ARRAY['Fish', 'Gluten', 'Egg']::text[]),
  ('b4100000-0000-4000-8001-000000000005', 'b4100000-0000-4000-8000-000000000001', 'Mercan', 'Red Porgy', 'Mercan', NULL, 'Fresh seasonal fish', 450, NULL, NULL, 5, true, 1, '400 g, çiğ, kılçıklı, unlu', '400 g, with bones', '450–650 kcal', NULL, ARRAY['Balık', 'Gluten']::text[], ARRAY['Fish', 'Gluten']::text[]),
  ('b4100000-0000-4000-8001-000000000006', 'b4100000-0000-4000-8000-000000000001', 'Hamsi', 'Anchovies', 'Hamsi', NULL, 'Traditional crispy fried anchovies', 400, NULL, '/menu/hamsi.jpg.png', 6, true, 1, '350–400 g, çiğ, temizlenmemiş, kılçıklı, unlu', '350–400 g', '500–700 kcal', NULL, ARRAY['Balık', 'Gluten']::text[], ARRAY['Fish', 'Gluten']::text[]),
  ('b4100000-0000-4000-8001-000000000007', 'b4100000-0000-4000-8000-000000000001', 'Palamut', 'Bonito', 'Palamut', NULL, 'Freshly prepared bonito', 300, NULL, '/menu/palamut.jpg.png', 7, true, 1, '250 g, kılçıklı, unlu', '250 g', '400–550 kcal', NULL, ARRAY['Balık', 'Gluten']::text[], ARRAY['Fish', 'Gluten']::text[]),
  ('b4100000-0000-4000-8001-000000000008', 'b4100000-0000-4000-8000-000000000001', 'Köfte', 'Turkish Meatballs', 'Köfte', NULL, 'Traditional Turkish-style meatballs', 500, NULL, NULL, 8, true, 1, '200 g, çiğ ağırlık, yağsız tavada', '200 g raw weight', 'Yaklaşık 450 kcal', NULL, ARRAY['Gluten']::text[], ARRAY['Gluten']::text[]),
  ('b4100000-0000-4000-8001-000000000009', 'b4100000-0000-4000-8000-000000000001', 'Midye Tava', 'Fried Mussels', 'Midye Tava', NULL, 'Golden fried mussels', 350, NULL, '/menu/midye-tava.jpg.png', 9, true, 1, '5 şiş, toplam 15 adet', '15 pieces', 'Yaklaşık 525 kcal', NULL, ARRAY['Yumuşakçalar', 'Gluten', 'Yumurta']::text[], ARRAY['Molluscs', 'Gluten', 'Egg']::text[]),
  ('b4100000-0000-4000-8001-000000000101', 'b4100000-0000-4000-8000-000000000002', 'Kalamar', 'Calamari', 'Kalamar', NULL, 'Served with homemade special tarator sauce', 700, NULL, '/menu/kalamar.jpg.png', 1, true, 1, '200 g, özel marine, unlu kızartma', '200 g', 'Tahmini hesaplanacak', NULL, ARRAY['Yumuşakçalar', 'Gluten']::text[], ARRAY['Molluscs', 'Gluten']::text[]),
  ('b4100000-0000-4000-8001-000000000102', 'b4100000-0000-4000-8000-000000000002', 'Patates Cips', 'French Fries', 'Patates Cips', NULL, 'Freshly fried crispy potatoes', 200, NULL, '/menu/patates.jpg.png', 2, true, 1, '2 orta boy patates', '2 medium potatoes', 'Tahmini hesaplanacak', NULL, NULL, NULL),
  ('b4100000-0000-4000-8001-000000000201', 'b4100000-0000-4000-8000-000000000003', 'Sardalya', 'Sardine Sandwich', 'Sardalya Ekmek', NULL, 'Served with rocket and onion', 200, NULL, '/menu/sardalya-ekmek.jpg.png', 1, true, 1, '11–12 adet, yarım somun, roka ve soğan', '11–12 fish, half loaf', NULL, NULL, ARRAY['Balık', 'Gluten', 'Yumurta']::text[], ARRAY['Fish', 'Gluten']::text[]),
  ('b4100000-0000-4000-8001-000000000202', 'b4100000-0000-4000-8000-000000000003', 'Mezgit', 'Whiting Sandwich', 'Mezgit Ekmek', NULL, 'Served with rocket and onion', 300, NULL, NULL, 2, true, 1, '100 g balık, yarım somun, roka ve soğan', '100 g fish, half loaf', NULL, NULL, ARRAY['Balık', 'Gluten', 'Yumurta']::text[], ARRAY['Fish', 'Gluten']::text[]),
  ('b4100000-0000-4000-8001-000000000203', 'b4100000-0000-4000-8000-000000000003', 'Dil Balığı', 'Sole Sandwich', 'Dil Balığı Ekmek', NULL, 'Served with rocket and onion', 300, NULL, NULL, 3, true, 1, '100 g balık, yarım somun, roka ve soğan', '100 g fish, half loaf', NULL, NULL, ARRAY['Balık', 'Gluten', 'Yumurta']::text[], ARRAY['Fish', 'Gluten']::text[]),
  ('b4100000-0000-4000-8001-000000000301', 'b4100000-0000-4000-8000-000000000004', 'Çoban Salatası', 'Turkish Shepherd''s Salad', 'Çoban Salatası', NULL, 'Fresh seasonal vegetables with olive oil', 200, '200–300₺', '/menu/salata.jpg.png', 1, true, 1, 'Yaklaşık 100 g, zeytinyağlı', 'Approx. 100 g', NULL, NULL, NULL, NULL),
  ('b4100000-0000-4000-8001-000000000302', 'b4100000-0000-4000-8000-000000000004', 'Yeşil Salata', 'Green Salad', 'Yeşil Salata', NULL, 'Fresh greens with olive oil', 200, '200–300₺', '/menu/salata.jpg.png', 2, true, 1, 'Yaklaşık 100 g, zeytinyağlı', 'Approx. 100 g', NULL, NULL, NULL, NULL),
  ('b4100000-0000-4000-8001-000000000401', 'b4100000-0000-4000-8000-000000000005', 'Sardalya', 'Grilled Sardines', 'Izgara Sardalya', NULL, 'Fresh sardines grilled over charcoal', 350, NULL, '/menu/izgara-sardalya.jpg.png', 1, true, 1, '350–400 g, bütün, yağ eklenmeden', '350–400 g', NULL, NULL, ARRAY['Balık']::text[], ARRAY['Fish']::text[]),
  ('b4100000-0000-4000-8001-000000000402', 'b4100000-0000-4000-8000-000000000005', 'Çipura', 'Grilled Sea Bream', 'Izgara Çipura', NULL, 'Daily fresh sea bream grilled over charcoal', 500, NULL, '/menu/çipura.jpg.png', 2, true, 1, '400–450 g, bütün, yağ eklenmeden', '400–450 g', NULL, NULL, ARRAY['Balık']::text[], ARRAY['Fish']::text[]),
  ('b4100000-0000-4000-8001-000000000403', 'b4100000-0000-4000-8000-000000000005', 'Levrek', 'Grilled Sea Bass', 'Izgara Levrek', NULL, 'Fresh sea bass grilled over charcoal', 600, NULL, NULL, 3, true, 1, '400–450 g, bütün, yağ eklenmeden', '400–450 g', NULL, NULL, ARRAY['Balık']::text[], ARRAY['Fish']::text[]),
  ('b4100000-0000-4000-8001-000000000404', 'b4100000-0000-4000-8000-000000000005', 'Palamut', 'Grilled Bonito', 'Izgara Palamut', NULL, 'Fresh bonito grilled over charcoal', 400, NULL, '/menu/palamut.jpg.png', 4, true, 1, 'Günlük değişken, bütün, yağ eklenmeden', 'Whole fish', NULL, NULL, ARRAY['Balık']::text[], ARRAY['Fish']::text[]),
  ('b4100000-0000-4000-8001-000000000501', 'b4100000-0000-4000-8000-000000000006', 'Ahtapot', 'Octopus Salad', 'Ahtapot Salatası', NULL, 'With a special olive oil dressing', 550, NULL, '/menu/ahtapot-marin.jpg.png', 1, true, 1, 'Yaklaşık 100 g', 'Approx. 100 g', NULL, NULL, ARRAY['Yumuşakçalar']::text[], ARRAY['Molluscs']::text[]),
  ('b4100000-0000-4000-8001-000000000502', 'b4100000-0000-4000-8000-000000000006', 'Karides', 'Shrimp', 'Karides', NULL, 'Fresh daily shrimp', 500, NULL, '/menu/karides.jpg.png', 2, true, 1, 'Yaklaşık 100 g', 'Approx. 100 g', NULL, NULL, ARRAY['Kabuklular']::text[], ARRAY['Crustaceans']::text[]),
  ('b4100000-0000-4000-8001-000000000503', 'b4100000-0000-4000-8000-000000000006', 'Lakerda', 'Lakerda', 'Lakerda', NULL, 'Prepared using traditional methods', 450, NULL, '/menu/lakerda.jpg.png', 3, true, 1, 'Yaklaşık 100 g', 'Approx. 100 g', NULL, NULL, ARRAY['Balık']::text[], ARRAY['Fish']::text[]),
  ('b4100000-0000-4000-8001-000000000504', 'b4100000-0000-4000-8000-000000000006', 'Levrek Marin', 'Marinated Sea Bass', 'Levrek Marin', NULL, 'Traditional marinated sea bass', 550, NULL, '/menu/levrek-marin.jpg.png', 4, true, 1, 'Yaklaşık 100 g', 'Approx. 100 g', NULL, NULL, ARRAY['Balık']::text[], ARRAY['Fish']::text[]),
  ('b4100000-0000-4000-8001-000000000505', 'b4100000-0000-4000-8000-000000000006', 'Hamsi Marin', 'Marinated Anchovies', 'Hamsi Marin', NULL, 'Fresh marinated anchovies', 200, NULL, '/menu/hamsi-marin.jpg.png', 5, true, 1, 'Yaklaşık 100 g', 'Approx. 100 g', NULL, NULL, ARRAY['Balık']::text[], ARRAY['Fish']::text[]),
  ('b4100000-0000-4000-8001-000000000506', 'b4100000-0000-4000-8000-000000000006', 'Sardalya Marin', 'Marinated Sardines', 'Sardalya Marin', NULL, 'Aegean-style marinated sardines', 300, NULL, '/menu/sardalye-marin.jpg.png', 6, true, 1, 'Yaklaşık 100 g', 'Approx. 100 g', NULL, NULL, ARRAY['Balık']::text[], ARRAY['Fish']::text[]),
  ('b4100000-0000-4000-8001-000000000507', 'b4100000-0000-4000-8000-000000000006', 'Deniz Börülcesi', 'Sea Fennel', 'Deniz Börülcesi', NULL, 'Aegean sea fennel with olive oil', 200, NULL, '/menu/deniz-borulcesi.jpg.png', 7, true, 1, 'Yaklaşık 100 g', 'Approx. 100 g', NULL, NULL, NULL, NULL),
  ('b4100000-0000-4000-8001-000000000508', 'b4100000-0000-4000-8000-000000000006', 'Yoğurtlu', 'Yogurt Meze', 'Yoğurtlu', NULL, 'Traditional yogurt-based meze', 200, NULL, '/menu/yogurtlu.jpg.png', 8, true, 1, 'Yaklaşık 100 g', 'Approx. 100 g', NULL, NULL, ARRAY['Süt']::text[], ARRAY['Milk']::text[]),
  ('b4100000-0000-4000-8001-000000000601', 'b4100000-0000-4000-8000-000000000007', 'Kutu Meşrubatlar', 'Canned Soft Drinks', 'Kutu Meşrubat', NULL, 'Chilled canned drinks', 70, NULL, '/menu/kutu-meşrubatlar.jpg.png', 1, true, 1, '330 ml kutu', '330 ml', 'Yaklaşık 140 kcal', NULL, NULL, NULL),
  ('b4100000-0000-4000-8001-000000000602', 'b4100000-0000-4000-8000-000000000007', 'Limonata', 'Homemade Lemonade', 'Limonata', NULL, 'Refreshing homemade lemonade', 70, NULL, '/menu/limonata.jpg.png', 2, true, 1, '330 ml', '330 ml', 'Yaklaşık 130–160 kcal', NULL, NULL, NULL),
  ('b4100000-0000-4000-8001-000000000603', 'b4100000-0000-4000-8000-000000000007', 'Şalgam Suyu', 'Turkish Turnip Juice', 'Şalgam Suyu', NULL, 'Traditional Turkish turnip juice', 65, NULL, '/menu/şalgam-suyu.jpg.png', 3, true, 1, '300 ml · Acılı veya tatlı', '300 ml', 'Yaklaşık 20–30 kcal', NULL, NULL, NULL),
  ('b4100000-0000-4000-8001-000000000604', 'b4100000-0000-4000-8000-000000000007', 'Turşu Suyu', 'Pickle Juice', 'Turşu Suyu', NULL, 'Traditional pickle juice', 70, NULL, '/menu/turşu suyu.jpg.png', 4, true, 1, '330 ml', '250 ml', 'Yaklaşık 5–15 kcal', NULL, NULL, NULL),
  ('b4100000-0000-4000-8001-000000000605', 'b4100000-0000-4000-8000-000000000007', 'Su', 'Water', 'Su', NULL, 'Bottled drinking water', 20, NULL, '/menu/su.jpg.png', 5, true, 1, '500 ml', '500 ml', '0 kcal', NULL, NULL, NULL),
  ('b4100000-0000-4000-8001-000000000606', 'b4100000-0000-4000-8000-000000000007', 'Soda', 'Mineral Water', 'Soda', NULL, 'Sparkling mineral water', 40, NULL, '/menu/soda.jpg.png', 6, true, 1, '200 ml', '200 ml', '0 kcal', NULL, NULL, NULL),
  ('b4100000-0000-4000-8001-000000000607', 'b4100000-0000-4000-8000-000000000007', 'Şişe Meşrubat', 'Bottled Soft Drinks', 'Şişe Meşrubat', NULL, 'Chilled bottled drinks', 60, NULL, '/menu/şişe-meşrubat.jpg.png', 7, true, 1, '250 ml', '250 ml', 'Yaklaşık 105 kcal', NULL, NULL, NULL);
end; $seed$;
commit;

select 'Güncel kategoriler' as kayit, count(*) from public.menu_categories where catalog_version = 1
union all
select 'Güncel ürünler', count(*) from public.menu_items where catalog_version = 1;
