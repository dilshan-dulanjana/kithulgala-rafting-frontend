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
          <li key={o.id} className="grid overflow-hidden bg-helmet md:grid-cols-[1fr_1.2fr]">
            {o.banner && (
              <div className="relative aspect-video md:aspect-auto md:min-h-72">
                <Photo src={o.banner} alt="" sizes="(min-width: 768px) 45vw, 100vw" />
              </div>
            )}
            <div className="p-6 sm:p-10">
              {saving && <p className="font-display text-6xl leading-none font-black sm:text-7xl">{saving}</p>}
              <h3 className="mt-2 text-3xl">{o.title}</h3>
              {o.description && <p className="mt-3 max-w-prose whitespace-pre-line">{o.description}</p>}
              <p className="mt-3 font-semibold">
                For trips from {day(o.start_date, "short")} to {day(o.end_date)}
                {scope.length > 0 && `, on ${scope.map((p) => p.title).join(" and ")}`}
              </p>
              <Link
                href={bookUrl({
                  promo: o.promo_code,
                  package: scope[0]?.slug,
                  date: o.start_date > today ? o.start_date : "",
                })}
                className="btn mt-6 bg-ink text-foam hover:bg-river"
              >
                {o.promo_code ? `Book with code ${o.promo_code}` : "Book a trip"}
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
