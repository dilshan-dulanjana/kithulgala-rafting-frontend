"use client";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Faq } from "@/lib/api";
import type { SectionHeaderData } from "@/lib/defaults";

const FALLBACK_FAQS: Faq[] = [
  { id: "1", question: "Do I need prior rafting experience?", answer: "No experience needed for our Classic and Family packages! Our certified guides brief you thoroughly before the trip.", category: "general", order: 0 },
  { id: "2", question: "What is the minimum age for rafting?", answer: "Family Adventure: 8 years. Classic Rafting: 12 years. Extreme Rapids: 16 years.", category: "general", order: 1 },
  { id: "3", question: "What should I wear and bring?", answer: "Wear light clothes that can get wet and bring a dry change of clothes. We provide all safety equipment.", category: "general", order: 2 },
  { id: "4", question: "What is your cancellation policy?", answer: "Free cancellation up to 48 hours before your trip.", category: "general", order: 3 },
];

export default function FaqSection({
  header,
  faqs,
}: {
  header: SectionHeaderData;
  faqs: Faq[];
}) {
  const [open, setOpen] = useState<number | null>(0);
  const list = faqs.length ? faqs : FALLBACK_FAQS;

  return (
    <section id="faqs" className="py-20 relative">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl relative">
        <div className="text-center mb-12">
          <span className="section-subtitle">{header.eyebrow}</span>
          <h2 className="section-title mt-2">
            {header.title} <span className="gradient-text">{header.highlight}</span>
          </h2>
          {header.subtitle && <p className="text-cream/55 mt-3">{header.subtitle}</p>}
        </div>

        <div className="space-y-3">
          {list.map((faq, i) => (
            <div
              key={faq.id}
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
                  {faq.question}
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
                  <p className="text-cream/65 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
