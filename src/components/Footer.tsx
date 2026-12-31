import Link from "next/link";
import type { Sections, SiteSettings } from "@/lib/types";
import { Wave } from "./Wave";

export function Footer({ data, settings }: { data: Sections["footer"]; settings: SiteSettings }) {
  const social = [
    ["Facebook", settings.facebook_url],
    ["Instagram", settings.instagram_url],
    ["YouTube", settings.youtube_channel_url],
    ["Tripadvisor", settings.tripadvisor_url],
  ].filter(([, url]) => url);
  return (
    <footer className="relative overflow-hidden bg-ink pt-14 text-foam">
      <div className="wrap grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-display text-4xl font-extrabold">Kithulgala Rafting</p>
          <p className="mt-3 max-w-sm text-reed">{data.tagline}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start gap-3">
          <Link href="/#packages">Packages</Link>
          <Link href="/#activities">Activities</Link>
          <Link href="/book">Book a trip</Link>
          <Link href="/account">My bookings</Link>
          <Link href="/privacy">Privacy notice</Link>
        </nav>
        {social.length > 0 && (
          <nav aria-label="Social media" className="flex flex-col items-start gap-3">
            {social.map(([label, url]) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            ))}
          </nav>
        )}
      </div>
      <p className="wrap relative z-10 mt-12 text-sm text-reed">
        © {new Date().getFullYear()} {data.copyright}
      </p>
      {/* The name goes under, the same water that opened the page. */}
      <div aria-hidden="true" className="relative mt-6 h-[29vw] max-h-[30rem] overflow-hidden pb-[env(safe-area-inset-bottom)] select-none max-md:mb-14">
        <p className="text-center font-display text-[23vw] leading-[0.95] font-black text-helmet 2xl:text-[22rem]">Kithulgala</p>
        <Wave level="MODERATE" className="h-[55%]! text-river" />
      </div>
    </footer>
  );
}
