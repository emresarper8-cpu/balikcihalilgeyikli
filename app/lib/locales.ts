export type Locale = "tr" | "en" | "de" | "fr";
export const locales = ["tr", "en", "de", "fr"] as const;
export const languageNames = { tr: "Türkçe", en: "English", de: "Deutsch", fr: "Français" };
export const homePath = (locale: Locale) => locale === "tr" ? "/" : "/" + locale;
export const menuPath = (locale: Locale) => locale === "tr" ? "/menu" : "/" + locale + "/menu";
export const guidePath = (locale: Locale) => locale === "tr" ? "/kesfet" : "/" + locale + "/explore";
export const navText = {
  tr: { home: "Anasayfa", menu: "Menü", gallery: "Galeri", about: "Hakkımızda", explore: "Keşfet", reviews: "Yorumlar", contact: "İletişim", call: "Ara", directions: "Yol Tarifi", open: "Menüyü aç", close: "Menüyü kapat", quick: "Hızlı erişim", subtitle: "Balık Restoranı", digital: "Dijital Menüyü Gör", viewGallery: "Galeriyi Gör", pause: "Duraklat", play: "Oynat", previous: "Önceki", next: "Sonraki", photo: "Fotoğraf", language: "Dil" },
  en: { home: "Home", menu: "Menu", gallery: "Gallery", about: "About", explore: "Explore", reviews: "Reviews", contact: "Contact", call: "Call", directions: "Directions", open: "Open menu", close: "Close menu", quick: "Quick links", subtitle: "Fish Restaurant", digital: "View Digital Menu", viewGallery: "View Gallery", pause: "Pause", play: "Play", previous: "Previous", next: "Next", photo: "Photo", language: "Language" },
  de: { home: "Startseite", menu: "Speisekarte", gallery: "Galerie", about: "Über uns", explore: "Entdecken", reviews: "Bewertungen", contact: "Kontakt", call: "Anrufen", directions: "Wegbeschreibung", open: "Menü öffnen", close: "Menü schließen", quick: "Schnellzugriff", subtitle: "Fischrestaurant", digital: "Speisekarte ansehen", viewGallery: "Galerie ansehen", pause: "Pause", play: "Abspielen", previous: "Zurück", next: "Weiter", photo: "Foto", language: "Sprache" },
  fr: { home: "Accueil", menu: "Menu", gallery: "Galerie", about: "À propos", explore: "Découvrir", reviews: "Avis", contact: "Contact", call: "Appeler", directions: "Itinéraire", open: "Ouvrir le menu", close: "Fermer le menu", quick: "Accès rapide", subtitle: "Restaurant de poissons", digital: "Voir le menu", viewGallery: "Voir la galerie", pause: "Pause", play: "Reprendre", previous: "Précédent", next: "Suivant", photo: "Photo", language: "Langue" },
};
export function sectionPath(locale: Locale, section: "gallery" | "about" | "reviews" | "contact") {
  const ids = locale === "tr" ? { gallery: "galeri", about: "hakkimizda", reviews: "yorumlar", contact: "iletisim" } : { gallery: "gallery", about: "about", reviews: "reviews", contact: "contact" };
  return homePath(locale) + "#" + ids[section];
}
export function alternateLanguages(isMenu = false) {
  return { "tr-TR": isMenu ? menuPath("tr") : homePath("tr"), "en-US": isMenu ? menuPath("en") : homePath("en"), "de-DE": isMenu ? menuPath("de") : homePath("de"), "fr-FR": isMenu ? menuPath("fr") : homePath("fr"), "x-default": isMenu ? menuPath("tr") : "/" };
}

export function alternateGuideLanguages() {
  return {
    "tr-TR": guidePath("tr"),
    "en-US": guidePath("en"),
    "de-DE": guidePath("de"),
    "fr-FR": guidePath("fr"),
    "x-default": guidePath("tr"),
  };
}
