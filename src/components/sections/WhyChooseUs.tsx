import React from "react";
import { Shield, Award, Clock, Users, Leaf, Zap, Waves, Star } from "lucide-react";
import type { AboutSectionData } from "@/lib/defaults";

const ICON_MAP = {
  shield: Shield,
  award: Award,
  clock: Clock,
  users: Users,
  leaf: Leaf,
  zap: Zap,
  waves: Waves,
  star: Star,
} as const;

export default function WhyChooseUs({ data }: { data: AboutSectionData }) {
  return (
    <section id="about" className="py-20 bg-charcoal-800 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0">
        <svg viewBox="0 0 1440 40" className="w-full" preserveAspectRatio="none" fill="#0A0A0A">
          <path d="M0,20 C360,40 1080,0 1440,20 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="section-subtitle">{data.eyebrow}</span>
            <h2 className="section-title mt-2 mb-6">
              {data.title} <span className="gradient-text">{data.highlight}</span>
            </h2>
            {data.paragraphs.map((p, i) => (
              <p key={i} className="text-cream/65 leading-relaxed mb-5">
                {p}
              </p>
            ))}

            {data.mini_stats.length > 0 && (
              <div className="grid grid-cols-3 gap-4 mt-6">
                {data.mini_stats.map((st, idx) => (
                  <div key={idx} className="text-center p-4 glass-card">
                    <div className="font-display text-2xl font-bold text-sun-yellow">{st.value}</div>
                    <div className="text-cream/45 text-xs mt-1">{st.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.features.map((feat, idx) => {
              const Icon = ICON_MAP[feat.icon as keyof typeof ICON_MAP] ?? Shield;
              const isGreen = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className="glass-card p-5 hover:border-white/20 transition-all group hover:-translate-y-1"
                >
                  <div
                    className={`w-10 h-10 ${
                      isGreen ? "bg-leaf-green/10" : "bg-sun-yellow/10"
                    } rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className={`w-5 h-5 ${isGreen ? "text-leaf-green" : "text-sun-yellow"}`} />
                  </div>
                  <h4 className="font-semibold text-cream mb-1.5">{feat.title}</h4>
                  <p className="text-cream/45 text-sm leading-relaxed">{feat.description}</p>
                </div>
              );
            })}
          </div>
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
