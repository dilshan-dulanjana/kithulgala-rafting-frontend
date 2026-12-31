import { getImageProps } from "next/image";
import Link from "next/link";
import { day, time } from "@/lib/format";
import { bookUrl } from "@/lib/selection";
import type { CalendarDay, Sections } from "@/lib/types";
import { LiveWater } from "./LiveWater";
import { canOptimise } from "./Photo";
import { StillButton } from "./StillButton";
import { Wave } from "./Wave";

function HeroPhoto({ desktop, mobile }: { desktop: string; mobile: string }) {
  // A tall photo for phones and a wide one for larger screens; the browser downloads only one.
  const base = { alt: "", fetchPriority: "high" as const, loading: "eager" as const };
  const wide = getImageProps({
    ...base,
    src: desktop,
    width: 1672,
    height: 941,
    sizes: "100vw",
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
      <img {...tall} className="absolute inset-0 size-full object-cover object-[50%_100%] lg:object-[80%_50%]" />
    </picture>
  );
}

/** The title sits in the trees above the water, so the photo and its river stay in view. */
export function Hero({ data, openDays }: { data: Sections["hero"]; openDays: CalendarDay[] }) {
  const desktop = data.background_image_url || "/rafting-banner.webp";
  const mobile = data.mobile_image_url || data.background_image_url || "/prototype/gallery-river-bend.webp";
  // Staff can write any title. A long one gets smaller type, so the raft is never covered.
  const size = data.title.length > 45 ? "text-[clamp(2.75rem,12vw,6rem)]" : "text-[clamp(3.5rem,17.5vw,9rem)]";
  return (
    <>
      <section className="relative -mt-16 flex min-h-[max(42rem,96svh)] flex-col overflow-hidden bg-ink text-foam lg:min-h-svh lg:justify-center">
        <div className="absolute inset-0">
          <HeroPhoto desktop={desktop} mobile={mobile} />
          <LiveWater />
          <div className="absolute inset-0 bg-linear-to-b from-ink/90 via-ink/60 via-45% to-transparent to-70% lg:bg-linear-to-r lg:from-ink/85 lg:via-ink/45 lg:to-transparent" />
          <div className="absolute inset-x-0 top-0 hidden h-40 bg-linear-to-b from-ink/80 to-transparent lg:block" />
        </div>
        <div className="wrap relative pt-24 lg:pt-16 lg:pb-24">
          <h1 className={`max-w-[11ch] ${size}`}>{data.title}</h1>
          <p className="mt-5 max-w-md text-lg lg:text-xl">{data.subtitle}</p>
          <div id="hero-actions" className="mt-6 flex gap-3">
            <Link href={data.primary_cta_href} className="btn btn-main px-5 sm:px-8">
              {data.primary_cta_label}
            </Link>
            {data.secondary_cta_label && (
              <Link href={data.secondary_cta_href} className="btn btn-light px-5 sm:px-8">
                {data.secondary_cta_label}
              </Link>
            )}
          </div>
        </div>
        <Wave level="MODERATE" className="text-mist" />
        <div className="absolute right-4 bottom-14 sm:right-8 sm:bottom-20">
          <StillButton />
        </div>
      </section>
      {openDays.length > 0 && <Departures days={openDays} />}
    </>
  );
}

function Departures({ days }: { days: CalendarDay[] }) {
  return (
    <section aria-labelledby="departures" className="wrap pt-6 pb-4 lg:pt-8">
      <h2 id="departures" className="text-3xl sm:text-4xl">
        Next open departures
      </h2>
      <ul className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-3">
        {days.map((d) => (
          <li key={d.date} className="border-t-4 border-ink pt-3">
            <p className="text-lg font-bold">{day(d.date, "short")}</p>
            <ul className="mt-2 grid grid-cols-4 gap-1.5">
              {d.slots
                .filter((s) => s.available)
                .map((s) => (
                  <li key={s.slot}>
                    <Link
                      href={bookUrl({ date: d.date, slot: s.slot })}
                      className="grid min-h-12 place-items-center rounded-md bg-river px-1 text-center text-base leading-tight font-bold text-foam hover:bg-helmet hover:text-ink"
                    >
                      <span>
                        <span className="sr-only">Book {day(d.date, "short")} at </span>
                        {time(s.slot)}
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
