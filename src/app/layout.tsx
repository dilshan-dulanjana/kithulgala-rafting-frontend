import type { Metadata } from "next";
import "./globals.css";
import { api } from "@/lib/api";
import { CustomerAuthProvider } from "@/lib/customer-auth";

export async function generateMetadata(): Promise<Metadata> {
  const s = await api.settings.get();
  return {
    title: {
      default: s.seo_title,
      template: `%s | Kithulgala Rafting`,
    },
    description: s.seo_description,
    keywords: s.seo_keywords.split(",").map((k) => k.trim()).filter(Boolean),
    openGraph: {
      title: s.seo_title,
      description: s.seo_description,
      type: "website",
      locale: "en_LK",
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Montserrat:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-charcoal text-cream antialiased" suppressHydrationWarning>
        <CustomerAuthProvider>{children}</CustomerAuthProvider>
      </body>
    </html>
  );
}
