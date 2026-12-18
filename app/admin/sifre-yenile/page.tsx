import type { Metadata } from "next";
import PasswordRecovery from "./PasswordRecovery";
export const metadata: Metadata = {title:"Şifre Yenile | Balıkçı Halil",robots:{index:false,follow:false}};
export default function Page() { return <PasswordRecovery />; }
