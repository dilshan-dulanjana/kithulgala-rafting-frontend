import Link from "next/link";
import { duration, money, packagePrice } from "@/lib/format";
import { bookUrl } from "@/lib/selection";
import type { Package } from "@/lib/types";
import { Photo } from "./Photo";
import { Rapids } from "./Rapids";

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

export function PackageList({ packages }: { packages: Package[] }) {
  return (
    <ul className="space-y-14 sm:space-y-20">
      {packages.map((pkg, i) => (
        <li key={pkg.id} className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
          {pkg.images[0] && (
            <Link
              href={`/packages/${pkg.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              className={`relative -mx-5 block aspect-[4/3] overflow-hidden sm:mx-0 ${i % 2 ? "md:order-2" : ""}`}
            >
              <Photo src={pkg.images[0].url} alt="" sizes="(min-width: 768px) 50vw, 100vw" />
            </Link>
          )}
          <div>
            <h3 className="text-4xl sm:text-5xl">
              <Link href={`/packages/${pkg.slug}`} className="hover:text-river">
                {pkg.title}
              </Link>
            </h3>
            <p className="mt-3 text-lg text-moss">{pkg.summary}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Rapids level={pkg.difficulty} />
              <span>{duration(pkg.duration_minutes)}</span>
              <span>Age {pkg.min_age} and over</span>
            </div>
            <div className="mt-5">
              <PriceLine pkg={pkg} />
              <p className="mt-1 text-sm text-moss">per adult</p>
            </div>
            <div className="mt-6 flex gap-3">
              <Link href={bookUrl({ package: pkg.slug })} className="btn btn-main flex-1 sm:flex-none">
                Book<span className="sr-only"> {pkg.title}</span>
              </Link>
              <Link href={`/packages/${pkg.slug}`} className="btn btn-line flex-1 sm:flex-none">
                Details<span className="sr-only"> of {pkg.title}</span>
              </Link>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
