import React from "react";
import { Calendar, Tag, Zap } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { Event } from "@/lib/api";
import type { SectionHeaderData } from "@/lib/defaults";

const FALLBACK_EVENTS: Event[] = [
  {
    id: "1", title: "Monsoon Rush Festival", slug: "monsoon-rush",
    description: "Special discounts during peak water season. The most exhilarating time to raft!",
    start_date: "2026-06-01", end_date: "2026-12-31", promo_code: "MONSOON20",
    discount_value: 20, status: "ACTIVE",
  },
  {
    id: "2", title: "Corporate Adventure Day", slug: "corporate-day",
    description: "Team building packages for companies. Includes lunch, photography, and certificates.",
    start_date: "2026-12-15", end_date: "2026-12-15", promo_code: "CORP15",
    discount_value: 15, status: "ACTIVE",
  },
];

export default function EventsSection({
  header,
  events,
}: {
  header: SectionHeaderData;
  events: Event[];
}) {
  const list = events.length ? events : FALLBACK_EVENTS;

  return (
    <section id="events" className="py-20 bg-charcoal-800 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative">
        <div className="text-center mb-12">
          <span className="section-subtitle">{header.eyebrow}</span>
          <h2 className="section-title mt-2">
            {header.title} <span className="gradient-text">{header.highlight}</span>
          </h2>
          {header.subtitle && <p className="text-cream/55 mt-3">{header.subtitle}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.slice(0, 3).map((ev) => {
            const pct = ev.discount_value ?? ev.discount_pct ?? 0;
            return (
              <div key={ev.id} className="card-adventure p-6 group">
                {pct > 0 && (
                  <div className="inline-flex items-center gap-1.5 bg-sun-yellow/20 border border-sun-yellow/40 text-sun-yellow px-3 py-1 rounded-full text-sm font-bold mb-4">
                    <Zap className="w-3.5 h-3.5" />
                    {pct}% OFF
                  </div>
                )}
                <h3 className="font-display font-bold text-xl text-cream mb-2 group-hover:text-sun-yellow transition-colors">
                  {ev.title}
                </h3>
                <p className="text-cream/55 text-sm mb-4 leading-relaxed">{ev.description}</p>
                <div className="flex items-center gap-2 text-cream/40 text-xs mb-3">
                  <Calendar className="w-3.5 h-3.5" />
                  {ev.start_date === ev.end_date
                    ? formatDate(ev.start_date)
                    : `${formatDate(ev.start_date)} – ${formatDate(ev.end_date)}`}
                </div>
                {ev.promo_code && (
                  <div className="flex items-center gap-2 p-3 bg-sun-yellow/10 border border-sun-yellow/20 rounded-xl">
                    <Tag className="w-4 h-4 text-sun-yellow" />
                    <span className="text-cream/60 text-sm">Code:</span>
                    <code className="text-sun-yellow font-bold font-mono">{ev.promo_code}</code>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
