/**
 * Public-only typed API client for Kithulgala Rafting Landing Page.
 * Server fetches use API_INTERNAL_URL (Docker DNS) when available, with Next.js ISR tag "content".
 */
import {
  DEFAULT_SECTIONS,
  DEFAULT_SETTINGS,
  type PublicSettings,
  type SectionsMap,
} from "./defaults";

const SERVER_BASE =
  process.env.API_INTERNAL_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000/api/v1";

const BROWSER_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

async function serverGet<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${SERVER_BASE}${path}`, {
      next: { tags: ["content"], revalidate: 300 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

async function clientRequest<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BROWSER_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers ?? {}),
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || err.error || "API Error");
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export interface PricingTier {
  audience: "LOCAL" | "FOREIGN";
  age_group: "ADULT" | "CHILD";
  currency: string;
  amount: number;
}

export interface ImageRef {
  media_id: string;
  url: string;
  alt: string;
}

export interface Package {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description_html: string;
  duration_minutes: number;
  difficulty: "EASY" | "MODERATE" | "HARD" | "EXTREME";
  min_age: number;
  capacity_per_slot: number;
  slots: string[];
  pricing: PricingTier[];
  inclusions: string[];
  exclusions: string[];
  itinerary: string[];
  images: ImageRef[];
  youtube_urls: string[];
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  order?: number;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  customer_name: string;
  country: string;
  rating: number;
  comment: string;
  package_id?: string | null;
  is_featured: boolean;
  is_verified?: boolean;
  source: string;
  created_at: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content_html: string;
  cover_image: string;
  tags: string[];
  author: string;
  status?: string;
  published_at: string | null;
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  banner?: string;
  description: string;
  start_date: string;
  end_date: string;
  discount_type?: "PERCENT" | "FIXED";
  discount_value?: number;
  discount_pct?: number;
  promo_code?: string;
  show_on_home?: boolean;
  status?: string;
}

export interface MediaItem {
  id: string;
  url: string;
  alt: string;
  caption?: string;
  folder?: string;
}

export interface BookingCreateIn {
  package_slug: string;
  date: string;
  slot: string;
  guests: { adults: number; children: number; audience?: "LOCAL" | "FOREIGN" };
  contact: { name: string; email: string; phone: string };
  promo_code?: string;
  captcha_token: string;
}

export interface BookingOut {
  id: string;
  reference: string;
  package_id: string;
  date: string;
  slot: string;
  guests: { adults: number; children: number };
  contact: Record<string, string>;
  price_snapshot: {
    lines: { label: string; amount: number }[];
    subtotal: number;
    discount: number;
    total: number;
    currency: string;
  };
  status: string;
  email_verified: boolean;
  payment_status: string;
  created_at: string;
}

export const api = {
  sections: {
    getAll: async (): Promise<SectionsMap> => {
      const raw = await serverGet<Partial<SectionsMap>>("/content/sections", {});
      return {
        hero: { ...DEFAULT_SECTIONS.hero, ...(raw.hero ?? {}) },
        about: { ...DEFAULT_SECTIONS.about, ...(raw.about ?? {}) },
        packages: { ...DEFAULT_SECTIONS.packages, ...(raw.packages ?? {}) },
        events: { ...DEFAULT_SECTIONS.events, ...(raw.events ?? {}) },
        gallery: { ...DEFAULT_SECTIONS.gallery, ...(raw.gallery ?? {}) },
        reviews: { ...DEFAULT_SECTIONS.reviews, ...(raw.reviews ?? {}) },
        booking: { ...DEFAULT_SECTIONS.booking, ...(raw.booking ?? {}) },
        faq: { ...DEFAULT_SECTIONS.faq, ...(raw.faq ?? {}) },
        blog: { ...DEFAULT_SECTIONS.blog, ...(raw.blog ?? {}) },
        contact: { ...DEFAULT_SECTIONS.contact, ...(raw.contact ?? {}) },
        footer: { ...DEFAULT_SECTIONS.footer, ...(raw.footer ?? {}) },
      };
    },
  },
  settings: {
    get: async (): Promise<PublicSettings> => {
      const raw = await serverGet<Partial<PublicSettings>>("/settings", {});
      return { ...DEFAULT_SETTINGS, ...raw };
    },
  },
  packages: {
    list: () => serverGet<Package[]>("/packages", []),
  },
  events: {
    list: () => serverGet<Event[]>("/events", []),
  },
  media: {
    gallery: () => serverGet<MediaItem[]>("/media?folder=gallery", []),
  },
  reviews: {
    featured: () => serverGet<Review[]>("/content/reviews?featured=true", []),
  },
  faqs: {
    list: () => serverGet<Faq[]>("/content/faqs", []),
  },
  posts: {
    list: () => serverGet<Post[]>("/content/posts", []),
  },
  bookings: {
    create: (payload: BookingCreateIn) =>
      clientRequest<BookingOut>("/bookings", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    verifyEmail: (bookingId: string, otp: string) =>
      clientRequest<BookingOut>(`/bookings/${bookingId}/verify-email`, {
        method: "POST",
        body: JSON.stringify({ otp }),
      }),
    resendOtp: (bookingId: string) =>
      clientRequest<void>(`/bookings/${bookingId}/resend-otp`, { method: "POST" }),
  },
};
