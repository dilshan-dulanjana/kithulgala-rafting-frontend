import "server-only";
import { cache } from "react";
import { serverApiUrl } from "./config";
import type {
  Activity,
  Calendar,
  CalendarDay,
  Faq,
  MediaItem,
  Offer,
  Package,
  Post,
  Review,
  Sections,
  SiteSettings,
  Video,
} from "./types";

/** Cached until an admin edit calls /api/revalidate, or five minutes at most. */
async function get<T>(path: string, revalidate = 300): Promise<T> {
  const res = await fetch(`${serverApiUrl()}${path}`, {
    next: { tags: ["content"], revalidate },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`API ${res.status} for ${path}`);
  return res.json() as Promise<T>;
}

async function getOrNull<T>(path: string): Promise<T | null> {
  const res = await fetch(`${serverApiUrl()}${path}`, {
    next: { tags: ["content"], revalidate: 300 },
    signal: AbortSignal.timeout(5000),
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API ${res.status} for ${path}`);
  return res.json() as Promise<T>;
}

export const getSections = cache(() => get<Sections>("/content/sections"));
export const getSettings = cache(() => get<SiteSettings>("/settings"));
export const getActivities = cache(() => get<Activity[]>("/activities"));
export const getPackages = cache(() => get<Package[]>("/packages"));
export const getPackage = cache((slug: string) => getOrNull<Package>(`/packages/${encodeURIComponent(slug)}`));
export const getOffers = cache(() => get<Offer[]>("/events"));
export const getGallery = cache(() => get<MediaItem[]>("/media?folder=gallery"));
export const getVideos = cache(() => get<Video[]>("/videos"));
export const getReviews = cache(() => get<Review[]>("/content/reviews"));
export const getFaqs = cache(() => get<Faq[]>("/content/faqs"));
export const getPosts = cache(() => get<Post[]>("/content/posts"));
export const getPost = cache((slug: string) => getOrNull<Post>(`/content/posts/${encodeURIComponent(slug)}`));

/** The next few days that still have a free departure. Optional: never breaks the page. */
export async function getNextOpenDays(count = 3): Promise<CalendarDay[]> {
  const open = (c: Calendar) => c.days.filter((d) => d.available_slots_count > 0);
  try {
    const first = await get<Calendar>("/availability/calendar", 60);
    let days = open(first);
    if (days.length < count) {
      const [year, month] = first.month.split("-").map(Number);
      const next = new Date(Date.UTC(year, month, 1)).toISOString().slice(0, 7);
      days = [...days, ...open(await get<Calendar>(`/availability/calendar?month=${next}`, 60))];
    }
    return days.slice(0, count);
  } catch {
    return [];
  }
}

/** slug -> title, so the sign-in page can say which trip is waiting. */
export async function getTripNames(): Promise<Record<string, string>> {
  const [packages, activities] = await Promise.all([getPackages(), getActivities()]);
  return Object.fromEntries([...packages.map((p) => [p.slug, p.title]), ...activities.map((a) => [a.slug, a.name])]);
}
