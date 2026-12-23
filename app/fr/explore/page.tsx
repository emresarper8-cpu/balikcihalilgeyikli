import type { Metadata } from "next";
import LocalizedGuide from "../../components/localized-guide";
export const metadata: Metadata = {title: "Découvrir Geyikli", alternates: {canonical: "/fr/explore"}};
export default function Page() { return <LocalizedGuide locale="fr"/>; }
