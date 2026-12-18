import type { Metadata } from "next";
import MenuAdmin from "./MenuAdmin";
export const metadata: Metadata = {
  title: "Menü Yönetimi | Balıkçı Halil Geyikli",
  robots: { index: false, follow: false },
};
export default function AdminPage() {
  return <MenuAdmin enabled={process.env.MENU_DATABASE_ENABLED === "true"} />;
}
