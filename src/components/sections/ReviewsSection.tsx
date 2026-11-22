import React from "react";
import { Star } from "lucide-react";
import ReviewsCarousel from "@/components/cards/ReviewsCarousel";
import type { Review } from "@/lib/api";
import type { SectionHeaderData } from "@/lib/defaults";

const FALLBACK_REVIEWS: Review[] = [
  {
    id: "1", customer_name: "James Mitchell", country: "United Kingdom", rating: 5,
    comment: "Absolutely incredible! The guides were professional, the rapids were thrilling, and the jungle scenery was breathtaking.",
    is_featured: true, source: "google", created_at: "",
  },
  {
    id: "2", customer_name: "Priya Sharma", country: "India", rating: 5,
    comment: "We did the family package with our kids. Everyone had an amazing time and felt completely safe!",
    is_featured: true, source: "tripadvisor", created_at: "",
  },
];

export default function ReviewsSection({
  header,
  reviews,
}: {
  header: SectionHeaderData;
  reviews: Review[];
}) {
  const list = reviews.length ? reviews : FALLBACK_REVIEWS;
  const avg = list.reduce((s, r) => s + r.rating, 0) / (list.length || 1);

  return (
    <section id="reviews" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative">
        <div className="text-center mb-14">
          <span className="section-subtitle">{header.eyebrow}</span>
          <h2 className="section-title mt-2">
            {header.title} <span className="gradient-text">{header.highlight}</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-5">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`w-5 h-5 ${s <= Math.round(avg) ? "text-sun-yellow fill-sun-yellow" : "text-cream/20"}`}
                />
              ))}
            </div>
            <span className="text-cream font-bold text-xl">{avg.toFixed(1)}</span>
          </div>
        </div>
        <ReviewsCarousel reviews={list} />
      </div>
    </section>
  );
}
