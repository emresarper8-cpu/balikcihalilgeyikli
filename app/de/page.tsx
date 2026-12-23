import type { Metadata } from "next";
import LocalizedHome from "../components/localized-home";
import { alternateLanguages } from "../lib/locales";
export const metadata: Metadata = {
  title: "Fischrestaurant in Geyikli",
  description: "Frischer Fisch, Meeresfrüchte und ägäische Meze in Geyikli, Çanakkale.",
  alternates: { canonical: "/de", languages: alternateLanguages() }
};
export default function Page() { return <LocalizedHome locale="de"/>; }
