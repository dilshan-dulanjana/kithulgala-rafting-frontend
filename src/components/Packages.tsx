import Link from "next/link";
import { duration, money, packagePrice } from "@/lib/format";
import { bookUrl } from "@/lib/selection";
import type { Package } from "@/lib/types";
import { Photo } from "./Photo";
import { Rapids } from "./Rapids";
import { Wave } from "./Wave";

export function PriceLine({ pkg }: { pkg: Package }) {
  const visitor = packagePrice(pkg, "FOREIGN");
  const local = packagePrice(pkg, "LOCAL");
  if (!visitor && !local) return <p>Ask us for the price</p>;
  return (
    <dl className="flex gap-8">
      {visitor && (
        <div>
          <dt className="text-sm text-moss">Visitors</dt>
          <dd className="font-display text-3xl leading-none font-extrabold">
            {money(visitor.amount, visitor.currency)}
          </dd>
        </div>
      )}
      {local && (
        <div>
          <dt className="text-sm text-moss">Sri Lankans</dt>
          <dd className="font-display text-3xl leading-none font-extrabold">{money(local.amount, local.currency)}</dd>
        </div>
      )}
    </dl>
  );
}

/**
 * Each photo holds still while its details rise over it like water: a swell for an easy trip,
 * sharp waves for a hard one. Only the photo is ever covered, never a link.
 */
export function PackageList({ packages }: { packages: Package[] }) {
  return (
    <ul>
      {packages.map((pkg, i) => (
        <li key={pkg.id} className="relative isolate">
          <div className="sticky top-16 h-[52svh] min-h-72 overflow-hidden bg-river md:h-[74svh]">
            {pkg.images[0] && <Photo src={pkg.images[0].url} alt="" sizes="100vw" />}
          </div>
          {/* Neighbours differ, so each trip reads as its own place. */}
          <div className={`relative ${i % 2 ? "bg-shallow text-shallow" : "bg-foam text-foam"}`}>
            <Wave level={pkg.difficulty} side="top" className="h-14 md:h-24" />
            <div className="wrap grid gap-x-16 pt-2 pb-16 text-ink md:grid-cols-[1.4fr_1fr] md:pt-6 md:pb-20">
              <div>
                <h3 className="text-[clamp(3rem,13vw,4.5rem)] leading-[0.94] md:text-[clamp(4.5rem,9vw,8rem)] md:leading-[0.88]">
                  <Link href={`/packages/${pkg.slug}`} className="hover:text-river">
                    {pkg.title}
                  </Link>
                </h3>
                <p className="mt-3 max-w-prose text-lg leading-snug text-moss md:mt-5 md:text-xl">{pkg.summary}</p>
              </div>
              <div className="self-end">
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
                  <Rapids level={pkg.difficulty} />
                  <span>{duration(pkg.duration_minutes)}</span>
                  <span>Age {pkg.min_age} and over</span>
                </div>
                <div className="mt-5">
                  <PriceLine pkg={pkg} />
                  <p className="mt-1 text-sm text-moss">per adult</p>
                </div>
                <div className="mt-5 flex gap-3">
                  <Link href={bookUrl({ package: pkg.slug })} className="btn btn-main flex-1 sm:flex-none sm:px-10">
                    Book<span className="sr-only"> {pkg.title}</span>
                  </Link>
                  <Link href={`/packages/${pkg.slug}`} className="btn btn-line flex-1 sm:flex-none">
                    Details<span className="sr-only"> of {pkg.title}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
