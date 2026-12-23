"use client";

import { createClient, type Session } from "@supabase/supabase-js";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { CATALOG, PHOTO_BUCKET, categoryColumns, productColumns, priceText, safeImage, type Category, type Product } from "../lib/menu-data";
import photoPaths from "./photo-paths.json";

const field = "w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[#08253f] outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100";
const primary = "rounded-lg bg-[#08253f] px-4 py-3 font-semibold text-white disabled:opacity-50";
const secondary = "rounded-lg border border-slate-200 bg-white px-4 py-2.5 font-semibold text-[#08253f] disabled:opacity-50";
const blankProduct = (category_id = ""): Omit<Product, "id"> => ({
  category_id, name_tr: "", name_en: "", name_tr_display_en: "",
  description_tr: "", description_en: "", price: 0, price_updated_at: null, price_label: null,
  image_url: null, sort_order: 0, active: true, catalog_version: CATALOG,
  portion_tr: "", portion_en: "", calories_tr: "", calories_en: "", allergens_tr: [], allergens_en: [],
});
type ProductForm = Omit<Product, "id"> & {id?: string};
type CategoryForm = Omit<Category, "id"> & {id?: string};
const blankCategory = (): CategoryForm => ({ name_tr: "", name_en: "", sort_order: 0, active: true, catalog_version: CATALOG });

function TextField({label, value, change, required = false, multiline = false}: {label: string; value: string | null; change: (v: string) => void; required?: boolean; multiline?: boolean}) {
  return <label className="block min-w-0 text-sm font-semibold text-slate-700">{label}
    {multiline ? <textarea className={field + " mt-1"} rows={2} required={required} value={value ?? ""} onChange={e => change(e.target.value)} /> : <input className={field + " mt-1"} required={required} value={value ?? ""} onChange={e => change(e.target.value)} />}
  </label>;
}
function Thumb({src, alt}: {src?: string | null; alt: string}) {
  const image = safeImage(src);
  // eslint-disable-next-line @next/next/no-img-element
  return image ? <img src={image} alt={alt} className="h-14 w-14 shrink-0 rounded-lg border border-slate-100 object-contain bg-white" /> : <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs text-slate-500">Fotoğraf<br/>yok</span>;
}

