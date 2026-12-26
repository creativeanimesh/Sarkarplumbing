"use client";

import { usePathname } from "next/navigation";

/** Header, footer and floating buttons: hidden on /links, the single-screen page opened by the printed QR card. */
export default function SiteChrome({ children }) {
  return usePathname() === "/links" ? null : children;
}
