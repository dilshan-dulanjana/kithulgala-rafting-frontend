/**
 * Kithulgala Rafting – Typed API client
 * All calls go to the FastAPI backend at NEXT_PUBLIC_API_URL
 */

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

async function request<T>(
  path: string,
  options?: RequestInit,
  token?: string
): Promise<T> {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options?.headers ?? {}),
  };
  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail ?? "API Error");
  }
  return res.json() as Promise<T>;
}

// ─── Types ───────────────────────────────────────────────────────────────────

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
  seo?: Record<string, unknown>;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  created_at: string;
  updated_at: string;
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

export interface Category {
  id: string;
  name: string;
  slug: string;
  type: string;
  is_active: boolean;
}

export interface BookingCreateIn {
  package_id: string;
  date: string;
  slot: string;
  guests: { adults: number; children: number };
  contact: { name: string; email: string; phone: string };
  audience: "LOCAL" | "FOREIGN";
  promo_code?: string;
  source?: Record<string, string>;
}

export interface BookingOut {
  id: string;
  reference: string;
  package_id: string;
  date: string;
  slot: string;
  guests: { adults: number; children: number };
  contact: Record<string, string>;
  price_snapshot: PriceSnapshot;
  status: string;
  email_verified: boolean;
  payment_status: string;
  created_at: string;
}

export interface PriceSnapshot {
  lines: { label: string; amount: number }[];
  subtotal: number;
  discount: number;
  total: number;
  currency: string;
}

export interface Availability {
  date: string;
  slot: string;
  capacity: number;
  booked: number;
  held: number;
  available: number;
}

export interface Review {
  id: string;
  customer_name: string;
  country: string;
  rating: number;
  comment: string;
  package_id?: string;
  is_featured: boolean;
  is_verified?: boolean;
  source: string;
  created_at: string;
}

export interface Faq {
  id: string;
  question: string;
  answer_html: string;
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
  published_at: string;
}

export interface SiteSettings {
  id: string;
  contact_phone: string;
  contact_email: string;
  whatsapp_number: string;
  address: string;
  google_maps_url: string;
  social_links: Record<string, string>;
  currency_lkr_rate: number;
  currency_usd_rate: number;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  start_date: string;
  end_date: string;
  promo_code?: string;
  discount_pct?: number;
  banner_image?: string;
  is_active: boolean;
}

// ─── Public API ───────────────────────────────────────────────────────────────

export const api = {
  packages: {
    list: (params?: Record<string, string>) =>
      request<Package[]>(`/packages?${new URLSearchParams(params)}`),
    get: (slug: string) => request<Package>(`/packages/${slug}`),
  },
  categories: {
    list: () => request<Category[]>("/categories"),
  },
  availability: {
    get: (packageId: string, dateFrom: string, dateTo: string) =>
      request<Availability[]>(
        `/availability/${packageId}?date_from=${dateFrom}&date_to=${dateTo}`
      ),
  },
  bookings: {
    create: (payload: BookingCreateIn) =>
      request<BookingOut>("/bookings", { method: "POST", body: JSON.stringify(payload) }),
    verifyEmail: (bookingId: string, otp: string) =>
      request<BookingOut>(`/bookings/${bookingId}/verify-email`, {
        method: "POST",
        body: JSON.stringify({ otp }),
      }),
    resendOtp: (bookingId: string) =>
      request<void>(`/bookings/${bookingId}/resend-otp`, { method: "POST" }),
    getByRef: (reference: string) => request<BookingOut>(`/bookings/${reference}`),
  },
  reviews: {
    list: () => request<Review[]>("/content/reviews"),
    featured: () => request<Review[]>("/content/reviews?is_featured=true"),
  },
  faqs: {
    list: () => request<Faq[]>("/content/faqs"),
  },
  posts: {
    list: () => request<Post[]>("/content/posts"),
    get: (slug: string) => request<Post>(`/content/posts/${slug}`),
  },
  settings: {
    get: () => request<SiteSettings>("/settings"),
  },
  events: {
    list: () => request<Event[]>("/events"),
  },
  media: {
    list: () => request<{ id: string; url: string; alt: string }[]>("/media"),
  },
};

// ─── Admin API ────────────────────────────────────────────────────────────────

