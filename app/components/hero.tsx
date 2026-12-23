"use client";
import Image from "next/image";
import { useSyncExternalStore } from "react";
import { useCarousel } from "./use-carousel";
import { menuPath, sectionPath, navText, type Locale } from "../lib/locales";

// The original portrait photographs are meant for narrow displays. On wide
// screens use the genuine horizontal garden photographs, without stretching.
const desktopPhotos = [
  { src: "/bahce4.jpg", width: 1871, height: 840 },
  { src: "/bahce.jpg", width: 1536, height: 1152 },
];
const mobilePhotos = [
  { src: "/bahce3.jpg", width: 924, height: 2048 },
  { src: "/masa.jpg", width: 924, height: 2048 },
  { src: "/balik.jpg", width: 693, height: 1536 },
  { src: "/bahce1.jpg", width: 694, height: 1536 },
  { src: "/teras1.jpg", width: 694, height: 1536 },
];
const mediaQuery = "(min-width: 768px)";
function subscribeToViewport(callback: () => void) {
  const query = window.matchMedia(mediaQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
function isWideViewport() { return window.matchMedia(mediaQuery).matches; }
function serverViewport() { return true; }

export default function Hero({ locale = "tr" }: { locale?: Locale }) {
  const t = navText[locale];
  const wide = useSyncExternalStore(subscribeToViewport, isWideViewport, serverViewport);
  const photos = wide ? desktopPhotos : mobilePhotos;
  const c = useCarousel(photos.length, 5000);
  // On rotation or resize a mobile index may exceed the desktop photo count.
  const active = c.index % photos.length;

  return <section className="relative min-h-[65svh] md:min-h-[72svh] overflow-hidden flex items-center justify-center text-center touch-pan-y bg-[#071826]" onFocusCapture={c.handlers.onFocusCapture} onBlurCapture={c.handlers.onBlurCapture} onTouchStart={c.handlers.onTouchStart} onTouchEnd={c.handlers.onTouchEnd} onTouchCancel={c.handlers.onTouchCancel}>
    <div className="absolute inset-0" aria-hidden="true">
      {photos.map((photo, i) => <div key={photo.src} className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 motion-reduce:transition-none ${i === active ? "opacity-100" : "opacity-0"}`}>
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
    <div className="absolute bottom-4 left-0 right-0 z-20 flex items-center justify-center gap-1 text-white">
      {photos.map((photo,i) => <button type="button" key={photo.src} aria-label={t.photo + " " + (i+1)} aria-pressed={active===i} onClick={()=>c.setIndex(i)} className="p-2"><span className={`block rounded-full h-2.5 transition-all ${active===i ? "w-7 bg-white" : "w-2.5 bg-white/50"}`}/></button>)}
      <button type="button" onClick={c.toggle} aria-label={c.playing?t.pause:t.play} className="ml-1 w-8 h-8 rounded-full bg-black/40 text-sm">{c.playing ? "Ⅱ" : "▶"}</button>
    </div>
  </section>;
}
