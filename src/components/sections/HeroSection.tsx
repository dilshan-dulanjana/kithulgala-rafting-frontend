"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronDown, Waves, Shield, Clock, Users } from "lucide-react";

const STATS = [
  { value: "5000+", label: "Adventurers", icon: Users },
  { value: "15+", label: "Years Experience", icon: Clock },
  { value: "100%", label: "Safety Record", icon: Shield },
  { value: "4.9★", label: "Guest Rating", icon: Waves },
];

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background with nature overlay */}
      <div className="absolute inset-0 z-0">
        {/* Gradient background simulating jungle+river */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest-green/30 via-charcoal to-charcoal" />
        {/* Animated nature pattern */}
        <div
          className="absolute inset-0 opacity-10 texture-overlay"
          style={{ backgroundSize: "60px 60px" }}
        />
        {/* Radial glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sun-yellow/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[400px] bg-forest-green/20 rounded-full blur-3xl" />
        <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-leaf-green/10 rounded-full blur-3xl" />
      </div>

      {/* Floating leaf elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute text-leaf-green/20 text-4xl"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 20}%`,
              animation: `float ${3 + i * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            🌿
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 max-w-7xl pt-24 pb-20">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-sun-yellow/10 border border-sun-yellow/30 rounded-full mb-6 animate-wave-up">
            <Waves className="w-4 h-4 text-sun-yellow" />
            <span className="text-sun-yellow text-sm font-semibold tracking-wider uppercase">
              Sri Lanka's #1 Rafting Experience
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-cream leading-[1.05] mb-6">
            Ride the
            <br />
            <span className="gradient-text">Wild Rapids</span>
            <br />
            <span className="text-forest-green text-4xl md:text-5xl">of Kithulgala</span>
          </h1>

          {/* Description */}
          <p className="text-cream/70 text-lg md:text-xl max-w-2xl mb-8 leading-relaxed">
            Plunge into the thundering white waters of the Kelani River. 
            From family-friendly floats to heart-pumping extreme rapids — 
            your unforgettable Sri Lankan jungle adventure starts here.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <Link href="/#booking" className="btn-primary text-lg px-8 py-4 group">
              <span>🚣</span>
              Book Your Ride
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <Link href="/#packages" className="btn-outline text-lg px-8 py-4">
              <span>📋</span>
              View Packages
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map(({ value, label, icon: Icon }) => (
              <div
                key={label}
                className="glass-card p-4 text-center group hover:border-sun-yellow/20 transition-all"
              >
                <Icon className="w-5 h-5 text-sun-yellow mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <div className="font-display font-bold text-2xl text-sun-yellow">{value}</div>
                <div className="text-cream/50 text-xs font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-cream/30">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 inset-x-0 z-10 pointer-events-none">
        <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none" fill="#0A0A0A">
          <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
