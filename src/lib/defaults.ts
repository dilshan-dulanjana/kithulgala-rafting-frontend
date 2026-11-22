export interface HeroStat {
  value: string;
  label: string;
  icon: string;
}

export interface HeroSectionData {
  visible: boolean;
  badge: string;
  title_line1: string;
  title_highlight: string;
  title_line3: string;
  subtitle: string;
  primary_cta_label: string;
  primary_cta_href: string;
  secondary_cta_label: string;
  secondary_cta_href: string;
  background_image_url: string;
  stats: HeroStat[];
}

export interface SectionHeaderData {
  visible: boolean;
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
}

export interface AboutSectionData extends SectionHeaderData {
  paragraphs: string[];
  mini_stats: { value: string; label: string }[];
  features: { icon: string; title: string; description: string }[];
}

export interface GallerySectionData extends SectionHeaderData {
  instagram_url: string;
}

export interface BookingSectionData extends SectionHeaderData {
  trust_badges: string[];
}

export interface ContactSectionData extends SectionHeaderData {
  intro: string;
}

export interface FooterSectionData {
  visible: boolean;
  tagline: string;
  copyright: string;
}

export interface SectionsMap {
  hero: HeroSectionData;
  about: AboutSectionData;
  packages: SectionHeaderData;
  events: SectionHeaderData;
  gallery: GallerySectionData;
  reviews: SectionHeaderData;
  booking: BookingSectionData;
  faq: SectionHeaderData;
  blog: SectionHeaderData;
  contact: ContactSectionData;
  footer: FooterSectionData;
}

export interface PublicSettings {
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
}

export const DEFAULT_SECTIONS: SectionsMap = {
  hero: {
    visible: true,
    badge: "Sri Lanka's #1 Rafting Experience",
    title_line1: "Ride the",
    title_highlight: "Wild Rapids",
    title_line3: "of Kithulgala",
    subtitle:
      "Plunge into the thundering white waters of the Kelani River. From family-friendly floats to heart-pumping extreme rapids — your unforgettable Sri Lankan jungle adventure starts here.",
    primary_cta_label: "Book Your Ride",
    primary_cta_href: "/#booking",
    secondary_cta_label: "View Packages",
    secondary_cta_href: "/#packages",
    background_image_url: "",
    stats: [
      { value: "5000+", label: "Adventurers", icon: "users" },
      { value: "15+", label: "Years Experience", icon: "clock" },
      { value: "100%", label: "Safety Record", icon: "shield" },
      { value: "4.9★", label: "Guest Rating", icon: "waves" },
    ],
  },
  about: {
    visible: true,
    eyebrow: "Why Kithulgala Rafting?",
    title: "15 Years of",
    highlight: "Wild Adventure",
    subtitle: "",
    paragraphs: [
      "Nestled in the heart of Sri Lanka's rainforest, Kithulgala has been the backdrop for international kayak championships and thousands of unforgettable river adventures. The Kelani River offers everything from serene morning paddles to adrenaline-spiking grade 5 rapids.",
      "Our team of local guides — born and raised by this river — bring an intimate knowledge of every bend, rock, and wave that makes Kithulgala Rafting your #1 choice in Sri Lanka.",
    ],
    mini_stats: [
      { value: "5,000+", label: "Happy Rafters" },
      { value: "15+", label: "Years Running" },
      { value: "0", label: "Accidents Ever" },
    ],
    features: [
      { icon: "shield", title: "Safety First", description: "ISO-certified safety equipment, trained guides with wilderness first aid, and pre-trip briefings." },
      { icon: "award", title: "Expert Guides", description: "Internationally certified guides who have navigated the Kelani River thousands of times." },
      { icon: "clock", title: "Flexible Schedules", description: "Morning, afternoon, and sunset departures every day of the year." },
      { icon: "users", title: "All Group Sizes", description: "Solo travelers, couples, families, and corporate groups (up to 100+ people)." },
      { icon: "leaf", title: "Eco-Responsible", description: "Zero waste policy on the river. We support local conservation and reforestation." },
      { icon: "zap", title: "Instant Booking", description: "Real-time availability, instant email confirmation, and WhatsApp support 24/7." },
    ],
  },
  packages: {
    visible: true,
    eyebrow: "Our Adventures",
    title: "Choose Your",
    highlight: "Rapids",
    subtitle: "From gentle flows to thundering white water — we have the perfect rafting package for every adventurer.",
  },
  events: {
    visible: true,
    eyebrow: "Special Offers",
    title: "Upcoming",
    highlight: "Events",
    subtitle: "Seasonal offers, monsoon festivals, and corporate adventure days.",
  },
  gallery: {
    visible: true,
    eyebrow: "Photo Gallery",
    title: "Captured",
    highlight: "Moments",
    subtitle: "Every drop tells a story. Here are some of our favorite adventures.",
    instagram_url: "https://instagram.com",
  },
  reviews: {
    visible: true,
    eyebrow: "What Adventurers Say",
    title: "Real Stories,",
    highlight: "Real Thrills",
    subtitle: "",
  },
  booking: {
    visible: true,
    eyebrow: "Reserve Your Spot",
    title: "Book Your",
    highlight: "Adventure",
    subtitle: "Real-time availability. Instant email confirmation. No deposit required — pay on arrival.",
    trust_badges: [
      "Secure Booking",
      "Instant Email Confirmation",
      "WhatsApp Support",
      "Free Cancellation 48h+",
    ],
  },
  faq: {
    visible: true,
    eyebrow: "Got Questions?",
    title: "Frequently Asked",
    highlight: "Questions",
    subtitle: "",
  },
  blog: {
    visible: true,
    eyebrow: "Adventure Stories",
    title: "From the",
    highlight: "River",
    subtitle: "",
  },
  contact: {
    visible: true,
    eyebrow: "Get in Touch",
    title: "We're Here to",
    highlight: "Help",
    subtitle: "",
    intro: "Have questions about our packages? Need help planning your adventure? Reach out via WhatsApp for the fastest response, or send us a message below.",
  },
  footer: {
    visible: true,
    tagline: "Sri Lanka's premier white water rafting experience on the legendary Kelani River. Where every wave is a new adventure.",
    copyright: "Kithulgala Rafting Adventures. All rights reserved.",
  },
};

export const DEFAULT_SETTINGS: PublicSettings = {
  whatsapp_number: "+94771234567",
  phone_number: "+94 77 123 4567",
  email: "info@kithulgalarafting.com",
  address: "Kithulgala, Sabaragamuwa Province, Sri Lanka",
  google_maps_url: "https://maps.google.com/?q=Kithulgala,Sri+Lanka",
  facebook_url: "https://facebook.com",
  instagram_url: "https://instagram.com",
  youtube_channel_url: "https://youtube.com",
  tripadvisor_url: "",
  seo_title: "Kithulgala Rafting – Sri Lanka's #1 White Water Adventure",
  seo_description: "Experience world-class white water rafting on the Kelani River in Kithulgala, Sri Lanka.",
  seo_keywords: "rafting,kithulgala,sri lanka,white water,adventure,kelani river",
};
