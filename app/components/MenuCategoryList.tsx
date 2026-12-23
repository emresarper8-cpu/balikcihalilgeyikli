"use client";
import { useId, useState, useRef, type ReactNode } from "react";

export default function MenuCategoryList({ titles, children, english = false, locale = english ? "en" : "tr" }: { titles: string[]; children: ReactNode[]; english?: boolean; locale?: "tr" | "en" | "de" | "fr" }) {
  const labels = { tr: ["Menü kategorileri", "↑ Kategorilere dön"], en: ["Menu categories", "↑ Back to categories"], de: ["Menükategorien", "↑ Zurück zu den Kategorien"], fr: ["Catégories du menu", "↑ Retour aux catégories"] }[locale];
  const [selected, setSelected] = useState(0);
  const id = useId();
  const nav = useRef<HTMLElement>(null);
  return <>
    <nav ref={nav} aria-label={labels[0]} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2 mb-10">
      {titles.map((title, i) => <button key={title} id={`${id}-button-${i}`} type="button" aria-pressed={selected === i} aria-controls={`${id}-panel-${i}`} onClick={() => setSelected(i)} className={`rounded-xl border px-3 py-4 font-semibold text-sm transition focus-visible:outline-2 focus-visible:outline-cyan-600 ${selected === i ? "bg-[#08253f] text-white border-[#08253f]" : "bg-white text-[#08253f] border-gray-200 hover:bg-cyan-50"}`}>{title}</button>)}
    </nav>
    {children.map((child, i) => <div key={titles[i]} id={`${id}-panel-${i}`} hidden={selected !== i} aria-labelledby={`${id}-button-${i}`}>{child}</div>)}
    <div className="text-center"><button type="button" className="rounded-full border border-gray-200 px-5 py-3 font-semibold text-[#08253f]" onClick={() => { nav.current?.scrollIntoView({block: "start", behavior: "smooth"}); document.getElementById(`${id}-button-${selected}`)?.focus({preventScroll: true}); }}>{labels[1]}</button></div>
  </>;
}

