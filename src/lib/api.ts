/**
 * Public + Customer-authenticated API client for Kithulgala Rafting Landing Page.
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

async function clientRequest<T>(
  path: string,
  options?: RequestInit,
  token?: string | null
): Promise<T> {
  const res = await fetch(`${BROWSER_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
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
  media_id?: string;
  url: string;
  alt: string;
}

export interface Activity {
  id: string;
  name: string;
  slug: string;
  description: string;
  images: ImageRef[];
  duration_minutes: number;
  difficulty: string;
  price_local: number; // minor units LKR
  price_foreign: number; // minor units USD
  is_active: boolean;
  order: number;
}

export interface CalendarSlot {
  slot: string;
  status: "AVAILABLE" | "BOOKED" | "BLOCKED" | "PAST";
  available: boolean;
}

export interface CalendarDay {
  date: string;
  is_past: boolean;
  fully_booked: boolean;
  available_slots_count: number;
  slots: CalendarSlot[];
}

export interface CalendarResponse {
  month: string;
  time_slots: string[];
  days: CalendarDay[];
}

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  is_local: boolean;
  bookings_count: number;
}

export interface CustomerBooking {
  id: string;
  reference: string;
  date: string;
  slot: string;
  activities: {
    activity_id: string;
    name: string;
    unit_price: number;
    currency: string;
    quantity: number;
    subtotal: number;
  }[];
  guests: { adults?: number; children?: number; audience?: string };
  price_snapshot: {
    lines?: { label: string; amount: number }[];
    subtotal?: number;
    discount?: number;
    total?: number;
    currency?: string;
  };
  status: string;
  payment_status: string;
  payment_method?: string;
  paid_amount?: number;
  notes?: string;
  created_at: string;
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

export interface VideoItem {
  id: string;
  youtube_url: string;
  youtube_id: string;
  title: string;
  description: string;
  thumbnail_url: string;
}

export interface CheckoutIn {
  date: string;
  slot: string;
  audience: "LOCAL" | "FOREIGN";
  adults: number;
  children: number;
  activity_ids: string[];
  package_id?: string;
  promo_code?: string;
  phone?: string;
  notes?: string;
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
  activities: {
    list: () => serverGet<Activity[]>("/activities", []),
  },
  calendar: {
    get: (month: string) =>
      clientRequest<CalendarResponse>(`/availability/calendar?month=${month}`),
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
  videos: {
    list: () => serverGet<VideoItem[]>("/videos", []),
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
  customerAuth: {
    register: (data: {
      name: string;
      email: string;
      phone: string;
      password: string;
      country?: string;
      is_local?: boolean;
    }) =>
      clientRequest<{ access_token: string; customer: CustomerProfile }>(
        "/customer-auth/register",
        { method: "POST", body: JSON.stringify(data) }
      ),
    login: (email: string, password: string) =>
      clientRequest<{ access_token: string; customer: CustomerProfile }>(
        "/customer-auth/login",
        { method: "POST", body: JSON.stringify({ email, password }) }
      ),
    me: (token: string) =>
      clientRequest<CustomerProfile>("/customer-auth/me", {}, token),
    myBookings: (token: string) =>
      clientRequest<CustomerBooking[]>("/customer-auth/bookings", {}, token),
  },
  bookings: {
    checkout: (payload: CheckoutIn, token: string) =>
      clientRequest<CustomerBooking>(
        "/bookings/checkout",
        { method: "POST", body: JSON.stringify(payload) },
        token
      ),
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
