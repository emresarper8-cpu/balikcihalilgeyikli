import type { Metadata } from "next";
import { alternateGuideLanguages } from "../../lib/locales";
import LocalizedGuide from "../../components/localized-guide";
export const metadata: Metadata = {title: "Découvrir Geyikli", alternates: { canonical: "/fr/explore", languages: alternateGuideLanguages() }};
export default function Page() { return <LocalizedGuide locale="fr"/>; }
