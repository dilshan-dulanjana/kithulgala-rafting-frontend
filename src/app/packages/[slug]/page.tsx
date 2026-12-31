import { Check, X } from "lucide-react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PriceLine } from "@/components/Packages";
import { Photo } from "@/components/Photo";
import { Rapids } from "@/components/Rapids";
import { Shell } from "@/components/Shell";
import { siteUrl } from "@/lib/config";
import { getPackage } from "@/lib/content";
import { duration, jsonLd, money, packagePrice } from "@/lib/format";
import { bookUrl } from "@/lib/selection";

type Props = PageProps<"/packages/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pkg = await getPackage((await params).slug);
  if (!pkg) return { title: "Package not found" };
  return {
    title: pkg.title,
    description: pkg.summary,
    alternates: { canonical: `/packages/${pkg.slug}` },
    openGraph: { title: pkg.title, description: pkg.summary, images: pkg.images[0]?.url ? [pkg.images[0].url] : undefined },
  };
}

const youtubeId = (url: string) => /(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/.exec(url)?.[1];

export default async function PackagePage({ params }: Props) {
  const pkg = await getPackage((await params).slug);
  if (!pkg) notFound();
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const children = (["FOREIGN", "LOCAL"] as const).map((a) => packagePrice(pkg, a, "CHILD")).filter((p) => p !== undefined);
  const videos = pkg.youtube_urls.map(youtubeId).filter((id) => id !== undefined);

  return (
    <Shell>
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Product",
            name: pkg.title,
            description: pkg.summary,
            image: pkg.images.map((i) => new URL(i.url, siteUrl()).href),
            offers: pkg.pricing
              .filter((p) => p.age_group === "ADULT" && p.amount > 0)
              .map((p) => ({
                "@type": "Offer",
                price: (p.amount / 100).toFixed(2),
                priceCurrency: p.currency,
                url: `${siteUrl()}/packages/${pkg.slug}`,
                availability: "https://schema.org/InStock",
              })),
          }),
        }}
      />
      {pkg.images[0] && (
        <div className="relative h-[42svh] min-h-64 lg:h-[60svh]">
          <Photo src={pkg.images[0].url} alt={pkg.images[0].alt} sizes="100vw" />
        </div>
      )}
      <div className="wrap grid gap-x-16 gap-y-10 py-10 pb-32 lg:grid-cols-[1.6fr_1fr] lg:py-16">
        <div>
          <h1>{pkg.title}</h1>
          <p className="mt-5 max-w-xl text-xl text-moss">{pkg.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Rapids level={pkg.difficulty} />
            <span>{duration(pkg.duration_minutes)}</span>
            <span>Age {pkg.min_age} and over</span>
          </div>
          {pkg.description_html && (
            // Sanitised by the API (nh3) when it is saved.
            <div className="rich mt-10 max-w-prose" dangerouslySetInnerHTML={{ __html: pkg.description_html }} />
          )}
          {pkg.itinerary.length > 0 && (
            <section className="mt-12">
              <h2 className="text-4xl">Your day</h2>
              <ol className="mt-5 border-l-4 border-river">
                {pkg.itinerary.map((step) => (
                  <li key={step} className="py-2.5 pl-5 text-lg">
                    {step}
                  </li>
                ))}
              </ol>
            </section>
          )}
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            {pkg.inclusions.length > 0 && (
              <section>
                <h2 className="text-4xl">Included</h2>
                <ul className="mt-4 space-y-2">
                  {pkg.inclusions.map((x) => (
                    <li key={x} className="flex gap-3">
                      <Check className="mt-0.5 shrink-0 text-river" aria-hidden="true" /> {x}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {pkg.exclusions.length > 0 && (
              <section>
                <h2 className="text-4xl">Not included</h2>
                <ul className="mt-4 space-y-2">
                  {pkg.exclusions.map((x) => (
                    <li key={x} className="flex gap-3">
                      <X className="mt-0.5 shrink-0 text-moss" aria-hidden="true" /> {x}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
          {videos.map((id) => (
            <iframe
              key={id}
              src={`https://www.youtube-nocookie.com/embed/${id}`}
              title={`${pkg.title} video`}
              loading="lazy"
              allowFullScreen
              className="mt-10 aspect-video w-full"
            />
          ))}
          {pkg.images.length > 1 && (
            <ul className="mt-12 grid grid-cols-2 gap-1.5">
              {pkg.images.slice(1).map((img) => (
                <li key={img.url} className="relative aspect-[4/3]">
                  <Photo src={img.url} alt={img.alt} sizes="(min-width: 1024px) 30vw, 50vw" />
                </li>
              ))}
            </ul>
          )}
        </div>
        <aside className="self-start border-t-4 border-ink bg-foam p-6 lg:sticky lg:top-24">
          <p className="mb-3 font-bold">Price per adult</p>
          <PriceLine pkg={pkg} />
          {children.length > 0 && (
            <p className="mt-4 text-moss">Children pay {children.map((p) => money(p.amount, p.currency)).join(" or ")}.</p>
          )}
          <Link href={bookUrl({ package: pkg.slug })} className="btn btn-main mt-6 hidden w-full lg:flex">
            Book {pkg.title}
          </Link>
          <p className="mt-3 text-sm text-moss">You pay at the center on the day.</p>
        </aside>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-reed bg-mist px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <Link href={bookUrl({ package: pkg.slug })} className="btn btn-main w-full">
          Book {pkg.title}
        </Link>
      </div>
    </Shell>
  );
}
