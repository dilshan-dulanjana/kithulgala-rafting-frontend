import React from "react";
import BookingExperience from "@/components/booking/BookingExperience";
import type { Activity } from "@/lib/api";
import type { BookingSectionData } from "@/lib/defaults";

const FALLBACK_ACTIVITIES: Activity[] = [
  {
    id: "act-rafting",
    name: "White Water Rafting",
    slug: "white-water-rafting",
    description: "5 km thrilling ride through 5 major rapids & 4 minor rapids on the Kelani River.",
    images: [{ url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", alt: "White Water Rafting" }],
    duration_minutes: 120,
    difficulty: "MODERATE",
    price_local: 450000,
    price_foreign: 3500,
    is_active: true,
    order: 0,
  },
  {
    id: "act-canyoning",
    name: "Waterfall Canyoning",
    slug: "waterfall-canyoning",
    description: "Slide down natural rock water slides and jump into crystal-clear jungle pools.",
    images: [{ url: "https://images.unsplash.com/photo-1534009916851-c89aeb90e5b3?w=600&q=80", alt: "Waterfall Canyoning" }],
    duration_minutes: 90,
    difficulty: "HARD",
    price_local: 350000,
    price_foreign: 2800,
    is_active: true,
    order: 1,
  },
  {
    id: "act-confidence",
    name: "Confidence Jump & Stream Sliding",
    slug: "confidence-jump",
    description: "Safe guided rock jumps and natural river sliding in Kithulgala rainforest.",
    images: [{ url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80", alt: "Confidence Jump" }],
    duration_minutes: 60,
    difficulty: "EASY",
    price_local: 250000,
    price_foreign: 2000,
    is_active: true,
    order: 2,
  },
];

export default function BookingSection({
  header,
  activities,
}: {
  header: BookingSectionData;
  activities: Activity[];
}) {
  const list = activities.length ? activities : FALLBACK_ACTIVITIES;

  return (
    <section id="booking" className="py-20 bg-charcoal-800 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative">
        <div className="text-center mb-12">
          <span className="section-subtitle">{header.eyebrow}</span>
          <h2 className="section-title mt-2">
            {header.title} <span className="gradient-text">{header.highlight}</span>
          </h2>
          {header.subtitle && (
            <p className="text-cream/55 mt-4 max-w-2xl mx-auto">{header.subtitle}</p>
          )}
        </div>

        <BookingExperience activities={list} />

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
