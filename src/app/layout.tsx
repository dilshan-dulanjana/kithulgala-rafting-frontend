import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Hanken_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { siteUrl } from "@/lib/config";
import { getSettings } from "@/lib/content";
import { SessionProvider } from "@/lib/session";
import { connection } from "next/server";
import "./globals.css";

const shoulders = Big_Shoulders({ subsets: ["latin"], variable: "--font-shoulders", display: "swap", adjustFontFallback: false });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

export const viewport: Viewport = { themeColor: "#0e2a20", viewportFit: "cover" };

export async function generateMetadata(): Promise<Metadata> {
  await connection();
  const s = await getSettings().catch(() => null);
  const title = s?.seo_title || "White Water Rafting in Kithulgala, Sri Lanka";
  const description = s?.seo_description || "";
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: title, template: "%s | Kithulgala Rafting" },
    description,
    keywords: s?.seo_keywords || undefined,
    openGraph: { title, description, type: "website", siteName: "Kithulgala Rafting", images: ["/rafting-banner.webp"] },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  await connection(); // every page carries its own CSP nonce, so none is prerendered
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${shoulders.variable} ${hanken.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-foam focus:p-3"
        >
          Skip to content
        </a>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
