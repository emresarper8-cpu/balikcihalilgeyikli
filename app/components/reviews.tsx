"use client";
import { useCarousel } from "./use-carousel";
import { navText, type Locale } from "../lib/locales";
const content = {
 tr: { title: "Misafirlerimiz Ne Diyor?", intro: "Bizi ziyaret eden misafirlerimizin yorumları", guest: "Misafirimiz", source: "Google Yorumu", all: "Google'da Yorumlarımızı Gör", quotes: ["Balıklar inanılmaz tazeydi. Mezeler de çok başarılıydı. Tekrar geleceğiz.", "Geyikli'de güzel bir balık sofrası. Hizmet samimi, yemekler çok lezzetli.", "Bahçesi çok huzurlu. Ailece keyifle vakit geçirdik."] },
 en: { title: "What Our Guests Say", intro: "What our guests say about their visits", guest: "Our Guest", source: "Google Review", all: "Read Our Google Reviews", quotes: ["The fish was incredibly fresh. The mezes were excellent too. We will definitely come again.", "A lovely place for a fish meal in Geyikli. The service was friendly and the food was delicious.", "The garden is so peaceful. We had a wonderful time with our family."] },
 de: { title: "Das sagen unsere Gäste", intro: "Erfahrungen unserer Gäste", guest: "Unser Gast", source: "Google-Bewertung (übersetzt)", all: "Alle Google-Bewertungen lesen", quotes: ["Der Fisch war unglaublich frisch. Auch die Meze waren ausgezeichnet. Wir kommen auf jeden Fall wieder.", "Ein schöner Ort für ein Fischessen in Geyikli. Der Service war herzlich und das Essen sehr lecker.", "Der Garten ist sehr friedlich. Wir hatten eine wunderbare Zeit mit der Familie."] },
 fr: { title: "Les avis de nos clients", intro: "Les expériences de nos clients", guest: "Notre client", source: "Avis Google (traduit)", all: "Voir tous nos avis Google", quotes: ["Le poisson était incroyablement frais. Les mezzés étaient également excellents. Nous reviendrons sans hésiter.", "Une belle adresse pour manger du poisson à Geyikli. Le service était chaleureux et les plats délicieux.", "Le jardin est très paisible. Nous avons passé un merveilleux moment en famille."] }
};
export default function Reviews({locale = "tr"}: {locale?: Locale}) {
  const t = content[locale], labels=navText[locale];
  const c=useCarousel(t.quotes.length,6000);
  return <section id={locale === "tr" ? "yorumlar" : "reviews"} className="bg-[#071826] py-20 touch-pan-y">
    <div className="max-w-7xl mx-auto px-6">
      <h2 className="text-3xl md:text-5xl font-bold text-center text-white">{t.title}</h2>
      <p className="text-gray-400 text-center mt-4 mb-8">{t.intro}</p>
      <div {...c.handlers}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" key={c.index}>
          {Array.from({length: Math.min(3,t.quotes.length)}, (_,offset)=>{
            const i=(c.index+offset)%t.quotes.length;
            return <article key={i} className={`review-fade bg-[#10304f] rounded-3xl p-6 md:p-8 shadow-xl border border-white/5 flex-col ${offset===0?"flex":offset===1?"hidden md:flex":"hidden lg:flex"}`}>
              <div className="text-yellow-400 text-2xl tracking-widest">★★★★★</div>
              <p className="text-gray-200 leading-7 mt-5 flex-1">“{t.quotes[i]}”</p>
              <div className="mt-7 pt-5 border-t border-white/10"><p className="text-white font-semibold">{t.guest}</p><p className="text-cyan-400 text-sm mt-1">{t.source}</p></div>
            </article>
          })}
        </div>
        <div className="flex items-center justify-center gap-3 mt-7">
          <button type="button" onClick={()=>c.move(-1)} aria-label={labels.previous} className="w-10 h-10 border border-white/20 rounded-full hover:bg-white/10 text-xl">‹</button>
          {t.quotes.map((_,i)=><button key={i} type="button" aria-label={labels.reviews+" "+(i+1)} aria-pressed={c.index===i} onClick={()=>c.setIndex(i)} className="p-2"><span className={`block h-2.5 rounded-full ${c.index===i?"w-6 bg-cyan-400":"w-2.5 bg-white/40"}`} /></button>)}
          <button type="button" onClick={()=>c.move(1)} aria-label={labels.next} className="w-10 h-10 border border-white/20 rounded-full hover:bg-white/10 text-xl">›</button>
          <button type="button" onClick={c.toggle} aria-label={c.playing?labels.pause:labels.play} className="w-10 h-10 border border-white/20 rounded-full hover:bg-white/10">{c.playing?"Ⅱ":"▶"}</button>
        </div>
      </div>
      <div className="text-center mt-8"><a href="https://www.google.com/search?q=Bal%C4%B1k%C3%A7%C4%B1+Halil+Geyikli" target="_blank" rel="noopener noreferrer" className="inline-block border border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-[#071826] px-7 py-3 rounded-full font-semibold transition">{t.all}</a></div>
    </div>
  </section>;
}
