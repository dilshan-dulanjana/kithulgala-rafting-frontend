import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";

// Fonts loaded via Google Fonts CDN link in head (no next/font to avoid offline build issues)
const montserrat = { variable: "--font-sans" };
const cinzel = { variable: "--font-display" };

export const metadata: Metadata = {
  title: {
    default: "Kithulgala Rafting – Sri Lanka's #1 White Water Adventure",
    template: "%s | Kithulgala Rafting",
  },
  description:
    "Experience world-class white water rafting on the Kelani River in Kithulgala, Sri Lanka. Book your adventure online – local & foreign packages available.",
  keywords: ["rafting", "kithulgala", "sri lanka", "white water", "adventure", "kelani river"],
  openGraph: {
    title: "Kithulgala Rafting – Sri Lanka's #1 White Water Adventure",
    description: "Book your white water rafting adventure on the Kelani River",
    type: "website",
    locale: "en_LK",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${cinzel.variable}`}>
      <body className="font-sans bg-charcoal text-cream antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
