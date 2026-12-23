import type { Metadata } from "next";
import InternationalMenu from "../../components/international-menu";
import { alternateLanguages } from "../../lib/locales";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Speisekarte", alternates: {canonical: "/de/menu", languages: alternateLanguages(true)} };
export default function Page() { return <InternationalMenu locale="de"/>; }
