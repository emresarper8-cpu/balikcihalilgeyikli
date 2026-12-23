"use client";
import Image from "next/image";
import { useState } from "react";
import { heroPhotos as photos } from "../lib/gallery-photos";
import { useCarousel } from "./use-carousel";
import { menuPath, sectionPath, navText, type Locale } from "../lib/locales";

export default function Hero({ locale = "tr" }: { locale?: Locale }) {
  const t = navText[locale];
  const c = useCarousel(photos.length, 5000);
  const active = c.index;
  // Keep loaded photos mounted for cross-fades, and mount only the current
  // image and its neighbours until the visitor reaches the other slides.
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set());
  const previous = (active + photos.length - 1) % photos.length;
  const next = (active + 1) % photos.length;
  const shouldMount = (i: number) => loaded.has(i) || i === active || i === previous || i === next;
  const rememberLoaded = (i: number) => setLoaded(current => current.has(i) ? current : new Set([...current, i]));

  return <section className="relative min-h-[65svh] md:min-h-[72svh] overflow-hidden flex items-center justify-center text-center touch-pan-y bg-[#071826]" onFocusCapture={c.handlers.onFocusCapture} onBlurCapture={c.handlers.onBlurCapture} onTouchStart={c.handlers.onTouchStart} onTouchEnd={c.handlers.onTouchEnd} onTouchCancel={c.handlers.onTouchCancel}>
    <div className="absolute inset-0" aria-hidden="true">
      {photos.map((photo, i) => shouldMount(i) && <div key={photo.src} className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 motion-reduce:transition-none ${i === active ? "opacity-100" : "opacity-0"}`}>
        {/* The soft extension fills any empty space without cropping the main photo. */}
        <Image src={photo.src} alt="" fill sizes="100vw" className="object-cover scale-110 blur-2xl opacity-75" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Image
            src={photo.src}
            alt=""
            width={photo.width}
            height={photo.height}
            sizes="100vw"
            preload={i === 0}
            onLoad={() => rememberLoaded(i)}
            className="block h-auto w-auto max-h-full max-w-full object-contain"
            style={{
              maskImage: "linear-gradient(to right, transparent, black 4%, black 96%, transparent), linear-gradient(to bottom, transparent, black 3%, black 97%, transparent)",
              maskComposite: "intersect",
            }}
          />
        </div>
      </div>)}
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,.34)_0%,transparent_77%)]" />
    </div>
    <div className="relative z-10 px-5 pt-10 pb-20 md:py-20">
      <p className="text-yellow-300 tracking-[6px] md:tracking-[8px] text-base font-semibold">SINCE 1999</p>
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mt-5 drop-shadow-xl text-white leading-tight">Balıkçı <span className="text-cyan-400">Halil</span><br/>Geyikli</h1>
      <h2 className="text-xl sm:text-2xl md:text-4xl text-cyan-300 font-bold mt-4 drop-shadow-md">{t.subtitle}</h2>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <a href={menuPath(locale)} className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 md:px-8 md:py-4 rounded-full text-base md:text-lg font-bold text-white transition">🍽️ {t.digital}</a>
        <a href={sectionPath(locale, "gallery")} className="border-2 border-white hover:bg-white hover:text-black px-6 py-3 md:px-8 md:py-4 rounded-full text-base md:text-lg font-bold text-white transition">📸 {t.viewGallery}</a>
      </div>
    </div>
    <div className="absolute bottom-4 left-0 right-0 z-20 flex items-center justify-center gap-2 text-white">
      <button type="button" onClick={() => c.move(-1)} aria-label={t.previous} className="w-9 h-9 rounded-full bg-black/45 text-xl hover:bg-black/65">‹</button>
      <div className="hidden md:flex items-center gap-0.5">
        {photos.map((photo,i) => <button type="button" key={photo.src} aria-label={t.photo + " " + (i+1)} aria-pressed={active===i} onClick={()=>c.setIndex(i)} className="p-2"><span className={`block rounded-full h-2.5 transition-all ${active===i ? "w-7 bg-white" : "w-2.5 bg-white/50"}`}/></button>)}
      </div>
      <span className="md:hidden font-semibold tabular-nums text-sm rounded-full bg-black/45 px-4 py-2" aria-label={t.photo + " " + (active+1) + " / " + photos.length}>{active+1} / {photos.length}</span>
      <button type="button" onClick={() => c.move(1)} aria-label={t.next} className="w-9 h-9 rounded-full bg-black/45 text-xl hover:bg-black/65">›</button>
      <button type="button" onClick={c.toggle} aria-label={c.playing?t.pause:t.play} className="ml-1 w-9 h-9 rounded-full bg-black/45 text-sm">{c.playing ? "Ⅱ" : "▶"}</button>
    </div>
  </section>;
}