export const adminApi = {
  auth: {
    login: (email: string, password: string) =>
      request<{ access_token: string; token_type: string }>("/admin/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }),
    me: (token: string) => request<{ id: string; email: string; role: string }>("/admin/auth/me", {}, token),
    logout: (token: string) => request<void>("/admin/auth/logout", { method: "POST" }, token),
  },
  packages: {
    list: (token: string) => request<Package[]>("/admin/packages", {}, token),
    create: (data: Partial<Package>, token: string) =>
      request<Package>("/admin/packages", { method: "POST", body: JSON.stringify(data) }, token),
    update: (id: string, data: Partial<Package>, token: string) =>
      request<Package>(`/admin/packages/${id}`, { method: "PATCH", body: JSON.stringify(data) }, token),
    delete: (id: string, token: string) =>
      request<void>(`/admin/packages/${id}`, { method: "DELETE" }, token),
    publish: (id: string, token: string) =>
      request<Package>(`/admin/packages/${id}/publish`, { method: "POST" }, token),
  },
  bookings: {
    list: (params: Record<string, string>, token: string) =>
      request<{ items: BookingOut[]; total: number }>(`/admin/bookings?${new URLSearchParams(params)}`, {}, token),
    confirm: (id: string, token: string) =>
      request<BookingOut>(`/admin/bookings/${id}/confirm`, { method: "POST" }, token),
    reject: (id: string, reason: string, token: string) =>
      request<BookingOut>(`/admin/bookings/${id}/reject`, { method: "POST", body: JSON.stringify({ reason }) }, token),
    cancel: (id: string, token: string) =>
      request<BookingOut>(`/admin/bookings/${id}/cancel`, { method: "POST" }, token),
  },
  customers: {
    list: (params: Record<string, string>, token: string) =>
      request<{ items: unknown[]; total: number }>(`/admin/customers?${new URLSearchParams(params)}`, {}, token),
  },
  reports: {
    summary: (token: string) =>
      request<{
        total_bookings: number;
        confirmed_bookings: number;
        total_revenue: number;
        new_customers: number;
        bookings_by_status: Record<string, number>;
        revenue_by_month: { month: string; amount: number }[];
      }>("/admin/reports/summary", {}, token),
  },
  users: {
    list: (token: string) => request<{ id: string; email: string; role: string }[]>("/admin/users", {}, token),
  },
  reviews: {
    list: (token: string) => request<Review[]>("/admin/content/reviews", {}, token),
    approve: (id: string, token: string) =>
      request<Review>(`/admin/content/reviews/${id}/approve`, { method: "POST" }, token),
    delete: (id: string, token: string) =>
      request<void>(`/admin/content/reviews/${id}`, { method: "DELETE" }, token),
  },
  settings: {
    get: (token: string) => request<SiteSettings>("/admin/settings", {}, token),
    update: (data: Partial<SiteSettings>, token: string) =>
      request<SiteSettings>("/admin/settings", { method: "PATCH", body: JSON.stringify(data) }, token),
  },
  events: {
    list: (token: string) => request<Event[]>("/admin/events", {}, token),
    create: (data: Partial<Event>, token: string) =>
      request<Event>("/admin/events", { method: "POST", body: JSON.stringify(data) }, token),
    update: (id: string, data: Partial<Event>, token: string) =>
      request<Event>(`/admin/events/${id}`, { method: "PATCH", body: JSON.stringify(data) }, token),
    delete: (id: string, token: string) =>
      request<void>(`/admin/events/${id}`, { method: "DELETE" }, token),
  },
  media: {
    list: (token: string) => request<{ id: string; url: string; alt: string; created_at: string }[]>("/admin/media", {}, token),
    upload: (formData: FormData, token: string) =>
      fetch(`${BASE}/admin/media`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      }).then((r) => r.json()),
    delete: (id: string, token: string) =>
      request<void>(`/admin/media/${id}`, { method: "DELETE" }, token),
  },
  videos: {
    list: (token: string) => request<{ id: string; youtube_url: string; title: string }[]>("/admin/videos", {}, token),
  },
  auditLogs: {
    list: (params: Record<string, string>, token: string) =>
      request<{ items: unknown[]; total: number }>(`/admin/audit-logs?${new URLSearchParams(params)}`, {}, token),
  },
};
