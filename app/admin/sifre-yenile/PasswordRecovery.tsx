"use client";
import { createClient, type Session, type SupabaseClient } from "@supabase/supabase-js";
import { useEffect, useRef, useState, type FormEvent } from "react";

const field = "mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-[#08253f] focus:border-cyan-600 outline-none";
const button = "w-full rounded-xl bg-[#08253f] px-4 py-3 font-semibold text-white disabled:opacity-50";

export default function PasswordRecovery() {
  const client = useRef<SupabaseClient | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [ready,setReady] = useState(false);
  const [available,setAvailable] = useState(false);
  const [busy,setBusy] = useState(false);
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [repeat,setRepeat] = useState("");
  const [error,setError] = useState("");
  const [notice,setNotice] = useState("");
  const [done,setDone] = useState(false);

  useEffect(()=>{
    let active = true;
    let unsubscribe: (() => void) | undefined;
    const timer = window.setTimeout(()=>{
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
      if (!url || !key) {setError("Supabase bağlantısı yapılandırılmadı.");setReady(true);return;}
      const hash = new URLSearchParams(window.location.hash.slice(1));
      const query = new URLSearchParams(window.location.search);
      const linkError = Boolean(hash.get("error") || hash.get("error_code") || query.get("error") || query.get("error_code"));
      if (linkError) setError("Bu şifre yenileme bağlantısı geçersiz veya süresi dolmuş. Yeni bağlantı iste.");
      try {
        const supabase = createClient(url,key);
        client.current = supabase;
        setAvailable(true);
        const {data:sub} = supabase.auth.onAuthStateChange((event,next) => {
          if (!active) return;
          if (event === "PASSWORD_RECOVERY" && next) {
            setError("");setNotice("");setSession(next);setReady(true);
          } else if (event === "SIGNED_OUT") {
            setSession(null);setReady(true);
          } else if (!linkError) {
            setSession(next);setReady(true);
          }
        });
        unsubscribe = () => sub.subscription.unsubscribe();
        void supabase.auth.getSession().then(({data,error})=>{
          if(!active)return;
          if(error) setError("Oturum doğrulanamadı. Yeni şifre yenileme bağlantısı iste.");
          else if(!linkError) setSession(data.session);
          setReady(true);
        }).catch(()=>{if(active){setError("Oturum kontrol edilemedi.");setReady(true);}});
      } catch {
        setAvailable(false);setError("Supabase bağlantısı açılamadı.");setReady(true);
      }
    },0);
    return ()=>{active=false;window.clearTimeout(timer);unsubscribe?.();client.current=null;};
  },[]);

  async function requestLink(e:FormEvent) {
    e.preventDefault();if(!client.current||busy)return;
    setBusy(true);setError("");setNotice("");
    try {
      const {error} = await client.current.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin+"/admin/sifre-yenile"});
      if(error) throw error;
      setNotice("Bu e-posta kayıtlıysa şifre yenileme bağlantısı gönderildi. Gelen kutunu ve spam klasörünü kontrol et. Yalnızca son bağlantıyı kullan.");
    } catch {
      setError("Bağlantı gönderilemedi. Biraz bekledikten sonra tekrar dene.");
    } finally {setBusy(false);}
  }

  async function changePassword(e:FormEvent) {
    e.preventDefault();if(!client.current||!session||busy)return;
    setError("");setNotice("");
    if(password.length<12){setError("En az 12 karakterli bir şifre belirle.");return;}
    if(password!==repeat){setError("Şifreler eşleşmiyor.");return;}
    setBusy(true);
    try {
      const {error} = await client.current.auth.updateUser({password});
      if(error) throw error;
      setPassword("");setRepeat("");setDone(true);
      const result = await client.current.auth.signOut({scope:"local"});
      if(result.error) setNotice("Şifre değişti ancak oturum kapatılamadı. Admin panelinden çıkış yapıp tekrar giriş yap.");
      else setNotice("Şifren değiştirildi. Yeni şifrenle yönetici paneline giriş yapabilirsin.");
    } catch {
      setError("Şifre değiştirilemedi. Güçlü ve farklı bir şifre dene; bağlantı geçersizse yeni bağlantı iste.");
    } finally {setBusy(false);}
  }

  return <main className="min-h-screen bg-[#f3f6f8] text-[#08253f]">
    <header className="bg-[#061a2e] px-5 py-5 text-white"><div className="mx-auto max-w-6xl font-bold text-lg">Balıkçı <span className="text-cyan-400">Halil</span> · Yönetim</div></header>
    <section className="mx-auto max-w-md p-4 sm:mt-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <h1 className="text-2xl font-bold">Şifre yenile</h1>
        {error&&<p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
        {notice&&<p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">{notice}</p>}
        {!ready?<p>Bağlantı kontrol ediliyor…</p>:done?null:session?
         <form className="space-y-4" onSubmit={changePassword}>
           <p className="text-sm text-slate-600">{session.user.email}</p>
           <label className="block text-sm font-semibold">Yeni şifre<input className={field} type="password" autoComplete="new-password" minLength={12} required value={password} onChange={e=>setPassword(e.target.value)}/></label>
           <label className="block text-sm font-semibold">Yeni şifre tekrar<input className={field} type="password" autoComplete="new-password" minLength={12} required value={repeat} onChange={e=>setRepeat(e.target.value)}/></label>
           <button className={button} disabled={busy}>{busy?"Kaydediliyor…":"Yeni şifreyi kaydet"}</button>
         </form>:
         <form className="space-y-4" onSubmit={requestLink}>
           <label className="block text-sm font-semibold">Yönetici e-postası<input className={field} type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label>
           <button className={button} disabled={busy||!available}>{busy?"Gönderiliyor…":"Şifre yenileme bağlantısı gönder"}</button>
         </form>}
        <a className="block text-sm font-semibold text-center text-cyan-800" href="/admin">← Yönetici girişine dön</a>
      </div>
    </section>
  </main>;
}
