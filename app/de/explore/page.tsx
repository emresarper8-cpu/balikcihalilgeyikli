import type { Metadata } from "next";
import { alternateGuideLanguages } from "../../lib/locales";
import LocalizedGuide from "../../components/localized-guide";
export const metadata: Metadata = {title: "Geyikli entdecken", alternates: { canonical: "/de/explore", languages: alternateGuideLanguages() }};
export default function Page() { return <LocalizedGuide locale="de"/>; }
