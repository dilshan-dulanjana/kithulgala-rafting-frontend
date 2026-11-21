import React from "react";
import { api } from "@/lib/api";
import BookingForm from "@/components/booking/BookingForm";
import { Waves } from "lucide-react";

export default async function BookingSection() {
  const packages = await api.packages.list({ status: "PUBLISHED" }).catch(() => []);

  const demoPackages = packages.length ? packages : [
    {
      id: "1", title: "Classic Rafting (2h)", slug: "classic",
      summary: "Grade 2-3 rapids, perfect for beginners",
      description_html: "", duration_minutes: 120, difficulty: "MODERATE" as const,
      min_age: 12, capacity_per_slot: 20,
      slots: ["08:00", "12:00", "15:00"],
      pricing: [
        { audience: "LOCAL" as const, age_group: "ADULT" as const, currency: "LKR", amount: 450000 },
        { audience: "FOREIGN" as const, age_group: "ADULT" as const, currency: "USD", amount: 3500 },
        { audience: "FOREIGN" as const, age_group: "CHILD" as const, currency: "USD", amount: 2000 },
      ],
      inclusions: ["Safety gear", "Guide", "Refreshments"], exclusions: [], itinerary: [],
      images: [], youtube_urls: [], seo: {},
      status: "PUBLISHED" as const, created_at: "", updated_at: "",
    },
    {
      id: "2", title: "Extreme Rapids (3h)", slug: "extreme",
      summary: "Grade 4-5 rapids, for the brave!",
      description_html: "", duration_minutes: 180, difficulty: "EXTREME" as const,
      min_age: 16, capacity_per_slot: 12,
      slots: ["07:00", "13:00"],
      pricing: [
        { audience: "LOCAL" as const, age_group: "ADULT" as const, currency: "LKR", amount: 750000 },
        { audience: "FOREIGN" as const, age_group: "ADULT" as const, currency: "USD", amount: 5500 },
      ],
      inclusions: ["Full gear", "Expert guide", "Lunch", "Photos"], exclusions: [], itinerary: [],
      images: [], youtube_urls: [], seo: {},
      status: "PUBLISHED" as const, created_at: "", updated_at: "",
    },
    {
      id: "3", title: "Family Adventure (1.5h)", slug: "family",
      summary: "Grade 1-2 rapids, fun for all ages",
      description_html: "", duration_minutes: 90, difficulty: "EASY" as const,
      min_age: 8, capacity_per_slot: 25,
      slots: ["09:00", "14:00", "16:00"],
      pricing: [
        { audience: "LOCAL" as const, age_group: "ADULT" as const, currency: "LKR", amount: 350000 },
        { audience: "FOREIGN" as const, age_group: "ADULT" as const, currency: "USD", amount: 2500 },
        { audience: "FOREIGN" as const, age_group: "CHILD" as const, currency: "USD", amount: 1500 },
      ],
      inclusions: ["Life jackets", "Helmets", "Guide", "Snacks"], exclusions: [], itinerary: [],
      images: [], youtube_urls: [], seo: {},
      status: "PUBLISHED" as const, created_at: "", updated_at: "",
    },
  ];

  return (
    <section id="booking" className="py-20 bg-charcoal-800 relative overflow-hidden">
      {/* Top wave */}
      <div className="absolute top-0 inset-x-0">
        <svg viewBox="0 0 1440 40" className="w-full" preserveAspectRatio="none" fill="#0A0A0A">
          <path d="M0,20 C360,40 1080,0 1440,20 L1440,0 L0,0 Z" />
        </svg>
      </div>

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sun-yellow/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="section-subtitle">Reserve Your Spot</span>
          <h2 className="section-title mt-2">
            Book Your <span className="gradient-text">Adventure</span>
          </h2>
          <p className="text-cream/50 mt-4 max-w-xl mx-auto">
            Real-time availability. Instant email confirmation. No deposit required — pay on arrival.
          </p>
        </div>

        <BookingForm packages={demoPackages as Parameters<typeof BookingForm>[0]["packages"]} />

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-cream/30 text-sm">
          <span className="flex items-center gap-2"><span>🔒</span> Secure Booking</span>
          <span className="flex items-center gap-2"><span>✉️</span> Instant Email Confirmation</span>
          <span className="flex items-center gap-2"><span>💬</span> WhatsApp Support</span>
          <span className="flex items-center gap-2"><span>🔄</span> Free Cancellation 48h+</span>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 inset-x-0">
        <svg viewBox="0 0 1440 40" className="w-full" preserveAspectRatio="none" fill="#0A0A0A">
          <path d="M0,20 C360,0 1080,40 1440,20 L1440,40 L0,40 Z" />
        </svg>
      </div>
    </section>
  );
}
