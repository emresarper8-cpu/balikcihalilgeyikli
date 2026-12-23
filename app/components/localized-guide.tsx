import Image from "next/image";
import Navbar from "./navbar";
import type { NewLocale } from "./localized-home";
import { homePath } from "../lib/locales";
const places = [
 ["neandria","neandria","Neandria","Neandria","Mount Çığrı · Ezine"],
 ["troy","truva","Antike Stadt Troja","Cité antique de Troie","Tevfikiye · Çanakkale"],
 ["alexandria-troas","alexandria-troas","Alexandria Troas","Alexandria Troas","Dalyan · Ezine"],
 ["apollon-smintheus","apollon-smintheus","Apollon Smintheus","Apollon Smintheus","Gülpınar · Ayvacık"],
 ["assos","assos","Antike Stadt Assos","Cité antique d'Assos","Behramkale · Ayvacık"],
 ["kalpli-gol","kalpli-gol","Herzförmiger See","Lac en forme de cœur","Dalyan · Ezine"],
 ["kaz-daglari","kaz-daglari","Ida-Gebirge","Mont Ida","Çanakkale · Balıkesir"],
 ["kocali","kocali","Koçali","Koçali","Ezine · Çanakkale"],
 ["babakale","babakale","Babakale","Babakale","Ayvacık · Çanakkale"],
 ["kestanbol-kaplicalari","kestanbol-kaplicalari","Thermalquellen Kestanbol","Sources thermales de Kestanbol","Ezine · Çanakkale"],
];
export default function LocalizedGuide({locale}: {locale: NewLocale}) {
 const de=locale==="de";
 return <main lang={locale} className="min-h-screen bg-[#071826] text-white"><Navbar locale={locale}/><section className="max-w-6xl mx-auto py-15 px-6"><h1 className="text-4xl md:text-6xl font-bold text-center">{de?"Geyikli entdecken":"Découvrir Geyikli"}</h1><p className="text-center text-gray-300 mt-5 mb-10">{de?"Entdecken Sie historische Stätten und Naturschönheiten rund um Geyikli. Die ausführlichen Artikel sind auf Englisch verfügbar.":"Découvrez les sites historiques et les paysages naturels autour de Geyikli. Les articles détaillés sont disponibles en anglais."}</p><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{places.map(([slug,folder,ger,fre,location])=>{const ext=folder==="neandria"?"png":"jpg";const name=folder==="kestanbol-kaplicalari"?"kestanbol":folder;return <a key={slug} href={"/en/explore/"+slug} className="rounded-2xl overflow-hidden bg-[#10304f]"><div className="relative h-48"><Image src={"/images/"+folder+"/"+name+"-genel."+ext} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover"/></div><div className="p-5"><h2 className="text-xl font-bold">{de?ger:fre}</h2><p className="text-gray-300 text-sm mt-2">{location}</p><p className="text-cyan-300 mt-3">{de?"Auf Englisch lesen":"Lire en anglais"} →</p></div></a>})}</div><a href={homePath(locale)} className="inline-block mt-10 text-cyan-300">{de?"Zurück zur Startseite":"Retour à l'accueil"}</a></section></main>;
}
