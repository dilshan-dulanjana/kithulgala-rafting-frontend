import React from "react";
import { Camera } from "lucide-react";
import type { MediaItem } from "@/lib/api";
import type { GallerySectionData } from "@/lib/defaults";

const FALLBACK_IMAGES: MediaItem[] = [
  { id: "1", url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", alt: "River rafting adventure" },
  { id: "2", url: "https://images.unsplash.com/photo-1534009916851-c89aeb90e5b3?w=800&q=80", alt: "White water rapids" },
  { id: "3", url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80", alt: "Team paddling" },
  { id: "4", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80", alt: "Jungle river" },
  { id: "5", url: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80", alt: "Rafting excitement" },
  { id: "6", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80", alt: "Scenic nature" },
];

export default function GallerySection({
  header,
  media,
}: {
  header: GallerySectionData;
  media: MediaItem[];
}) {
  const images = media.length ? media : FALLBACK_IMAGES;

  return (
    <section id="gallery" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative">
        <div className="text-center mb-14">
          <span className="section-subtitle">{header.eyebrow}</span>
          <h2 className="section-title mt-2">
            {header.title} <span className="gradient-text">{header.highlight}</span>
          </h2>
          {header.subtitle && <p className="text-cream/55 mt-4">{header.subtitle}</p>}
        </div>

        <div className="columns-2 md:columns-3 gap-3 space-y-3">
          {images.map((img, i) => (
            <div
              key={img.id}
              className="break-inside-avoid relative group overflow-hidden rounded-xl"
              style={{ aspectRatio: i % 3 === 0 ? "1/1.25" : i % 3 === 1 ? "1/1" : "1/0.8" }}
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
                <Camera className="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>

        {header.instagram_url && (
          <div className="text-center mt-10">
            <a
              href={header.instagram_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex"
            >
              Follow Us on Instagram
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
