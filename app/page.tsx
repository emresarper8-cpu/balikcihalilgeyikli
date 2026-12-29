import type { Metadata } from "next";
import { alternateLanguages } from "./lib/locales";
import Hero from "./components/hero";
import QuickLinks from "./components/quick-links";

import Navbar from "./components/navbar";
import About from "./components/about";
import Gallery from "./components/gallery";
import Reviews from "./components/reviews";
import Contact from "./components/contact";
import WhatsApp from "./components/whatsapp";
import Footer from "./components/footer";
import Stats from "./components/stats";
import CTA from "./components/cta";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: alternateLanguages(),
  },
};

export default function Home() {
  return (
    <main className="bg-[#071826] text-white">
      <Navbar />

      <Hero locale="tr" />
      <QuickLinks locale="tr" />

      {/* KISA TANITIM */}
      <section className="bg-[#071826] py-24">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-cyan-400 tracking-[4px] text-sm font-semibold">
            GEYİKLİ'DE BALIK RESTORANI
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Denizden Sofranıza
          </h2>

          <p className="text-gray-300 leading-8 text-lg mt-8">
            Balıkçı Halil Geyikli olarak günlük taze balıklarımız, deniz
            ürünlerimiz ve Ege usulü mezelerimizle Geyikli'de keyifli bir
            balık sofrası için sizleri bekliyoruz. Samimi bahçemizde taze
            deniz lezzetlerinin tadını çıkarabilirsiniz.
          </p>

          <a
            href="/menu"
            className="inline-block mt-8 text-cyan-400 hover:text-cyan-300 font-semibold transition"
          >
            Menüyü incele →
          </a>
        </div>
      </section>

      {/* GEYİKLİ REHBERİ */}
      <section className="bg-[#0b2538] py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-cyan-400 tracking-[4px] text-sm font-semibold">
            BU TOPRAKLARIN HİKÂYESİ
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Geyikli Rehberi
          </h2>

          <p className="text-gray-300 max-w-3xl mx-auto mt-6 leading-relaxed">
            Geyikli'nin tarihi sokaklarını, Odunluk İskelesi'nin geçmişini,
            Dalyan'ın güzelliklerini ve bu güzel coğrafyanın hikâyelerini
            birlikte tanıyalım. Tarihi yerleri, eski fotoğrafları ve
            keşfedilmeyi bekleyen güzel noktaları inceleyin.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-[#10304f] rounded-2xl p-8">
              <div className="text-4xl">🏛️</div>

              <h3 className="text-xl font-bold mt-4">
                Tarihi Yerler
              </h3>

              <p className="text-gray-400 mt-3">
                Bölgenin tarihini ve kültürel mirasını keşfedin.
              </p>
            </div>

            <div className="bg-[#10304f] rounded-2xl p-8">
              <div className="text-4xl">📷</div>

              <h3 className="text-xl font-bold mt-4">
                Eski Fotoğraflar
              </h3>

              <p className="text-gray-400 mt-3">
                Geyikli ve çevresinin geçmişine fotoğraflarla yolculuk yapın.
              </p>
            </div>

            <div className="bg-[#10304f] rounded-2xl p-8">
              <div className="text-4xl">📍</div>

              <h3 className="text-xl font-bold mt-4">
                Gezilecek Yerler
              </h3>

              <p className="text-gray-400 mt-3">
                Keşfedilecek güzel sahil noktalarını ve özel yerleri bulun.
              </p>
            </div>
          </div>

          <a
            href="/kesfet"
            className="inline-block mt-12 bg-cyan-500 hover:bg-cyan-600 transition px-9 py-4 rounded-full font-bold shadow-lg"
          >
            Geyikli Rehberi'ni İncele →
          </a>
        </div>
      </section>

      {/* İSTATİSTİK */}
      <Stats />

      {/* HAKKIMIZDA */}
      <div id="hakkimizda"><About /></div>

      {/* GALERİ */}
      <Gallery />

      {/* YORUMLAR */}
      <Reviews locale="tr" />

      {/* ÇAĞRI */}
      <CTA />

      {/* İLETİŞİM */}
      <div id="iletisim">
        <Contact />
      </div>

      <WhatsApp />
      <Footer />
    </main>
  );
}

