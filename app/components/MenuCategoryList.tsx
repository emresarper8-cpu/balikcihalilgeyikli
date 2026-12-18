"use client";
import { useId, useState, useRef, type ReactNode } from "react";

export default function MenuCategoryList({ titles, children, english = false }: { titles: string[]; children: ReactNode[]; english?: boolean }) {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const nav = useRef<HTMLElement>(null);
  return <>
    <nav ref={nav} aria-label={english ? "Menu categories" : "Menü kategorileri"} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2 mb-10">
      {titles.map((title, i) => <button key={title} id={`${id}-button-${i}`} type="button" aria-pressed={selected === i} aria-controls={`${id}-panel-${i}`} onClick={() => setSelected(i)} className={`rounded-xl border px-3 py-4 font-semibold text-sm transition focus-visible:outline-2 focus-visible:outline-cyan-600 ${selected === i ? "bg-[#08253f] text-white border-[#08253f]" : "bg-white text-[#08253f] border-gray-200 hover:bg-cyan-50"}`}>{title}</button>)}
    </nav>
    {children.map((child, i) => <div key={titles[i]} id={`${id}-panel-${i}`} hidden={selected !== i} aria-labelledby={`${id}-button-${i}`}>{child}</div>)}
    <div className="text-center"><button type="button" className="rounded-full border border-gray-200 px-5 py-3 font-semibold text-[#08253f]" onClick={() => { nav.current?.scrollIntoView({block: "start", behavior: "smooth"}); document.getElementById(`${id}-button-${selected}`)?.focus({preventScroll: true}); }}>{english ? "↑ Back to categories" : "↑ Kategorilere dön"}</button></div>
  </>;
}
