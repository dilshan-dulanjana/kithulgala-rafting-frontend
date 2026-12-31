import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/config";
import { getPackages, getPosts } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [packages, posts] = await Promise.all([getPackages(), getPosts()]);
  return [
    { url: siteUrl(), changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl()}/privacy` },
    ...packages.map((p) => ({ url: `${siteUrl()}/packages/${p.slug}`, lastModified: p.updated_at })),
    ...posts.map((p) => ({ url: `${siteUrl()}/blog/${p.slug}`, lastModified: p.updated_at })),
  ];
}
