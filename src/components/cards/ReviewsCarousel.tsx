"use client";
import React, { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { type Review } from "@/lib/api";
import { cn } from "@/lib/utils";

interface ReviewsCarouselProps {
  reviews: Review[];
}

export default function ReviewsCarousel({ reviews }: ReviewsCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay || reviews.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoPlay, reviews.length]);

  if (!reviews.length) return null;

  const prev = () => {
    setAutoPlay(false);
    setCurrent((c) => (c - 1 + reviews.length) % reviews.length);
  };

  const next = () => {
    setAutoPlay(false);
    setCurrent((c) => (c + 1) % reviews.length);
  };

  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Main review */}
      <div className="glass-card p-8 md:p-12 text-center relative overflow-hidden">
        {/* Background quote */}
        <Quote className="absolute top-4 left-4 w-16 h-16 text-sun-yellow/5" />
        <Quote className="absolute bottom-4 right-4 w-16 h-16 text-sun-yellow/5 rotate-180" />

        {/* Stars */}
        <div className="flex items-center justify-center gap-1 mb-5">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={cn(
                "w-5 h-5 transition-all",
                i < (reviews[current]?.rating ?? 5)
                  ? "text-sun-yellow fill-sun-yellow"
                  : "text-cream/20"
              )}
            />
          ))}
        </div>

        {/* Comment */}
        <blockquote className="text-cream/80 text-lg md:text-xl leading-relaxed italic mb-6 relative z-10">
          &ldquo;{reviews[current]?.comment}&rdquo;
        </blockquote>

        {/* Author */}
        <div className="flex items-center justify-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-forest-green to-leaf-green rounded-full flex items-center justify-center font-bold text-cream text-lg">
            {reviews[current]?.customer_name?.[0]?.toUpperCase()}
          </div>
          <div className="text-left">
            <div className="font-semibold text-cream">{reviews[current]?.customer_name}</div>
            <div className="text-cream/40 text-sm flex items-center gap-1">
              <span>🌍</span> {reviews[current]?.country}
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      {reviews.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 w-10 h-10 bg-charcoal border border-white/10 hover:border-sun-yellow/50 rounded-full flex items-center justify-center text-cream hover:text-sun-yellow transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 w-10 h-10 bg-charcoal border border-white/10 hover:border-sun-yellow/50 rounded-full flex items-center justify-center text-cream hover:text-sun-yellow transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-5">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => { setAutoPlay(false); setCurrent(i); }}
                className={cn(
                  "rounded-full transition-all",
                  i === current
                    ? "w-6 h-2 bg-sun-yellow"
                    : "w-2 h-2 bg-white/20 hover:bg-white/40"
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
