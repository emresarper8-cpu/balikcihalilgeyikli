import { navText, menuPath, guidePath, sectionPath, type Locale } from "../lib/locales";
const icons = ["M4 3v7a3 3 0 003 3h1V3M8 13v8M16 3c-2 2-3 5-3 9h4v9M17 3v9","M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01","M12 2a10 10 0 100 20 10 10 0 000-20zm4 6-2 6-6 2 2-6z","M3 5h6a3 3 0 013 3 3 3 0 013-3h6v14h-6a3 3 0 00-3 2 3 3 0 00-3-2H3zM12 8v13","M12 3l2.8 6 6.6.6-4.9 4.4 1.5 6.5-6-3.4-6 3.4 1.5-6.5L2.6 9.6l6.6-.6z","M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1116 0zM12 7a3 3 0 100 6 3 3 0 000-6z"];
export default function QuickLinks({ locale = "tr" }: { locale?: Locale }) {
  const t=navText[locale];
  const links = [[t.menu,menuPath(locale)],[t.gallery, sectionPath(locale,"gallery")],[t.explore,guidePath(locale)],[t.about,sectionPath(locale,"about")],[t.reviews,sectionPath(locale,"reviews")],[t.directions,sectionPath(locale,"contact")]];
  return <section aria-label={t.quick} className="bg-white text-[#08253f] py-3 md:py-5 border-b border-slate-200">
    <div className="max-w-6xl mx-auto px-3 grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
      {links.map(([label, href],i)=><a key={href} href={href} className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 px-2 py-3 md:py-5 text-center hover:border-cyan-600 hover:bg-cyan-50 transition">
      <svg className="w-6 h-6 md:w-8 md:h-8 text-[#07527d]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[i]}/></svg>
      <span className="text-xs sm:text-sm font-semibold">{label}</span></a>)}
    </div>
  </section>;
}
