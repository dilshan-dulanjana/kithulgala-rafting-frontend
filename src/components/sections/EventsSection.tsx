import React from "react";
import { api } from "@/lib/api";
import { Calendar, Tag, Zap } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default async function EventsSection() {
  const events = await api.events.list().catch(() => [
    {
      id: "1", title: "Monsoon Rush Festival", description: "Special discounts during peak water season. The most exhilarating time to raft!",
      start_date: "2026-06-01", end_date: "2026-08-31", promo_code: "MONSOON20",
      discount_pct: 20, is_active: true,
    },
    {
      id: "2", title: "Corporate Adventure Day", description: "Team building packages for companies. Includes lunch, photography, and certificates.",
      start_date: "2026-12-15", end_date: "2026-12-15", promo_code: "CORP15",
      discount_pct: 15, is_active: true,
    },
    {
      id: "3", title: "New Year Sunrise Paddle", description: "Welcome 2027 with a magical dawn rafting experience. Limited spots available!",
      start_date: "2027-01-01", end_date: "2027-01-01", promo_code: "NY2027",
      discount_pct: 10, is_active: true,
    },
  ]);

  const active = events.filter((e) => e.is_active);
  if (!active.length) return null;

  return (
    <section id="events" className="py-20 bg-charcoal-800 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0">
        <svg viewBox="0 0 1440 40" className="w-full" preserveAspectRatio="none" fill="#0A0A0A">
          <path d="M0,20 C360,40 1080,0 1440,20 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative">
        <div className="text-center mb-12">
          <span className="section-subtitle">Special Offers</span>
          <h2 className="section-title mt-2">
            Upcoming <span className="gradient-text">Events</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {active.slice(0, 3).map((event) => (
            <div key={event.id} className="card-adventure p-6 group">
              {/* Discount badge */}
              {event.discount_pct && (
                <div className="inline-flex items-center gap-1.5 bg-sun-yellow/20 border border-sun-yellow/40 text-sun-yellow px-3 py-1 rounded-full text-sm font-bold mb-4">
                  <Zap className="w-3.5 h-3.5" />
                  {event.discount_pct}% OFF
                </div>
              )}

              <h3 className="font-display font-bold text-xl text-cream mb-2 group-hover:text-sun-yellow transition-colors">
                {event.title}
              </h3>
              <p className="text-cream/50 text-sm mb-4 leading-relaxed">{event.description}</p>

              <div className="flex items-center gap-2 text-cream/40 text-xs mb-3">
                <Calendar className="w-3.5 h-3.5" />
                {event.start_date === event.end_date
                  ? formatDate(event.start_date)
                  : `${formatDate(event.start_date)} – ${formatDate(event.end_date)}`
                }
              </div>

              {event.promo_code && (
                <div className="flex items-center gap-2 p-3 bg-sun-yellow/10 border border-sun-yellow/20 rounded-xl">
                  <Tag className="w-4 h-4 text-sun-yellow" />
                  <span className="text-cream/60 text-sm">Use code: </span>
                  <code className="text-sun-yellow font-bold font-mono tracking-wider">{event.promo_code}</code>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0">
        <svg viewBox="0 0 1440 40" className="w-full" preserveAspectRatio="none" fill="#0A0A0A">
          <path d="M0,20 C360,0 1080,40 1440,20 L1440,40 L0,40 Z" />
        </svg>
      </div>
    </section>
  );
}
