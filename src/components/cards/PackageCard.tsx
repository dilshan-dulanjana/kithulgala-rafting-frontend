"use client";
import React from "react";
import Link from "next/link";
import { Clock, Users, AlertTriangle, CheckCircle, ChevronRight } from "lucide-react";
import { type Package } from "@/lib/api";
import { cn, difficultyLabel, difficultyColor, formatPrice } from "@/lib/utils";

const DIFFICULTY_BG: Record<string, string> = {
  EASY: "bg-leaf-green/20 border-leaf-green/40",
  MODERATE: "bg-sun-yellow/20 border-sun-yellow/40",
  HARD: "bg-orange-500/20 border-orange-500/40",
  EXTREME: "bg-red-500/20 border-red-500/40",
};

interface PackageCardProps {
  pkg: Package;
  index?: number;
}

export default function PackageCard({ pkg, index = 0 }: PackageCardProps) {
  const basePrice = pkg.pricing.find(
    (p) => p.audience === "LOCAL" && p.age_group === "ADULT"
  );
  const foreignPrice = pkg.pricing.find(
    (p) => p.audience === "FOREIGN" && p.age_group === "ADULT"
  );

  return (
    <div
      className="card-adventure group"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-forest-green/30">
        {pkg.images[0] ? (
          <img
            src={pkg.images[0].url}
            alt={pkg.images[0].alt || pkg.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-forest-green/50 to-leaf-green/20 flex items-center justify-center">
            <span className="text-6xl opacity-30">🌊</span>
          </div>
        )}
        {/* Overlay */}
        <div className="absolute inset-0 bg-card-gradient" />

        {/* Difficulty badge */}
        <div
          className={cn(
            "absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold border",
            DIFFICULTY_BG[pkg.difficulty]
          )}
        >
          <span className={difficultyColor(pkg.difficulty)}>
            {difficultyLabel(pkg.difficulty)}
          </span>
        </div>

        {/* Price badge */}
        {basePrice && (
          <div className="absolute top-3 right-3 bg-sun-yellow text-charcoal px-3 py-1 rounded-full text-xs font-bold">
            From {formatPrice(basePrice.amount, basePrice.currency)}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display font-bold text-xl text-cream mb-2 group-hover:text-sun-yellow transition-colors">
          {pkg.title}
        </h3>
        <p className="text-cream/50 text-sm leading-relaxed mb-4 line-clamp-2">
          {pkg.summary}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 text-cream/40 text-xs mb-4">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {Math.floor(pkg.duration_minutes / 60)}h {pkg.duration_minutes % 60 > 0 ? `${pkg.duration_minutes % 60}m` : ""}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            Up to {pkg.capacity_per_slot} guests
          </span>
          <span className="flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5" />
            Min age {pkg.min_age}
          </span>
        </div>

        {/* Inclusions preview */}
        {pkg.inclusions.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {pkg.inclusions.slice(0, 3).map((inc) => (
              <span
                key={inc}
                className="flex items-center gap-1 text-xs text-leaf-green bg-leaf-green/10 px-2 py-0.5 rounded-full"
              >
                <CheckCircle className="w-3 h-3" />
                {inc}
              </span>
            ))}
            {pkg.inclusions.length > 3 && (
              <span className="text-xs text-cream/30 px-2 py-0.5">
                +{pkg.inclusions.length - 3} more
              </span>
            )}
          </div>
        )}

        {/* Pricing */}
        {foreignPrice && (
          <div className="text-cream/40 text-xs mb-4">
            Foreign price: {formatPrice(foreignPrice.amount, foreignPrice.currency)}
          </div>
        )}

        {/* CTA */}
        <Link
          href={`/#booking?package=${pkg.id}`}
          className="btn-primary w-full justify-center group/btn"
        >
          Book This Adventure
          <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
