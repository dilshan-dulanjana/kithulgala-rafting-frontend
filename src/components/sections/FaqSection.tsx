"use client";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  { q: "Do I need prior rafting experience?", a: "No experience needed for our Classic and Family packages! Our expert guides will brief you thoroughly before the trip. The Extreme package requires basic swimming ability." },
  { q: "What is the minimum age for rafting?", a: "Family Adventure: 8 years. Classic Rafting: 12 years. Extreme Rapids: 16 years. All children must be accompanied by an adult." },
  { q: "What should I wear and bring?", a: "Wear comfortable clothes that can get wet. Bring a change of clothes, sunscreen, and a waterproof bag for valuables. We provide all safety equipment including life jackets, helmets, and paddles." },
  { q: "Is it safe during monsoon season?", a: "We monitor water levels daily. During peak monsoon, the river offers exciting Grade 4-5 rapids for experienced rafters. We may reschedule if conditions are unsafe. Safety is our absolute priority." },
  { q: "Can I book for a large group?", a: "Yes! We accommodate groups of up to 100+ people with advance booking. We offer special corporate packages including team-building activities, lunch, and certificates." },
  { q: "What is your cancellation policy?", a: "Free cancellation up to 48 hours before your trip. Within 48 hours, you'll receive a voucher for another date. No-shows forfeit the booking." },
  { q: "Do you offer photography/video packages?", a: "Yes! Our action photographers will capture your adventure. Photos and videos are available for purchase after your trip. Ask about our photo packages when booking." },
  { q: "How do I get to Kithulgala?", a: "Kithulgala is 95km from Colombo (approx. 2.5 hours by road). We can arrange transport from Colombo, Kandy, or Negombo. Contact us on WhatsApp for transport packages." },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faqs" className="py-20 relative">
      <div className="absolute inset-0 bg-section-gradient pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-4xl relative">
        <div className="text-center mb-12">
          <span className="section-subtitle">Got Questions?</span>
          <h2 className="section-title mt-2">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className={cn(
                "border rounded-xl overflow-hidden transition-all",
                open === i ? "border-sun-yellow/40 bg-sun-yellow/5" : "border-white/10 bg-charcoal-700"
              )}
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left gap-4"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className={cn("font-semibold", open === i ? "text-sun-yellow" : "text-cream")}>
                  {faq.q}
                </span>
                <ChevronDown
                  className={cn(
                    "w-5 h-5 flex-shrink-0 transition-transform",
                    open === i ? "rotate-180 text-sun-yellow" : "text-cream/30"
                  )}
                />
              </button>
              {open === i && (
                <div className="px-5 pb-5">
                  <div className="river-divider mb-4" />
                  <p className="text-cream/60 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
