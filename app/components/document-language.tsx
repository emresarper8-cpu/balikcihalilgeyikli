"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function DocumentLanguage() {
  const path=usePathname();
  useEffect(()=> {
    const locale=path.split("/")[1];
    document.documentElement.lang=["en","de","fr"].includes(locale)?locale:"tr";
  },[path]);
  return null;
}
