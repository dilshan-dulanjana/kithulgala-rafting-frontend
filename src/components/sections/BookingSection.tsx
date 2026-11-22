import React from "react";
import BookingForm from "@/components/booking/BookingForm";
import type { Package } from "@/lib/api";
import type { BookingSectionData } from "@/lib/defaults";

const FALLBACK_PACKAGES: Package[] = [
  {
    id: "1", title: "Classic Rafting (2h)", slug: "classic",
    summary: "Grade 2-3 rapids, perfect for beginners",
    description_html: "", duration_minutes: 120, difficulty: "MODERATE",
    min_age: 12, capacity_per_slot: 20, slots: ["08:00", "12:00", "15:00"],
    pricing: [
      { audience: "LOCAL", age_group: "ADULT", currency: "LKR", amount: 450000 },
      { audience: "FOREIGN", age_group: "ADULT", currency: "USD", amount: 3500 },
    ],
    inclusions: ["Safety gear", "Guide", "Refreshments"],
    exclusions: [], itinerary: [], images: [], youtube_urls: [],
    status: "PUBLISHED", created_at: "", updated_at: "",
  },
];

export default function BookingSection({
  header,
  packages,
}: {
  header: BookingSectionData;
  packages: Package[];
}) {
  const list = packages.length ? packages : FALLBACK_PACKAGES;

  return (
    <section id="booking" className="py-20 bg-charcoal-800 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative">
        <div className="text-center mb-12">
          <span className="section-subtitle">{header.eyebrow}</span>
          <h2 className="section-title mt-2">
            {header.title} <span className="gradient-text">{header.highlight}</span>
          </h2>
          {header.subtitle && (
            <p className="text-cream/55 mt-4 max-w-xl mx-auto">{header.subtitle}</p>
          )}
        </div>

        <BookingForm packages={list} />

        {header.trust_badges.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-cream/40 text-sm">
            {header.trust_badges.map((b, i) => (
              <span key={i}>✓ {b}</span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
