import React from "react";
import { api } from "@/lib/api";
import Link from "next/link";
import { Calendar, User } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default async function BlogSection() {
  const posts = await api.posts.list().catch(() => [
    {
      id: "1", title: "Top 10 Reasons Kithulgala is Sri Lanka's Best Adventure Destination",
      slug: "top-10-reasons", summary: "From thundering white water to lush rainforest hikes, discover why adventurers from around the world keep coming back to Kithulgala.",
      cover_image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
      tags: ["adventure", "kithulgala", "travel"], author: "Adventure Team",
      published_at: "2026-10-15", status: "PUBLISHED",
    },
    {
      id: "2", title: "What to Pack for Your Kithulgala Rafting Trip",
      slug: "packing-guide", summary: "A comprehensive guide to gear, clothing, and essentials for your white water rafting adventure in Sri Lanka.",
      cover_image: "https://images.unsplash.com/photo-1534009916851-c89aeb90e5b3?w=600&q=80",
      tags: ["tips", "preparation", "gear"], author: "River Guides",
      published_at: "2026-09-28", status: "PUBLISHED",
    },
    {
      id: "3", title: "The Kelani River: Sri Lanka's Premier Rafting Waterway",
      slug: "kelani-river-guide", summary: "Dive deep into the history, ecology, and geography of one of Sri Lanka's most iconic rivers and why it's perfect for rafting.",
      cover_image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80",
      tags: ["nature", "river", "environment"], author: "Conservation Team",
      published_at: "2026-09-05", status: "PUBLISHED",
    },
  ]);

  const published = posts.filter((p) => p.status === "PUBLISHED").slice(0, 3);

  return (
    <section id="blog" className="py-20">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="text-center mb-12">
          <span className="section-subtitle">Adventure Stories</span>
          <h2 className="section-title mt-2">
            From the <span className="gradient-text">River</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {published.map((post) => (
            <article key={post.id} className="card-adventure group">
              {/* Cover */}
              <div className="relative h-48 overflow-hidden">
                {post.cover_image ? (
                  <img
                    src={post.cover_image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-forest-green/30 to-leaf-green/10 flex items-center justify-center">
                    <span className="text-5xl opacity-20">📰</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-card-gradient" />
                {/* Tags */}
                <div className="absolute bottom-3 left-3 flex gap-1.5">
                  {post.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="px-2 py-0.5 bg-charcoal/80 text-cream/70 text-xs rounded-full border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-3 text-cream/30 text-xs mb-3">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.published_at ? formatDate(post.published_at) : ""}</span>
                  <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
                </div>
                <h3 className="font-display font-bold text-cream mb-2 group-hover:text-sun-yellow transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-cream/50 text-sm line-clamp-2 leading-relaxed">{post.summary}</p>
                <div className="mt-4">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-leaf-green hover:text-sun-yellow text-sm font-semibold transition-colors flex items-center gap-1 group/link"
                  >
                    Read More
                    <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/blog" className="btn-outline">View All Posts</Link>
        </div>
      </div>
    </section>
  );
}
