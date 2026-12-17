"use client";

import { useId, useRef, useState, type ReactNode } from "react";

type MenuCategoryListProps = {
  categories: { title: string; content: ReactNode }[];
  language: "tr" | "en";
};

// The same server-rendered category sections are reused on all screen sizes.
export default function MenuCategoryList({
  categories,
  language,
}: MenuCategoryListProps) {
  const [selected, setSelected] = useState(0);
  const navigationRef = useRef<HTMLElement>(null);
  const id = useId();
  const tr = language === "tr";

  return (
    <>
      <nav
        ref={navigationRef}
        aria-label={tr ? "Menü kategorileri" : "Menu categories"}
        className="mb-8 scroll-mt-4"
      >
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-7">
          {categories.map((category, index) => (
            <button
              type="button"
              key={category.title}
              aria-pressed={selected === index}
              aria-controls={`${id}-category-${index}`}
              onClick={() => setSelected(index)}
              className={`min-h-12 rounded-xl border px-2 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 ${
                selected === index
                  ? "border-[#08253f] bg-[#08253f] text-white"
                  : "border-slate-200 bg-slate-50 text-[#08253f]"
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>
      </nav>
      {categories.map((category, index) => (
        <div
          key={category.title}
          id={`${id}-category-${index}`}
          className={selected === index ? "block" : "hidden"}
        >
          {category.content}
        </div>
      ))}
      <button
        type="button"
        onClick={() => {
          navigationRef.current?.scrollIntoView({ block: "start" });
          navigationRef.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus({ preventScroll: true });
        }}
        className="mb-6 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-[#08253f]"
      >
        {tr ? "↑ Kategorilere Dön" : "↑ Back to Categories"}
      </button>
    </>
  );
}
