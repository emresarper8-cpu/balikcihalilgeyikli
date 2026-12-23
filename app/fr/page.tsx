import type { Metadata } from "next";
import LocalizedHome from "../components/localized-home";
import { alternateLanguages } from "../lib/locales";
export const metadata: Metadata = {
  title: "Restaurant de poissons à Geyikli",
  description: "Poissons frais, fruits de mer et mezzés de la mer Égée à Geyikli, Çanakkale.",
  alternates: { canonical: "/fr", languages: alternateLanguages() }
};
export default function Page() { return <LocalizedHome locale="fr"/>; }
