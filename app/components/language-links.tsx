import { locales, languageNames, homePath, menuPath, navText, type Locale } from "../lib/locales";
export default function LanguageLinks({ locale, menu = false }: { locale: Locale; menu?: boolean }) {
  return <div className="flex shrink-0 items-center gap-0.5 rounded-full border border-white/20 bg-white/10 p-0.5" aria-label={navText[locale].language}>
    {locales.map(lang => <a key={lang} href={menu ? menuPath(lang) : homePath(lang)} hrefLang={lang} lang={lang} aria-label={languageNames[lang]} aria-current={lang === locale ? "page" : undefined} className={`rounded-full px-2 sm:px-2.5 py-2 text-xs sm:text-sm font-bold transition ${lang === locale ? "bg-cyan-500 text-white" : "text-white/85 hover:bg-white/15"}`}>{lang.toUpperCase()}</a>)}
  </div>;
}
