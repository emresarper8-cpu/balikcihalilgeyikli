"use client";
import { useState } from "react";
import Image from "next/image";
import LanguageLinks from "./language-links";
import { homePath, menuPath, guidePath, sectionPath, navText, type Locale } from "../lib/locales";

export default function Navbar({ locale = "tr" }: { locale?: Locale }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = navText[locale];
  const links = [[t.home, homePath(locale)], [t.menu, menuPath(locale)], [t.gallery, sectionPath(locale, "gallery")], [t.about, sectionPath(locale, "about")], [t.explore, guidePath(locale)], [t.reviews, sectionPath(locale, "reviews")], [t.contact, sectionPath(locale, "contact")]];
  return <nav className="sticky top-0 z-50 w-full bg-gradient-to-r from-[#061a2e]/95 via-[#0b3552]/95 to-[#061a2e]/95 backdrop-blur-md border-b border-cyan-400/30 shadow-xl">
    <div className="max-w-[1500px] mx-auto px-3 md:px-6 py-2 flex items-center justify-between gap-2">
      <a href={homePath(locale)} className="shrink-0 rounded-xl bg-white/95 p-1.5 shadow-lg">
        <Image src="/logo.jpg" alt="Balıkçı Halil Geyikli" width={96} height={64} className="h-11 sm:h-14 w-auto max-w-[100px] object-contain" />
      </a>
      <div className="hidden xl:flex flex-wrap items-center justify-center gap-1 text-white font-semibold text-sm">
        {links.map(([label, href]) => <a key={href} href={href} className="rounded-full px-3 py-2 hover:bg-white/10 transition whitespace-nowrap">{label}</a>)}
      </div>
      <div className="flex items-center gap-2">
        <LanguageLinks locale={locale} />
        <a href="tel:+905433450017" className="hidden sm:block bg-cyan-500 hover:bg-cyan-400 px-4 py-2 rounded-full font-bold text-white">{t.call}</a>
        <button type="button" onClick={() => setMenuOpen(v=>!v)} className="xl:hidden rounded-lg p-2 text-2xl leading-none text-white" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? t.close : t.open}>{menuOpen ? "×" : "☰"}</button>
      </div>
    </div>
    <div className="xl:hidden flex overflow-x-auto border-t border-white/10 text-sm font-medium px-2 py-2 gap-1" aria-label={t.quick}>
      {links.slice(1).map(([label, href]) => <a key={href} href={href} className="shrink-0 rounded-full px-3 py-1.5 hover:bg-white/10 text-white focus-visible:outline-cyan-300">{label}</a>)}
    </div>
    {menuOpen && <div id="mobile-navigation" className="absolute xl:hidden bg-[#061a2e] border-t border-cyan-400/20 w-full px-6 py-5 shadow-xl max-h-[65dvh] overflow-auto">
      <div className="flex flex-col gap-4 text-white font-semibold">
        {links.map(([label, href]) => <a key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}
        <a href="tel:+905433450017" className="bg-cyan-500 text-center py-3 rounded-full">{t.call}</a>
      </div>
    </div>}
  </nav>;
}
