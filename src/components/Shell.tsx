import type { ReactNode } from "react";
import { getSections, getSettings } from "@/lib/content";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** Header, main landmark and footer for every page except the landing page's extras. */
export async function Shell({ children, overHero }: { children: ReactNode; overHero?: boolean }) {
  const [sections, settings] = await Promise.all([getSections(), getSettings()]);
  return (
    <>
      <Header overHero={overHero} />
      <main id="main" className="min-h-[70svh]">
        {children}
      </main>
      <Footer data={sections.footer} settings={settings} />
    </>
  );
}
