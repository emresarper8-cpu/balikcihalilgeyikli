import type { Metadata } from "next";
import LocalizedGuide from "../../components/localized-guide";
export const metadata: Metadata = {title: "Geyikli entdecken", alternates: {canonical: "/de/explore"}};
export default function Page() { return <LocalizedGuide locale="de"/>; }
