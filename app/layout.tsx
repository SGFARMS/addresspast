import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

// Hidden Sky High Websites signature (not shown on the page). Set here so every page
// under both html layouts ([locale] and admin) gets it.
export const metadata: Metadata = {
  other: {
    "sky-high-mark": "shw1:addresspast",
  },
};

// The real <html> lives in app/[locale]/layout.tsx so the lang attribute matches the locale.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
