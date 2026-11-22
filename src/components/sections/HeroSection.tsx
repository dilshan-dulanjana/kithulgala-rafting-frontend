"use client";
import React from "react";
import Link from "next/link";
import { ChevronDown, Waves, Shield, Clock, Users, Star, Award } from "lucide-react";
import type { HeroSectionData } from "@/lib/defaults";

const ICON_MAP = {
  users: Users,
  clock: Clock,
  shield: Shield,
  waves: Waves,
  star: Star,
  award: Award,
} as const;

export default function HeroSection({ data }: { data: HeroSectionData }) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        {data.background_image_url && (
          <img
            src={data.background_image_url}
            alt="Kithulgala White Water Rafting"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-br from-forest-green/40 via-charcoal/85 to-charcoal" />
        <div className="absolute inset-0 opacity-10 texture-overlay" style={{ backgroundSize: "60px 60px" }} />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sun-yellow/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6 max-w-7xl pt-24 pb-20">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-sun-yellow/10 border border-sun-yellow/30 rounded-full mb-6 animate-wave-up">
            <Waves className="w-4 h-4 text-sun-yellow" />
            <span className="text-sun-yellow text-sm font-semibold tracking-wider uppercase">
              {data.badge}
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-cream leading-[1.05] mb-6">
            {data.title_line1}
            <br />
            <span className="gradient-text">{data.title_highlight}</span>
            <br />
            <span className="text-leaf-green text-4xl md:text-5xl">{data.title_line3}</span>
          </h1>

          <p className="text-cream/75 text-lg md:text-xl max-w-2xl mb-8 leading-relaxed">
            {data.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <Link href={data.primary_cta_href || "/#booking"} className="btn-primary text-lg px-8 py-4 group">
              {data.primary_cta_label}
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <Link href={data.secondary_cta_href || "/#packages"} className="btn-outline text-lg px-8 py-4">
              {data.secondary_cta_label}
            </Link>
          </div>

          {data.stats.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {data.stats.map((st, idx) => {
                const Icon = ICON_MAP[st.icon as keyof typeof ICON_MAP] ?? Waves;
                return (
                  <div key={idx} className="glass-card p-4 text-center group hover:border-sun-yellow/20 transition-all">
                    <Icon className="w-5 h-5 text-sun-yellow mx-auto mb-2 group-hover:scale-110 transition-transform" />
                    <div className="font-display font-bold text-2xl text-sun-yellow">{st.value}</div>
                    <div className="text-cream/55 text-xs font-medium">{st.label}</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-cream/30">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </div>

      <div className="absolute bottom-0 inset-x-0 z-10 pointer-events-none">
        <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none" fill="#0A0A0A">
          <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
