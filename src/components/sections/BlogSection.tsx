import React from "react";
import { Calendar, User } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { Post } from "@/lib/api";
import type { SectionHeaderData } from "@/lib/defaults";

const FALLBACK_POSTS: Post[] = [
  {
    id: "1", title: "Top 10 Reasons Kithulgala is Sri Lanka's Best Adventure Destination",
    slug: "top-10-reasons",
    summary: "From thundering white water to lush rainforest hikes, discover why adventurers keep coming back.",
    content_html: "",
    cover_image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    tags: ["adventure", "kithulgala"], author: "Adventure Team",
    published_at: "2026-10-15", status: "PUBLISHED",
  },
];

export default function BlogSection({
  header,
  posts,
}: {
  header: SectionHeaderData;
  posts: Post[];
}) {
  const list = posts.length ? posts : FALLBACK_POSTS;

  return (
    <section id="blog" className="py-20">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="text-center mb-12">
          <span className="section-subtitle">{header.eyebrow}</span>
          <h2 className="section-title mt-2">
            {header.title} <span className="gradient-text">{header.highlight}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.slice(0, 3).map((post) => (
            <article key={post.id} className="card-adventure group">
              <div className="relative h-48 overflow-hidden bg-forest-green/20">
                {post.cover_image && (
                  <img
                    src={post.cover_image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 text-cream/40 text-xs mb-2">
                  {post.published_at && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {formatDate(post.published_at)}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" /> {post.author}
                  </span>
                </div>
                <h3 className="font-display font-bold text-cream mb-2 leading-snug">{post.title}</h3>
                <p className="text-cream/55 text-sm line-clamp-2">{post.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
