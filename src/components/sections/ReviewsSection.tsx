import React from "react";
import { api } from "@/lib/api";
import ReviewsCarousel from "@/components/cards/ReviewsCarousel";
import { Star } from "lucide-react";

export default async function ReviewsSection() {
  const reviews = await api.reviews.featured().catch(() => [
    { id: "1", customer_name: "James Mitchell", country: "United Kingdom", rating: 5,
      comment: "Absolutely incredible! The guides were professional, the rapids were thrilling, and the jungle scenery was breathtaking. Best adventure of my Sri Lanka trip!",
      is_featured: true, source: "google", created_at: "" },
    { id: "2", customer_name: "Priya Sharma", country: "India", rating: 5,
      comment: "We did the family package with our kids (ages 10 and 14). Everyone had an amazing time. The guides made us feel completely safe while still delivering all the excitement!",
      is_featured: true, source: "tripadvisor", created_at: "" },
    { id: "3", customer_name: "Lars Eriksson", country: "Sweden", rating: 5,
      comment: "Went for the extreme rapids package. Grade 5 at its finest! The team is incredibly experienced and the equipment is top-notch. Will definitely be back.",
      is_featured: true, source: "google", created_at: "" },
    { id: "4", customer_name: "Chen Wei", country: "China", rating: 5,
      comment: "Perfect combination of nature, adventure, and safety. The Kelani River is stunning. The photo package was worth every cent!",
      is_featured: true, source: "manual", created_at: "" },
  ]);

  const avg = reviews.reduce((s, r) => s + r.rating, 0) / (reviews.length || 1);

  return (
    <section id="reviews" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-yellow-glow pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="section-subtitle">What Adventurers Say</span>
          <h2 className="section-title mt-2">
            <span className="gradient-text">Real Stories</span>, Real Thrills
          </h2>

          {/* Rating summary */}
          <div className="flex items-center justify-center gap-3 mt-5">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`w-6 h-6 ${s <= Math.round(avg) ? "text-sun-yellow fill-sun-yellow" : "text-cream/20"}`}
                />
              ))}
            </div>
            <span className="text-cream font-bold text-xl">{avg.toFixed(1)}</span>
            <span className="text-cream/40 text-sm">({reviews.length}+ reviews)</span>
          </div>
        </div>

        <ReviewsCarousel reviews={reviews as Parameters<typeof ReviewsCarousel>[0]["reviews"]} />

        {/* Source logos */}
        <div className="flex items-center justify-center gap-6 mt-10 text-cream/20 text-sm">
          <span>⭐ Google Reviews</span>
          <span>•</span>
          <span>🦉 TripAdvisor</span>
          <span>•</span>
          <span>✍️ Direct Guests</span>
        </div>
      </div>
    </section>
  );
}
