import { getImageProps } from "next/image";
import Link from "next/link";
import { day, time } from "@/lib/format";
import { bookUrl } from "@/lib/selection";
import type { CalendarDay, Sections } from "@/lib/types";
import { canOptimise } from "./Photo";

function HeroPhoto({ desktop, mobile }: { desktop: string; mobile: string }) {
  // A tall photo for phones and a wide one for larger screens; the browser downloads only one.
  const base = { alt: "", fetchPriority: "high" as const, loading: "eager" as const };
  const wide = getImageProps({
    ...base,
    src: desktop,
    width: 1672,
    height: 941,
    sizes: "60vw",
    unoptimized: !canOptimise(desktop),
  }).props;
  const tall = getImageProps({
    ...base,
    src: mobile,
    width: 733,
    height: 1100,
    sizes: "100vw",
    unoptimized: !canOptimise(mobile),
  }).props;
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={wide.srcSet ?? wide.src} sizes={wide.sizes} />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...tall} className="absolute inset-0 size-full object-cover object-[50%_60%] lg:object-[75%_50%]" />
    </picture>
  );
}

export function Hero({ data, openDays }: { data: Sections["hero"]; openDays: CalendarDay[] }) {
  const desktop = data.background_image_url || "/rafting-banner.webp";
  const mobile = data.mobile_image_url || data.background_image_url || "/prototype/gallery-river-bend.webp";
  return (
    <section className="relative overflow-hidden lg:grid lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.1fr_1fr]">
      <div className="relative h-[46svh] min-h-72 lg:order-2 lg:h-auto">
        <HeroPhoto desktop={desktop} mobile={mobile} />
        {/* The photo ends in a river bank, not a straight line. */}
        <svg
          viewBox="0 0 400 60"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-px h-12 w-full fill-mist sm:h-20 lg:hidden"
        >
          <path d="M0 22C60 60 120 48 180 30S310-6 400 26V60H0Z" />
        </svg>
        <svg
          viewBox="0 0 60 400"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-y-0 -left-px hidden h-full w-24 fill-mist lg:block"
        >
          <path d="M22 0C60 60 48 120 30 180S-6 310 26 400H0V0Z" />
        </svg>
      </div>
      <div className="wrap relative flex flex-col justify-center pt-4 pb-12 lg:max-w-none lg:py-16 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))]">
        <h1 className="lg:text-[min(6.5rem,7.6vw)]">{data.title}</h1>
        <p className="mt-5 max-w-md text-lg text-moss">{data.subtitle}</p>
        <div id="hero-actions" className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link href={data.primary_cta_href} className="btn btn-main">
            {data.primary_cta_label}
          </Link>
          {data.secondary_cta_label && (
            <Link href={data.secondary_cta_href} className="btn btn-line">
              {data.secondary_cta_label}
            </Link>
          )}
        </div>
        {openDays.length > 0 && (
          <div className="mt-10">
            <h2 className="font-sans text-base font-bold tracking-normal">Next open departures</h2>
            <ul className="mt-2 divide-y divide-reed border-y border-reed">
              {openDays.map((d) => (
                <li key={d.date} className="flex items-center gap-2 py-2">
                  <span className="w-22 shrink-0 whitespace-nowrap text-base">{day(d.date, "short")}</span>
                  <span className="flex flex-wrap gap-1">
                    {d.slots
                      .filter((s) => s.available)
                      .map((s) => (
                        <Link
                          key={s.slot}
                          href={bookUrl({ date: d.date, slot: s.slot })}
                          className="grid min-h-11 min-w-13 place-items-center rounded-md bg-foam px-1.5 text-base font-bold text-river hover:bg-river hover:text-foam"
                        >
                          {time(s.slot)}
                        </Link>
                      ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
