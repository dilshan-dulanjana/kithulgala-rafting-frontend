import Link from "next/link";
import { day, discount } from "@/lib/format";
import { bookUrl } from "@/lib/selection";
import type { Offer, Package } from "@/lib/types";
import { Photo } from "./Photo";

export function Offers({ offers, packages }: { offers: Offer[]; packages: Package[] }) {
  return (
    <ul className="space-y-8">
      {offers.map((o) => {
        const scope = packages.filter((p) => o.package_ids.includes(p.id));
        const saving = discount(o);
        const today = new Date().toISOString().slice(0, 10);
        return (
          <li
            key={o.id}
            className="ticket flex flex-col bg-helmet [--tear:calc(100%-9.5rem)] md:grid md:grid-cols-[1fr_1.3fr_auto]"
          >
            {o.banner && (
              <div className="relative aspect-video md:aspect-auto md:min-h-80">
                <Photo src={o.banner} alt="" sizes="(min-width: 768px) 35vw, 100vw" />
              </div>
            )}
            <div className={`flex-1 p-6 sm:p-10 ${o.banner ? "" : "md:col-span-2"}`}>
              {saving && (
                <p className="font-display text-[clamp(4.5rem,24vw,8rem)] leading-[0.8] font-black md:text-[6.5rem]">{saving}</p>
              )}
              <h3 className="mt-4 text-4xl">{o.title}</h3>
              {o.description && <p className="mt-3 max-w-prose whitespace-pre-line">{o.description}</p>}
              <p className="mt-3 font-semibold">
                For trips from {day(o.start_date, "short")} to {day(o.end_date)}
                {scope.length > 0 && `, on ${scope.map((p) => p.title).join(" and ")}`}
              </p>
            </div>
            {/* The stub: a dashed tear line, then the code. */}
            <div className="flex h-38 flex-col justify-center gap-2 border-t-2 border-dashed border-ink/50 px-6 md:h-auto md:w-72 md:items-center md:border-t-0 md:border-l-2 md:text-center">
              {o.promo_code && (
                <p className="font-display text-3xl leading-none font-extrabold break-all">
                  <span className="sr-only">Code </span>
                  {o.promo_code}
                </p>
              )}
              <Link
                href={bookUrl({
                  promo: o.promo_code,
                  package: scope[0]?.slug,
                  date: o.start_date > today ? o.start_date : "",
                })}
                className="btn bg-ink text-foam hover:bg-river"
              >
                {o.promo_code ? "Book with this code" : "Book a trip"}
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