export default function MenuAdmin({enabled}: {enabled: boolean}) {
  const [client] = useState(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) return null;
    try { return createClient(url, key); } catch { return null; }
  });
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [checkedUid, setCheckedUid] = useState<string | undefined>();
  const [status, setStatus] = useState<"loading" | "ready" | "denied" | "error">("loading");
  const [cats, setCats] = useState<Category[]>([]);
  const [items, setItems] = useState<Product[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState<"products" | "categories">("products");
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<ProductForm | null>(null);
  const [editingCategory, setEditingCategory] = useState<CategoryForm | null>(null);
  const [upload, setUpload] = useState<File | null>(null);
  const [price, setPrice] = useState("");
  const [range, setRange] = useState("");
  const [allergensTr, setAllergensTr] = useState("");
  const [allergensEn, setAllergensEn] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!client) return;
    let live = true;
    const {data: listener} = client.auth.onAuthStateChange((_event, next) => {
      if (live) setSession(next);
    });
    return () => { live = false; listener.subscription.unsubscribe(); };
  }, [client]);

  const load = useCallback(async () => {
    if (!client) throw new Error("Supabase bağlantısı yok.");
    const auth = await client.rpc("is_menu_admin");
    if (auth.error) throw auth.error;
    if (auth.data !== true) return false;
    const [c, p] = await Promise.all([
      client.from("menu_categories").select(categoryColumns).eq("catalog_version", CATALOG).order("sort_order").order("id"),
      client.from("menu_items").select(productColumns).eq("catalog_version", CATALOG).order("sort_order").order("id"),
    ]);
    if (c.error) throw c.error;
    if (p.error) throw p.error;
    setCats(c.data as unknown as Category[]);
    setItems(p.data as unknown as Product[]);
    return true;
  }, [client]);

  const uid = session?.user.id;
  useEffect(() => {
    if (!uid) return;
    let live = true;
    const timer = window.setTimeout(async () => {
      setStatus("loading"); setError("");
      try {
        const allowed = await load();
        if (live) { setCheckedUid(uid); setStatus(allowed ? "ready" : "denied"); }
      } catch (e) {
        if (live) { setCheckedUid(uid); setError(message(e)); setStatus("error"); }
      }
    }, 0);
    return () => { live = false; window.clearTimeout(timer); };
  }, [uid, load]);

  function message(e: unknown) {
    if (e && typeof e === "object" && "message" in e) return String(e.message);
    return "İşlem tamamlanamadı. Tekrar dene.";
  }
  async function login(e: FormEvent) {
    e.preventDefault(); if (!client || busy) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const {error} = await client.auth.signInWithPassword({email: email.trim(), password});
      if (error) throw error;
      setPassword(""); setStatus("loading");
    } catch { setError("Giriş yapılamadı. E-posta ve şifreni kontrol et."); }
    finally { setBusy(false); }
  }
  async function logout() {
    if (!client || busy) return;
    setBusy(true);
    try {
      const {error} = await client.auth.signOut();
      if (error) throw error;
      setSession(null); setCheckedUid(undefined); setStatus("loading"); setCats([]); setItems([]); setEditing(null); setEditingCategory(null); setNotice(""); setError("");
    } catch (e) { setError(message(e)); }
    finally { setBusy(false); }
  }
  function openProduct(p?: Product) {
    const row = p ? {...p} : blankProduct(filter || cats[0]?.id || "");
    setEditing(row); setEditingCategory(null); setUpload(null);
    setPrice(String(row.price)); setRange(row.price_label || "");
    setAllergensTr(row.allergens_tr?.join(", ") || ""); setAllergensEn(row.allergens_en?.join(", ") || "");
    setError(""); setNotice("");
  }
  async function saveProduct(e: FormEvent) {
    e.preventDefault(); if (!client || !editing || busy || status !== "ready") return;
    setBusy(true); setError(""); setNotice("");
    try {
      const amount = Number(price.replace(",", "."));
      if (!price.trim() || !Number.isFinite(amount) || amount < 0 || amount > 99999999 || !editing.name_tr.trim() || !editing.name_en?.trim() || !cats.some(c => c.id === editing.category_id)) throw new Error("Ürün adlarını, kategoriyi ve geçerli fiyatı gir.");
      if (range.trim() && !/^\d+(?:[.,]\d{1,2})?\s*[–-]\s*\d+(?:[.,]\d{1,2})?\s*₺?$/.test(range.trim())) throw new Error("Fiyat aralığını 200–300 şeklinde gir veya boş bırak.");
      const numbers = range.trim().replace("₺","").split(/[–-]/).map(x => Number(x.trim().replace(",", ".")));
      if (range.trim() && (numbers[0] !== amount || numbers[1] < numbers[0] || numbers[1] > 99999999)) throw new Error("Fiyat aralığının ilk değeri fiyatla aynı, ikinci değeri daha büyük olmalı.");
      let image = editing.image_url;
      if (upload) {
        const ext: Record<string,string> = {"image/jpeg":"jpg", "image/png":"png", "image/webp":"webp"};
        if (!ext[upload.type] || upload.size > 5*1024*1024) throw new Error("JPG, PNG veya WEBP ve en fazla 5 MB fotoğraf seç.");
        const path = crypto.randomUUID() + "." + ext[upload.type];
        const result = await client.storage.from(PHOTO_BUCKET).upload(path, upload, {contentType: upload.type, upsert: false});
        if (result.error) throw result.error;
        image = client.storage.from(PHOTO_BUCKET).getPublicUrl(path).data.publicUrl;
      }
      if (image && !safeImage(image)) throw new Error("Geçersiz fotoğraf yolu.");
      const {id, ...values} = editing;
      const payload = {...values, name_tr: values.name_tr.trim(), name_en: values.name_en?.trim(), price: amount, price_label: range.trim() ? range.trim().replace(/₺$/, "").trim()+"₺" : null, image_url: image || null, allergens_tr: allergensTr.split(",").map(x=>x.trim()).filter(Boolean), allergens_en: allergensEn.split(",").map(x=>x.trim()).filter(Boolean), catalog_version: CATALOG, updated_at: new Date().toISOString()};
      const result = id ? await client.from("menu_items").update(payload).eq("id",id).eq("catalog_version",CATALOG).select("id").single() : await client.from("menu_items").insert(payload).select("id").single();
      if (result.error) throw result.error;
      setEditing(null); setUpload(null); setNotice("Ürün kaydedildi.");
      if (!await load()) setStatus("denied");
    } catch (e) { setError(message(e)); }
    finally { setBusy(false); }
  }
  async function saveCategory(e: FormEvent) {
    e.preventDefault(); if (!client || !editingCategory || busy || status !== "ready") return;
    setBusy(true); setError(""); setNotice("");
    try {
      const {id, ...values} = editingCategory;
      if (!values.name_tr.trim() || !values.name_en?.trim()) throw new Error("İki dilde kategori adı gerekli.");
      const payload = {...values, name_tr:values.name_tr.trim(), name_en:values.name_en.trim(), catalog_version: CATALOG};
      const result = id ? await client.from("menu_categories").update(payload).eq("id",id).eq("catalog_version",CATALOG).select("id").single() : await client.from("menu_categories").insert(payload).select("id").single();
      if (result.error) throw result.error;
      setEditingCategory(null); setNotice("Kategori kaydedildi.");
      if (!await load()) setStatus("denied");
    } catch (e) { setError(message(e)); }
    finally { setBusy(false); }
  }

  const visible = items.filter(p => (!filter || p.category_id === filter) && [p.name_tr,p.name_en].some(v => v?.toLocaleLowerCase("tr-TR").includes(search.toLocaleLowerCase("tr-TR").trim())));
  return <main className="min-h-screen bg-[#f3f6f8] text-[#08253f]">
    <header className="bg-[#061a2e] px-4 py-4 text-white sm:px-8"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3"><span className="font-bold text-lg">Balıkçı <span className="text-cyan-400">Halil</span> · Yönetim</span><div className="flex items-center gap-3 text-sm"><a href="/menu" target="_blank" rel="noreferrer">Menüyü aç ↗</a>{session && <button className="rounded-lg border border-white/30 px-3 py-2" disabled={busy} onClick={logout}>Çıkış</button>}</div></div></header>
    <div className="mx-auto max-w-6xl p-4 sm:p-8">
      {error && <div role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</div>}
      {notice && <div role="status" className="mb-4 rounded-lg bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{notice}</div>}
      {!client ? <div className="rounded-xl bg-white p-6">Supabase bağlantı ayarları eksik. .env.local dosyasını kontrol et.</div> : session === undefined ? <p>Oturum kontrol ediliyor…</p> : !session ? <form onSubmit={login} className="mx-auto mt-10 max-w-md space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Yönetici girişi</h1>
        <label className="block font-semibold text-sm">E-posta<input type="email" autoComplete="username" className={field+" mt-1"} value={email} onChange={e=>setEmail(e.target.value)} required /></label>
        <label className="block font-semibold text-sm">Şifre<input type="password" autoComplete="current-password" className={field+" mt-1"} value={password} onChange={e=>setPassword(e.target.value)} required /></label>
        <button className={primary+" w-full"} disabled={busy}>{busy?"Giriş yapılıyor…":"Giriş yap"}</button>
        <a className="block text-center text-sm font-semibold text-cyan-800" href="/admin/sifre-yenile">Şifremi unuttum</a>
      </form> : (checkedUid !== uid || status !== "ready") ? <div className="rounded-xl bg-white p-6">{checkedUid !== uid || status === "loading" ? "Yönetici yetkisi kontrol ediliyor…" : status === "denied" ? "Bu hesabın menü yönetim yetkisi yok." : "Menü verileri yüklenemedi. Kurulum SQL dosyasının çalıştırıldığını kontrol et."}</div> : <>
        <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-bold sm:text-3xl">Menü Yönetimi</h1><button className={primary} disabled={busy || (tab==="products" && !cats.length)} onClick={()=>tab==="products"?openProduct(): (setEditingCategory(blankCategory()),setEditing(null),setError(""),setNotice(""))}>{tab==="products"?"+ Ürün Ekle":"+ Kategori Ekle"}</button></div>
        {!enabled && <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">Deneme modu: müşteri menüsü henüz veritabanına bağlı değil. Kurulum tamamlanınca MENU_DATABASE_ENABLED etkinleştirilecek.</p>}
        <nav className="my-5 flex gap-2" aria-label="Yönetim bölümleri">{(["products","categories"] as const).map(t=><button key={t} aria-pressed={tab===t} disabled={busy} className={tab===t?primary:secondary} onClick={()=>{setTab(t);setEditing(null);setEditingCategory(null);setError("");setNotice("");}}>{t==="products"?"Ürünler":"Kategoriler"}</button>)}</nav>
        {editing && <form onSubmit={saveProduct} className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
          <h2 className="mb-4 text-xl font-bold">{editing.id ? "Ürünü düzenle" : "Yeni ürün"}</h2>
          <fieldset disabled={busy} className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">Kategori<select className={field+" mt-1"} value={editing.category_id} onChange={e=>setEditing({...editing,category_id:e.target.value})} required><option value="">Seç</option>{cats.map(c=><option key={c.id} value={c.id}>{c.name_tr}</option>)}</select></label>
            <label className="text-sm font-semibold">Sıra<input className={field+" mt-1"} type="number" min="0" step="1" value={editing.sort_order??0} onChange={e=>setEditing({...editing,sort_order:Number(e.target.value)})}/></label>
            <TextField label="Ürün adı (TR)" required value={editing.name_tr} change={v=>setEditing({...editing,name_tr:v})}/>
            <TextField label="Ürün adı (EN)" required value={editing.name_en} change={v=>setEditing({...editing,name_en:v})}/>
            <TextField label="İngilizce menüdeki Türkçe alt başlık (isteğe bağlı)" value={editing.name_tr_display_en} change={v=>setEditing({...editing,name_tr_display_en:v})}/>
            <label className="text-sm font-semibold">Fiyat (₺)<input className={field+" mt-1"} inputMode="decimal" value={price} onChange={e=>setPrice(e.target.value)} required/></label>
            <TextField label="Fiyat aralığı (isteğe bağlı, ör. 200–300)" value={range} change={setRange}/>
            <label className="text-sm font-semibold">
              Fiyat güncelleme tarihi
              <input
                type="date"
                className={field+" mt-1"}
                value={editing.price_updated_at ? new Date(editing.price_updated_at).toLocaleDateString("sv-SE", {timeZone:"Europe/Istanbul"}) : ""}
                onChange={e=>setEditing({...editing,price_updated_at:e.target.value ? e.target.value+"T12:00:00+03:00" : null})}
              />
              <span className="mt-1 block text-xs font-normal text-slate-500">
                Fiyat değiştiğinde otomatik güncellenir.
              </span>
            </label>
            <label className="flex items-center gap-2 py-2 font-semibold"><input type="checkbox" checked={editing.active===true} onChange={e=>setEditing({...editing,active:e.target.checked})}/> Menüde göster</label>
            <TextField label="Açıklama (TR)" multiline value={editing.description_tr} change={v=>setEditing({...editing,description_tr:v})}/>
            <TextField label="Açıklama (EN)" multiline value={editing.description_en} change={v=>setEditing({...editing,description_en:v})}/>
            <TextField label="Porsiyon (TR)" value={editing.portion_tr} change={v=>setEditing({...editing,portion_tr:v})}/>
            <TextField label="Porsiyon (EN)" value={editing.portion_en} change={v=>setEditing({...editing,portion_en:v})}/>
            <TextField label="Enerji bilgisi (TR)" value={editing.calories_tr} change={v=>setEditing({...editing,calories_tr:v})}/>
            <TextField label="Enerji bilgisi (EN)" value={editing.calories_en} change={v=>setEditing({...editing,calories_en:v})}/>
            <TextField label="Alerjenler (TR, virgülle ayır)" value={allergensTr} change={setAllergensTr}/>
            <TextField label="Alerjenler (EN, virgülle ayır)" value={allergensEn} change={setAllergensEn}/>
            <div className="space-y-2 sm:col-span-2"><div className="flex items-center gap-3"><Thumb src={editing.image_url} alt={editing.name_tr}/><span className="font-semibold">Ürün fotoğrafı</span><button type="button" className={secondary} onClick={()=>{setEditing({...editing,image_url:null});setUpload(null);}}>Kaldır</button></div>
            <label className="block text-sm font-semibold">Mevcut fotoğraflar<select className={field+" mt-1"} value={photoPaths.includes(editing.image_url||"")?editing.image_url||"":""} onChange={e=>{if(e.target.value){setEditing({...editing,image_url:e.target.value});setUpload(null);}}}><option value="">Fotoğraf seç</option>{photoPaths.map(p=><option key={p} value={p}>{decodeURIComponent(p.split("/").pop()||p)}</option>)}</select></label>
            <label className="block text-sm font-semibold">Yeni fotoğraf yükle (en fazla 5 MB)<input type="file" accept="image/jpeg,image/png,image/webp" className={field+" mt-1"} onChange={e=>setUpload(e.target.files?.[0]||null)}/></label>
            {upload && <p className="text-sm">Yüklenecek: {upload.name}</p>}</div>
          </fieldset><div className="mt-5 flex flex-wrap gap-2"><button className={primary} disabled={busy}>{busy?"Kaydediliyor…":"Kaydet"}</button><button type="button" className={secondary} disabled={busy} onClick={()=>{setEditing(null);setUpload(null);}}>Vazgeç</button></div>
        </form>}
        {editingCategory && <form onSubmit={saveCategory} className="mb-5 rounded-2xl border border-slate-200 bg-white p-5"><h2 className="mb-4 text-xl font-bold">Kategori düzenle</h2><fieldset disabled={busy} className="grid gap-4 sm:grid-cols-2">
          <TextField label="Kategori adı (TR)" required value={editingCategory.name_tr} change={v=>setEditingCategory({...editingCategory,name_tr:v})}/>
          <TextField label="Kategori adı (EN)" required value={editingCategory.name_en} change={v=>setEditingCategory({...editingCategory,name_en:v})}/>
          <label className="text-sm font-semibold">Sıra<input className={field+" mt-1"} type="number" min="0" step="1" value={editingCategory.sort_order??0} onChange={e=>setEditingCategory({...editingCategory,sort_order:Number(e.target.value)})}/></label>
          <label className="flex items-center gap-2 font-semibold"><input type="checkbox" checked={editingCategory.active===true} onChange={e=>setEditingCategory({...editingCategory,active:e.target.checked})}/> Menüde göster</label>
          </fieldset><div className="mt-5 flex gap-2"><button className={primary} disabled={busy}>Kaydet</button><button type="button" className={secondary} disabled={busy} onClick={()=>setEditingCategory(null)}>Vazgeç</button></div></form>}
        {tab==="products" ? <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-bold">Ürünler <span className="ml-1 text-sm font-normal text-slate-500">{visible.length}</span></h2><input aria-label="Ürün ara" className={field+" sm:max-w-xs"} placeholder="Ürün ara" value={search} onChange={e=>setSearch(e.target.value)}/></div>
          <div className="my-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">{[{id:"",name_tr:"Tümü"},...cats].map(c=><button key={c.id} className={(filter===c.id?primary:secondary)+" !py-2 text-sm"} aria-pressed={filter===c.id} onClick={()=>setFilter(c.id)}>{c.name_tr}</button>)}</div>
          {!visible.length && <p className="py-5 text-center text-slate-500">Ürün bulunamadı.</p>}
          <div className="space-y-2">{visible.map(p=><div key={p.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-slate-200 p-3 sm:grid-cols-[auto_minmax(0,1.5fr)_minmax(0,1fr)_auto_auto_auto]"><Thumb src={p.image_url} alt={p.name_tr}/><div className="min-w-0"><div className="font-bold break-words">{p.name_tr}</div><div className="text-xs text-slate-500 break-words">{p.name_en}</div></div><div className="hidden text-sm text-slate-500 sm:block">{cats.find(c=>c.id===p.category_id)?.name_tr}</div><div className="font-bold whitespace-nowrap text-sm sm:text-base">{priceText(p)}</div><span className={p.active?"text-emerald-700 text-xs font-semibold":"text-slate-500 text-xs"}>{p.active?"Aktif":"Pasif"}</span><button className={secondary+" col-span-2 text-sm sm:col-span-1"} disabled={busy} onClick={()=>{openProduct(p);window.scrollTo({top:0,behavior:"smooth"});}}>Düzenle</button></div>)}</div>
        </section> : <section className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6"><h2 className="mb-3 text-lg font-bold">Kategoriler</h2>{cats.map(c=><div key={c.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 p-3"><div className="min-w-0 flex-1"><div className="font-bold">{c.name_tr}</div><div className="text-xs text-slate-500">{c.name_en} · Sıra: {c.sort_order}</div></div><span className={c.active?"text-sm text-emerald-700":"text-sm text-slate-500"}>{c.active?"Aktif":"Pasif"}</span><button className={secondary} disabled={busy} onClick={()=>{setEditingCategory({...c});setEditing(null);setError("");setNotice("");window.scrollTo({top:0,behavior:"smooth"});}}>Düzenle</button></div>)}</section>}
      </>}
    </div>
  </main>;
}
