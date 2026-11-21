import React from "react";
import { Shield, Award, Clock, Users, Leaf, Zap } from "lucide-react";

const FEATURES = [
  {
    icon: Shield,
    title: "Safety First",
    desc: "ISO-certified safety equipment, trained guides with wilderness first aid, and comprehensive pre-trip briefings.",
    color: "text-leaf-green",
    bg: "bg-leaf-green/10",
  },
  {
    icon: Award,
    title: "Expert Guides",
    desc: "Our internationally certified guides have navigated the Kelani River thousands of times and know every rapid by name.",
    color: "text-sun-yellow",
    bg: "bg-sun-yellow/10",
  },
  {
    icon: Clock,
    title: "Flexible Schedules",
    desc: "Morning, afternoon, and sunset departures every day of the year. Book online in minutes.",
    color: "text-leaf-green",
    bg: "bg-leaf-green/10",
  },
  {
    icon: Users,
    title: "All Group Sizes",
    desc: "Solo travelers, couples, families, and corporate groups (up to 100+ people). We cater to all.",
    color: "text-sun-yellow",
    bg: "bg-sun-yellow/10",
  },
  {
    icon: Leaf,
    title: "Eco-Responsible",
    desc: "Zero waste policy on the river. We actively support local river conservation and reforestation programs.",
    color: "text-leaf-green",
    bg: "bg-leaf-green/10",
  },
  {
    icon: Zap,
    title: "Instant Booking",
    desc: "Real-time availability, instant email confirmation, and WhatsApp support 24/7.",
    color: "text-sun-yellow",
    bg: "bg-sun-yellow/10",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-20 bg-charcoal-800 relative overflow-hidden">
      {/* Decorative waves top */}
      <div className="absolute top-0 inset-x-0">
        <svg viewBox="0 0 1440 40" className="w-full" preserveAspectRatio="none" fill="#0A0A0A">
          <path d="M0,20 C360,40 1080,0 1440,20 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left: text */}
          <div>
            <span className="section-subtitle">Why Kithulgala Rafting?</span>
            <h2 className="section-title mt-2 mb-6">
              15 Years of <span className="gradient-text">Wild Adventure</span>
            </h2>
            <p className="text-cream/60 leading-relaxed mb-6">
              Nestled in the heart of Sri Lanka's rainforest, Kithulgala has been the backdrop for Bollywood blockbusters, 
              international kayak championships, and thousands of personal adventures. The Kelani River offers 
              everything from serene morning paddles to adrenaline-spiking grade 5 rapids.
            </p>
            <p className="text-cream/60 leading-relaxed mb-8">
              Our team of local guides — born and raised by this river — bring an intimate knowledge of 
              every bend, every rock, and every perfect wave that makes Kithulgala Rafting your 
              <span className="text-sun-yellow"> #1 choice in Sri Lanka.</span>
            </p>

            {/* Mini stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { n: "5,000+", l: "Happy Rafters" },
                { n: "15+", l: "Years Running" },
                { n: "0", l: "Accidents Ever" },
              ].map(({ n, l }) => (
                <div key={l} className="text-center p-4 glass-card">
                  <div className="font-display text-2xl font-bold text-sun-yellow">{n}</div>
                  <div className="text-cream/40 text-xs mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FEATURES.map(({ icon: Icon, title, desc, color, bg }) => (
              <div
                key={title}
                className="glass-card p-5 hover:border-white/20 transition-all group hover:-translate-y-1"
              >
                <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <h4 className="font-semibold text-cream mb-1.5">{title}</h4>
                <p className="text-cream/40 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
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
