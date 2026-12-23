export const dynamic = "force-dynamic";

import InternationalMenu from "../../components/international-menu";
import { alternateLanguages } from "../../lib/locales";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "English Menu | Balıkçı Halil Geyikli",
  description:
    "Fresh fish, seafood, grilled fish and Aegean meze in Geyikli, Çanakkale.",
  alternates: {
    canonical: "/en/menu",
    languages: alternateLanguages(true),
  },
};

export default function EnglishMenu() { return <InternationalMenu locale="en"/>; }
