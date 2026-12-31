import Link from "next/link";
import type { Sections, SiteSettings } from "@/lib/types";

export function Footer({ data, settings }: { data: Sections["footer"]; settings: SiteSettings }) {
  const social = [
    ["Facebook", settings.facebook_url],
    ["Instagram", settings.instagram_url],
    ["YouTube", settings.youtube_channel_url],
    ["Tripadvisor", settings.tripadvisor_url],
  ].filter(([, url]) => url);
  return (
    <footer className="bg-ink pt-14 pb-28 text-foam sm:pb-14">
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
      <p className="wrap mt-12 text-sm text-reed">
        © {new Date().getFullYear()} {data.copyright}
      </p>
    </footer>
  );
}
