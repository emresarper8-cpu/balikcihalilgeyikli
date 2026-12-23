"use client";
import Image from "next/image";
import { useCarousel } from "./use-carousel";
import { menuPath, sectionPath, navText, type Locale } from "../lib/locales";
const photos = ["/bahce.jpg", "/masa.jpg", "/balik.jpg", "/teras.jpg", "/bahce3.jpg"];
export default function Hero({ locale = "tr" }: { locale?: Locale }) {
  const t = navText[locale];
  const c = useCarousel(photos.length, 5000);
  return <section className="relative min-h-[65svh] md:min-h-[72svh] overflow-hidden flex items-center justify-center text-center touch-pan-y" onFocusCapture={c.handlers.onFocusCapture} onBlurCapture={c.handlers.onBlurCapture} onTouchStart={c.handlers.onTouchStart} onTouchEnd={c.handlers.onTouchEnd} onTouchCancel={c.handlers.onTouchCancel}>
    <div className="absolute inset-0" aria-hidden="true">
      {photos.map((src, i) => <div key={src} className={`absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${i === c.index ? "opacity-100" : "opacity-0"}`}>
        <Image src={src} alt="" fill sizes="100vw" className="object-cover object-center" preload={i === 0} />
      </div>)}
      <div className="absolute inset-0 bg-black/65" />
    </div>
    <div className="relative z-10 px-5 pt-10 pb-20 md:py-20">
      <p className="text-yellow-300 tracking-[6px] md:tracking-[8px] text-base font-semibold">SINCE 1999</p>
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mt-5 drop-shadow-xl text-white leading-tight">Balıkçı <span className="text-cyan-400">Halil</span><br/>Geyikli</h1>
      <h2 className="text-xl sm:text-2xl md:text-4xl text-cyan-300 font-bold mt-4">{t.subtitle}</h2>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <a href={menuPath(locale)} className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 md:px-8 md:py-4 rounded-full text-base md:text-lg font-bold text-white transition">🍽️ {t.digital}</a>
        <a href={sectionPath(locale, "gallery")} className="border-2 border-white hover:bg-white hover:text-black px-6 py-3 md:px-8 md:py-4 rounded-full text-base md:text-lg font-bold text-white transition">📸 {t.viewGallery}</a>
      </div>
    </div>
    <div className="absolute bottom-4 left-0 right-0 z-20 flex items-center justify-center gap-1 text-white">
      {photos.map((src,i) => <button type="button" key={src} aria-label={t.photo + " " + (i+1)} aria-pressed={c.index===i} onClick={()=>c.setIndex(i)} className="p-2"><span className={`block rounded-full h-2.5 transition-all ${c.index===i ? "w-7 bg-white" : "w-2.5 bg-white/50"}`}/></button>)}
      <button type="button" onClick={c.toggle} aria-label={c.playing?t.pause:t.play} className="ml-1 w-8 h-8 rounded-full bg-black/40 text-sm">{c.playing ? "Ⅱ" : "▶"}</button>
    </div>
  </section>;
}
