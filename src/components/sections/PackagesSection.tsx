import React from "react";
import { api } from "@/lib/api";
import PackageCard from "@/components/cards/PackageCard";
import { Waves } from "lucide-react";

export default async function PackagesSection() {
  let packages = await api.packages.list({ status: "PUBLISHED" }).catch(() => []);

  // Fallback demo data if API is not available
  if (!packages.length) {
    packages = [
      {
        id: "1", title: "Classic Rafting", slug: "classic",
        summary: "Perfect for beginners. Navigate grade 2-3 rapids on the Kelani River.",
        description_html: "", duration_minutes: 120, difficulty: "MODERATE",
        min_age: 12, capacity_per_slot: 20, slots: ["08:00", "12:00", "15:00"],
        pricing: [{ audience: "LOCAL", age_group: "ADULT", currency: "LKR", amount: 450000 },
                  { audience: "FOREIGN", age_group: "ADULT", currency: "USD", amount: 3500 }],
        inclusions: ["Safety gear", "Professional guide", "Refreshments"],
        exclusions: [], itinerary: [],
        images: [{ media_id: "1", url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", alt: "Classic Rafting" }],
        youtube_urls: [], seo: {}, status: "PUBLISHED", created_at: "", updated_at: "",
      },
      {
        id: "2", title: "Extreme Rapids", slug: "extreme",
        summary: "Heart-pumping grade 4-5 rapids for experienced thrill-seekers.",
        description_html: "", duration_minutes: 180, difficulty: "EXTREME",
        min_age: 16, capacity_per_slot: 12, slots: ["07:00", "13:00"],
        pricing: [{ audience: "LOCAL", age_group: "ADULT", currency: "LKR", amount: 750000 },
                  { audience: "FOREIGN", age_group: "ADULT", currency: "USD", amount: 5500 }],
        inclusions: ["Full safety gear", "Expert guide", "Lunch", "Photos"],
        exclusions: [], itinerary: [],
        images: [{ media_id: "2", url: "https://images.unsplash.com/photo-1534009916851-c89aeb90e5b3?w=600&q=80", alt: "Extreme Rapids" }],
        youtube_urls: [], seo: {}, status: "PUBLISHED", created_at: "", updated_at: "",
      },
      {
        id: "3", title: "Family Adventure", slug: "family",
        summary: "Fun for the whole family. Safe grade 1-2 rapids with beautiful jungle scenery.",
        description_html: "", duration_minutes: 90, difficulty: "EASY",
        min_age: 8, capacity_per_slot: 25, slots: ["09:00", "14:00", "16:00"],
        pricing: [{ audience: "LOCAL", age_group: "ADULT", currency: "LKR", amount: 350000 },
                  { audience: "FOREIGN", age_group: "ADULT", currency: "USD", amount: 2500 },
                  { audience: "FOREIGN", age_group: "CHILD", currency: "USD", amount: 1500 }],
        inclusions: ["Life jackets", "Helmets", "Guide", "Snacks"],
        exclusions: [], itinerary: [],
        images: [{ media_id: "3", url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80", alt: "Family Adventure" }],
        youtube_urls: [], seo: {}, status: "PUBLISHED", created_at: "", updated_at: "",
      },
    ] as typeof packages;
  }

  return (
    <section id="packages" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-section-gradient pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="river-divider w-16" />
            <Waves className="w-5 h-5 text-sun-yellow" />
            <div className="river-divider w-16" />
          </div>
          <span className="section-subtitle">Our Adventures</span>
          <h2 className="section-title mt-2">
            Choose Your <span className="gradient-text">Rapids</span>
          </h2>
          <p className="text-cream/50 mt-4 max-w-2xl mx-auto">
            From gentle flows to thundering white water — we have the perfect rafting package for every adventurer.
          </p>
        </div>

        {/* Package grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg as typeof packages[0]} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
