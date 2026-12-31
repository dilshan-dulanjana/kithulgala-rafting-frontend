export type Audience = "LOCAL" | "FOREIGN";
export type Difficulty = "EASY" | "MODERATE" | "HARD" | "EXTREME";

export interface Photo {
  url: string;
  alt: string;
}

export interface Price {
  audience: Audience;
  age_group: "ADULT" | "CHILD";
  currency: string;
  amount: number;
}

export interface Activity {
  id: string;
  name: string;
  slug: string;
  description: string;
  images: Photo[];
  duration_minutes: number;
  difficulty: Difficulty;
  price_local: number;
  price_foreign: number;
}

export interface Package {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description_html: string;
  duration_minutes: number;
  difficulty: Difficulty;
  min_age: number;
  pricing: Price[];
  inclusions: string[];
  exclusions: string[];
  itinerary: string[];
  images: Photo[];
  youtube_urls: string[];
  updated_at: string;
}

export interface Offer {
  id: string;
  title: string;
  banner: string;
  description: string;
  start_date: string;
  end_date: string;
  discount_type: "PERCENT" | "FIXED";
  discount_value: number;
  promo_code: string;
  package_ids: string[];
}

export interface Review {
  id: string;
  customer_name: string;
  country: string;
  rating: number;
  comment: string;
  is_verified: boolean;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content_html: string;
  cover_image: string;
  author: string;
  published_at: string | null;
  updated_at: string;
}

export interface MediaItem {
  id: string;
  url: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface Video {
  id: string;
  youtube_id: string;
  title: string;
}

export interface SiteSettings {
  whatsapp_number: string;
  phone_number: string;
  email: string;
  address: string;
  google_maps_url: string;
  facebook_url: string;
  instagram_url: string;
  youtube_channel_url: string;
  tripadvisor_url: string;
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  cancellation_hours: number;
}

export interface Section {
  visible: boolean;
  title: string;
  subtitle: string;
}

interface TextItem {
  title: string;
  description: string;
}

export interface Sections {
  hero: Section & {
    primary_cta_label: string;
    primary_cta_href: string;
    secondary_cta_label: string;
    secondary_cta_href: string;
    background_image_url: string;
    mobile_image_url: string;
  };
  activities: Section;
  packages: Section;
  events: Section;
  steps: Section & { steps: TextItem[] };
  about: Section & { image_url: string; paragraphs: string[]; features: TextItem[] };
  gallery: Section;
  reviews: Section;
  faq: Section;
  blog: Section;
  contact: Section;
  footer: Section & { tagline: string; copyright: string };
}

export interface CalendarDay {
  date: string;
  is_past: boolean;
  fully_booked: boolean;
  available_slots_count: number;
  slots: { slot: string; status: "AVAILABLE" | "BOOKED" | "BLOCKED" | "PAST"; available: boolean }[];
}

export interface Calendar {
  month: string;
  time_slots: string[];
  days: CalendarDay[];
}

export interface Quote {
  lines: { label: string; unit: number; qty: number; amount: number }[];
  subtotal: number;
  discount: number;
  total: number;
  currency: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  is_local: boolean;
}

export interface Booking {
  id: string;
  reference: string;
  date: string;
  slot: string;
  package_title: string;
  activities: { name: string }[];
  guests: { adults: number; children: number };
  price_snapshot: Quote;
  status:
    | "PENDING_APPROVAL"
    | "CONFIRMED"
    | "COMPLETED"
    | "REJECTED"
    | "CANCELLED"
    | "NO_SHOW"
    | "EXPIRED";
  status_reason: string;
  payment_status: string;
  reviewed: boolean;
}
