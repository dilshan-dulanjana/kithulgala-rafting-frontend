import { MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { ActivityPicker } from "@/components/ActivityPicker";
import { Gallery } from "@/components/Gallery";
import { Heading } from "@/components/Heading";
import { Hero } from "@/components/Hero";
import { Offers } from "@/components/Offers";
import { PackageList } from "@/components/Packages";
import { Photo } from "@/components/Photo";
import { RiverSteps } from "@/components/RiverSteps";
import { Shell } from "@/components/Shell";
import { StickyBook } from "@/components/StickyBook";
import { Wave } from "@/components/Wave";
import { siteUrl } from "@/lib/config";
import * as content from "@/lib/content";
import { day, jsonLd, whatsapp } from "@/lib/format";

/** Ratings are counted in helmets. */
const Helmet = () => (
  <svg viewBox="0 0 24 20" aria-hidden="true" className="h-6 w-7">
    <path d="M2 14a10 11 0 0 1 20 0v3H2z" className="fill-helmet" />
    <path d="M8 13V6M12 12V4.5M16 13V6M1 17.5h22" strokeWidth="1.8" strokeLinecap="round" className="stroke-ink" />
  </svg>
);

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [s, settings, activities, packages, offers, gallery, videos, reviews, faqs, posts, openDays, nonce] =
    await Promise.all([
      content.getSections(),
      content.getSettings(),
      content.getActivities(),
      content.getPackages(),
      content.getOffers(),
      content.getGallery(),
      content.getVideos(),
      content.getReviews(),
      content.getFaqs(),
      content.getPosts(),
      content.getNextOpenDays(),
      headers().then((h) => h.get("x-nonce") ?? undefined),
    ]);
  const chat = settings.whatsapp_number || settings.phone_number;
  const whatsappUrl = chat ? whatsapp(chat, "Hello, I have a question about rafting in Kithulgala.") : "";

  return (
    <Shell overHero={s.hero.visible}>
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "SportsActivityLocation",
            name: "Kithulgala Rafting",
            url: siteUrl(),
            description: settings.seo_description,
            telephone: settings.phone_number || undefined,
            email: settings.email || undefined,
            address: { "@type": "PostalAddress", streetAddress: settings.address, addressCountry: "LK" },
          }),
        }}
      />
      {s.hero.visible && <Hero data={s.hero} openDays={openDays} />}

      {s.events.visible && offers.length > 0 && (
        <section id="events" className="wrap band">
          <Heading {...s.events} />
          <Offers offers={offers} packages={packages} />
        </section>
      )}

      {s.packages.visible && packages.length > 0 && (
        <section id="packages" className="bg-foam">
          <div className="bg-mist">
            <div className="wrap pt-16 pb-2 sm:pt-24">
              <Heading {...s.packages} />
            </div>
          </div>
          <PackageList packages={packages} />
        </section>
      )}

      {s.activities.visible && activities.length > 0 && (
        <section id="activities" className="relative bg-river text-foam [&_h2+p]:text-reed">
          <div className="wrap band pb-32 sm:pb-44">
            <Heading {...s.activities} />
            <ActivityPicker activities={activities} />
          </div>
          <Wave level="MODERATE" className="text-mist" />
        </section>
      )}

      {s.steps.visible && s.steps.steps.length > 0 && (
        <section id="steps" className="wrap band">
          <Heading {...s.steps} />
          <RiverSteps steps={s.steps.steps} />
        </section>
      )}

      {s.gallery.visible && gallery.length + videos.length > 0 && (
        <section id="gallery" className="band overflow-hidden pt-0">
          <div className="wrap">
            <Heading {...s.gallery} />
          </div>
          {gallery.length > 0 && <Gallery items={gallery} />}
          {videos.length > 0 && (
            <ul className="wrap mt-10 grid gap-4 md:grid-cols-2">
              {videos.slice(0, 4).map((v) => (
                <li key={v.id}>
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.youtube_id}`}
                    title={v.title}
                    loading="lazy"
                    allowFullScreen
                    className="aspect-video w-full"
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {s.about.visible && (
        <section id="about" className="bg-foam">
          <div className="wrap band grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
            <div className="self-start lg:sticky lg:top-28">
              <h2>{s.about.title}</h2>
              <div className="mt-6 space-y-4 text-lg text-moss">
                {s.about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {s.about.image_url && (
                <div className="relative mt-8 aspect-[4/3]">
                  <Photo src={s.about.image_url} alt="" sizes="(min-width: 1024px) 40vw, 100vw" />
                </div>
              )}
            </div>
            <dl className="divide-y divide-reed border-y border-reed self-start">
              {s.about.features.map((f) => (
                <div key={f.title} className="py-6">
                  <dt className="font-display text-4xl leading-none font-extrabold sm:text-5xl">{f.title}</dt>
                  <dd className="mt-3 text-lg text-moss">{f.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {s.reviews.visible && reviews.length > 0 && (
        <section id="reviews" className="band overflow-hidden">
          <div className="wrap">
            <Heading {...s.reviews} />
          </div>
          <ul
            tabIndex={0} // so the arrow keys can scroll it
            aria-label={s.reviews.title}
            className="flex snap-x snap-mandatory gap-8 overflow-x-auto px-5 pb-4 sm:gap-16 sm:px-8 xl:px-[calc((100vw-72rem)/2+2rem)]">
            {reviews.map((r) => (
              <li key={r.id} className="flex w-[86vw] max-w-2xl shrink-0 snap-center flex-col">
                <p className="flex gap-1.5" role="img" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: r.rating }, (_, i) => (
                    <Helmet key={i} />
                  ))}
                </p>
                <blockquote className="mt-4 text-2xl leading-snug font-semibold whitespace-pre-line sm:text-3xl">{r.comment}</blockquote>
                <p className="mt-4 font-bold">
                  {r.customer_name}
                  {r.country && <span className="font-normal text-moss">, {r.country}</span>}
                </p>
                {r.is_verified && <p className="text-sm text-river">Rafted with us</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {s.faq.visible && faqs.length > 0 && (
        <section id="faq" className="wrap band">
          <Heading {...s.faq} />
          <div className="max-w-3xl divide-y divide-reed border-y border-reed">
            {faqs.map((f) => (
              <details key={f.id} className="group">
                <summary className="flex min-h-16 list-none items-center justify-between gap-4 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <span aria-hidden="true" className="text-3xl leading-none font-normal text-river group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-6 whitespace-pre-line text-moss">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {s.blog.visible && posts.length > 0 && (
        <section id="blog" className="bg-foam">
          <div className="wrap band">
            <Heading {...s.blog} />
            <ul className="grid gap-10 md:grid-cols-3">
              {posts.slice(0, 6).map((p) => (
                <li key={p.id}>
                  <Link href={`/blog/${p.slug}`} className="group block">
                    {p.cover_image && (
                      <span className="relative mb-4 block aspect-[3/2] overflow-hidden">
                        <Photo src={p.cover_image} alt="" sizes="(min-width: 768px) 33vw, 100vw" />
                      </span>
                    )}
                    <h3 className="group-hover:text-river">{p.title}</h3>
                    <p className="mt-2 text-moss">{p.summary}</p>
                    {p.published_at && <p className="mt-2 text-sm text-moss">{day(p.published_at)}</p>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {s.contact.visible && (
        <section id="contact" className="relative bg-river text-foam [&_h2+p]:text-reed">
         <div className="wrap band pb-28 sm:pb-40">
          <Heading {...s.contact} />
          <ul className="grid gap-3 text-lg sm:grid-cols-3">
            {whatsappUrl && (
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-main w-full">
                  <MessageCircle aria-hidden="true" /> WhatsApp us
                </a>
              </li>
            )}
            {settings.phone_number && (
              <li>
                <a href={`tel:${settings.phone_number.replace(/[^+\d]/g, "")}`} className="btn btn-light w-full">
                  <Phone aria-hidden="true" /> {settings.phone_number}
                </a>
              </li>
            )}
            <li>
              <a
                href={
                  settings.google_maps_url ||
                  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address || "Kithulgala, Sri Lanka")}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-light w-full"
              >
                <MapPin aria-hidden="true" /> Open the map
              </a>
            </li>
          </ul>
          <address className="mt-6 not-italic">
            {settings.address}
            {settings.email && (
              <>
                <br />
                <a href={`mailto:${settings.email}`} className="font-semibold underline underline-offset-4 hover:text-helmet">
                  {settings.email}
                </a>
              </>
            )}
          </address>
         </div>
         <Wave level="MODERATE" className="text-ink" />
        </section>
      )}
      <StickyBook whatsappUrl={whatsappUrl} />
    </Shell>
  );
}
