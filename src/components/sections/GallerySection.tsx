import React from "react";
import { api } from "@/lib/api";
import { Camera } from "lucide-react";

export default async function GallerySection() {
  const media = await api.media.list().catch(() => []);

  const demoImages = media.length ? media : [
    { id: "1", url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", alt: "River rafting adventure" },
    { id: "2", url: "https://images.unsplash.com/photo-1534009916851-c89aeb90e5b3?w=800&q=80", alt: "White water rapids" },
    { id: "3", url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80", alt: "Team paddling" },
    { id: "4", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80", alt: "Jungle river" },
    { id: "5", url: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80", alt: "Rafting excitement" },
    { id: "6", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80", alt: "Scenic nature" },
    { id: "7", url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80", alt: "River expedition" },
    { id: "8", url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80", alt: "Adventure travel" },
  ];

  return (
    <section id="gallery" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-section-gradient pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="section-subtitle">Photo Gallery</span>
          <h2 className="section-title mt-2">
            <span className="gradient-text">Captured</span> Moments
          </h2>
          <p className="text-cream/50 mt-4">Every drop tells a story. Here are some of our favorite adventures.</p>
        </div>

        {/* Masonry-style grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {demoImages.map((img, i) => (
            <div
              key={img.id}
              className="break-inside-avoid relative group overflow-hidden rounded-xl"
              style={{ aspectRatio: i % 3 === 0 ? "1/1.4" : i % 3 === 1 ? "1/1" : "1/0.75" }}
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                <Camera className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="text-center mt-10">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex"
          >
            <span>📸</span> Follow Us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
