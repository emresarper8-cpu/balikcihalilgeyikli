import Navbar from "./navbar";
import Hero from "./hero";
import QuickLinks from "./quick-links";
import Reviews from "./reviews";
import Image from "next/image";
import { navText, guidePath, menuPath, sectionPath } from "../lib/locales";
export type NewLocale = "de" | "fr";
const copy = {
 de: {
  intro: "Vom Meer auf Ihren Tisch", introText: "Genießen Sie täglich frischen Fisch, Meeresfrüchte und traditionelle ägäische Meze bei Balıkçı Halil. In unserem ruhigen Garten heißen wir Sie herzlich willkommen.",
  guide: "Geyikli und Umgebung", guideText: "Entdecken Sie die Geschichte, die Naturschönheiten und die verborgenen Schätze von Geyikli und Umgebung.", guideCards: ["Historische Stätten","Alte Fotografien","Sehenswürdigkeiten"], guideButton: "Reiseführer entdecken",
  about: "Von Generation zu Generation", history: ["Die Fischereitradition unseres Großvaters Hüsnü wurde mit dem Geschäft fortgeführt, das unser Vater 1999 am Odunluk-Anleger eröffnete.", "Was 2011 mit der Zubereitung von Fisch in einer einfachen Pfanne begann, ist heute Balıkçı Halil hier in Geyikli.", "Für uns ist es mehr als Fischzubereitung: Es geht um Familientradition, die Aromen der Ägäis und einen herzlichen Empfang."], stats: ["Unser Beginn in Geyikli", "Jahre Erfahrung", "Generationen", "Frische Aromen"], gallery: "Genuss und Ruhe bei Balıkçı Halil", cta: "Frischer Fisch in Geyikli", ctaText: "Entdecken Sie die Aromen der Ägäis mit Ihren Liebsten. Wir freuen uns auf Ihren Besuch.", address: "Adresse", phone: "Telefon", hours: "Öffnungszeiten", daily: "Täglich 12:00–20:30 Uhr", whatsapp: "Nachricht per WhatsApp", rights: "Alle Rechte vorbehalten."
 },
 fr: {
  intro: "De la mer à votre table", introText: "Dégustez du poisson frais, des fruits de mer et des mezzés traditionnels de la mer Égée chez Balıkçı Halil. Nous vous accueillons avec vos proches dans notre jardin paisible.",
  guide: "Geyikli et ses environs", guideText: "Découvrez l'histoire, la nature et les trésors cachés de Geyikli et de ses environs.", guideCards: ["Sites historiques","Photos anciennes","Lieux à visiter"], guideButton: "Découvrir le guide",
  about: "De génération en génération", history: ["La tradition de pêche de notre grand-père Hüsnü s'est poursuivie avec le commerce que notre père a ouvert au débarcadère d'Odunluk en 1999.", "Ce qui a commencé en 2011 avec la préparation de poisson dans une simple poêle est devenu le restaurant Balıkçı Halil, ici à Geyikli.", "Pour nous, il s'agit de bien plus que de cuisiner du poisson : nous partageons une tradition familiale, les saveurs de la mer Égée et un accueil chaleureux."], stats: ["Nos débuts à Geyikli","Années d'expérience","Générations","Saveurs fraîches"], gallery: "Saveurs et sérénité chez Balıkçı Halil", cta: "Du poisson frais à Geyikli", ctaText: "Découvrez les saveurs de la mer Égée avec vos proches. Nous serons ravis de vous accueillir.", address: "Adresse", phone: "Téléphone", hours: "Horaires d'ouverture", daily: "Tous les jours, de 12 h à 20 h 30", whatsapp: "Écrire sur WhatsApp", rights: "Tous droits réservés."
 }
};
const photos = ["/bahce.jpg", "/bahce1.jpg", "/bahce2.jpg", "/bahce3.jpg", "/bahce4.jpg", "/balik.jpg", "/balik1.jpg", "/dükkan-önü.jpg", "/kapı.jpg", "/masa.jpg", "/sardalye1.jpg", "/teras.jpg", "/teras1.jpg"];
export default function LocalizedHome({ locale }: {locale: NewLocale}) {
  const t = copy[locale], n=navText[locale];
  return <main lang={locale} className="bg-[#071826] text-white">
    <Navbar locale={locale}/><Hero locale={locale}/><QuickLinks locale={locale}/>
    <section className="py-20 px-6 text-center max-w-5xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold">{t.intro}</h2><p className="text-gray-300 leading-8 text-lg mt-7">{t.introText}</p>
      <a href={menuPath(locale)} className="inline-block mt-8 text-cyan-400 font-semibold">{n.digital} →</a>
    </section>
    <section className="bg-[#0b2538] py-20 px-6"><div className="max-w-6xl mx-auto text-center">
      <h2 className="text-4xl md:text-5xl font-bold">{t.guide}</h2><p className="text-gray-300 mt-6">{t.guideText}</p>
      <div className="grid md:grid-cols-3 gap-6 mt-8">{t.guideCards.map((name,i)=><a href={guidePath(locale)} key={name} className="bg-[#10304f] rounded-2xl p-8"><span className="text-4xl">{["🏛️","📷","📍"][i]}</span><h3 className="text-xl font-bold mt-4">{name}</h3></a>)}</div>
      <a href={guidePath(locale)} className="inline-block mt-9 bg-cyan-500 px-8 py-4 rounded-full font-bold">{t.guideButton} →</a>
    </div></section>
    <section id="about" className="bg-[#08253f] py-20 px-6"><div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
      <div><p className="text-cyan-400 font-semibold tracking-wider">{t.about}</p><h2 className="text-4xl md:text-5xl font-bold mt-4">SINCE 1999</h2>{t.history.map(p=><p key={p} className="text-gray-300 leading-8 mt-5">{p}</p>)}</div>
      <div className="grid grid-cols-2 gap-4">{["1999","25+","3","100%"].map((value,i)=><div key={value} className="bg-[#10304f] rounded-3xl p-6 text-center"><p className="text-4xl font-bold text-cyan-400">{value}</p><p className="mt-2">{t.stats[i]}</p></div>)}</div>
    </div></section>
    <section id="gallery" className="py-20 px-6"><div className="max-w-7xl mx-auto">
      <h2 className="text-center text-4xl md:text-5xl font-bold">{n.gallery}</h2><p className="text-center text-gray-400 mt-4 mb-10">{t.gallery}</p>
      <div className="grid md:grid-cols-3 gap-6">{photos.map((src,i)=><div key={src} className="relative w-full h-72 rounded-3xl overflow-hidden shadow-xl"><Image src={src} alt={n.photo+" "+(i+1)} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover"/></div>)}</div>
    </div></section>
    <Reviews locale={locale}/>
    <section className="bg-[#04192d] py-20 px-6 text-center"><h2 className="text-4xl md:text-5xl font-bold">{t.cta}</h2><p className="text-gray-300 text-lg mt-6">{t.ctaText}</p><a className="inline-block mt-8 bg-cyan-500 rounded-full px-8 py-4 font-bold" href="tel:+905433450017">{n.call}</a></section>
    <section id="contact" className="bg-[#08253f] py-20 px-6"><div className="max-w-6xl mx-auto"><h2 className="text-4xl md:text-5xl font-bold text-center mb-10">{n.contact}</h2><div className="grid lg:grid-cols-2 gap-8">
      <div className="bg-[#10304f] rounded-3xl p-8 space-y-5"><h3 className="text-2xl font-bold">Balıkçı Halil Geyikli</h3><div><p className="text-gray-400">{t.address}</p><p>Geyikli / Ezine / Çanakkale</p></div><div><p className="text-gray-400">{t.phone}</p><a href="tel:+905433450017">+90 543 345 00 17</a></div><div><p className="text-gray-400">{t.hours}</p><p>{t.daily}</p></div>
        <div className="flex flex-wrap gap-3"><a href="tel:+905433450017" className="rounded-full bg-cyan-500 px-5 py-3 font-bold">{n.call}</a><a href="https://wa.me/905433450017" className="rounded-full bg-green-600 px-5 py-3 font-bold" target="_blank" rel="noopener noreferrer">{t.whatsapp}</a></div></div>
      <div className="bg-[#10304f] p-4 rounded-3xl"><iframe title="Balıkçı Halil Geyikli" className="rounded-2xl w-full h-[320px]" src="https://www.google.com/maps?q=Balıkçı%20Halil%20Geyikli&output=embed" loading="lazy"/><a className="block text-center rounded-full bg-cyan-500 mt-4 py-3 font-bold" href="https://www.google.com/maps/dir/?api=1&destination=Balıkçı%20Halil%20Geyikli" target="_blank" rel="noopener noreferrer">{n.directions}</a></div>
    </div></div></section>
    <footer className="bg-[#04192d] text-center p-8 text-gray-400"><p className="font-bold text-white">Balıkçı Halil Geyikli</p><div className="flex flex-wrap justify-center gap-4 py-5"><a href={menuPath(locale)}>{n.menu}</a><a href={sectionPath(locale,"gallery")}>{n.gallery}</a><a href={guidePath(locale)}>{n.explore}</a><a href={sectionPath(locale,"contact")}>{n.contact}</a></div>© {new Date().getFullYear()} Balıkçı Halil Geyikli · {t.rights}</footer>
    <a href="https://wa.me/905433450017" aria-label={t.whatsapp} target="_blank" rel="noopener noreferrer" className="fixed bottom-5 right-5 bg-green-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-2xl text-2xl z-40">💬</a>
  </main>;
}
