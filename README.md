# Kithulgala Rafting – Frontend

A stunning, creative **Next.js 15** frontend for the Kithulgala White Water Rafting platform.

🌊 **Color Theme:** Yellow (`#F4B400`) · Green (`#4C9A2A`, `#1F5130`) · Black (`#0A0A0A`)  
🌿 **Design:** Nature-adventure aesthetic with jungle + river motifs, animated backgrounds, and immersive UI

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS (custom design tokens) |
| Forms | react-hook-form + Zod validation |
| Charts | Recharts |
| Icons | Lucide React |
| Notifications | react-hot-toast |
| Animation | CSS animations + Framer Motion |

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # 🏠 Landing page (home)
│   ├── layout.tsx            # Root layout + fonts + providers
│   ├── globals.css           # Design tokens + utility classes
│   └── admin/
│       ├── layout.tsx        # Admin layout wrapper
│       ├── page.tsx          # 📊 Dashboard with charts
│       ├── login/page.tsx    # 🔐 Admin login
│       ├── bookings/page.tsx # 📅 Booking management
│       ├── packages/page.tsx # 📦 Package CRUD
│       ├── media/page.tsx    # 🖼️ Media library
│       ├── reviews/page.tsx  # ⭐ Reviews moderation
│       └── settings/page.tsx # ⚙️ Site settings
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx        # Sticky nav with mobile menu
│   │   └── Footer.tsx        # Rich footer with social links
│   ├── sections/             # Landing page sections
│   │   ├── HeroSection.tsx   # Animated hero with stats
│   │   ├── PackagesSection.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── GallerySection.tsx
│   │   ├── ReviewsSection.tsx
│   │   ├── BookingSection.tsx
│   │   ├── EventsSection.tsx
│   │   ├── FaqSection.tsx
│   │   ├── BlogSection.tsx
│   │   └── ContactSection.tsx
│   ├── cards/
│   │   ├── PackageCard.tsx
│   │   └── ReviewsCarousel.tsx
│   ├── booking/
│   │   └── BookingForm.tsx   # 5-step booking wizard + OTP
│   └── admin/
│       └── AdminSidebar.tsx  # Sidebar navigation
└── lib/
    ├── api.ts                # Full typed API client (public + admin)
    ├── utils.ts              # Helpers (cn, formatPrice, etc.)
    └── auth-context.tsx      # JWT auth context + localStorage
```

---

## Landing Page Sections

1. **Hero** – Full-screen animated hero with floating leaf emojis, stat counters, and dual CTAs
2. **Packages** – Dynamic card grid with difficulty, pricing, and inclusions
3. **Why Choose Us** – Feature grid with 6 highlights
4. **Events & Promos** – Active promotions with promo codes
5. **Gallery** – Masonry photo grid
6. **Reviews** – Auto-playing testimonial carousel
7. **Booking** – 5-step booking wizard (Package → Date → Guests → Contact → Confirm → OTP)
8. **FAQ** – Animated accordion
9. **Blog** – Latest posts grid
10. **Contact** – WhatsApp-first contact form

## Admin Dashboard Pages

| Page | Features |
|---|---|
| Dashboard | KPI cards, revenue bar chart, booking status breakdown, recent bookings table |
| Bookings | Filter by status, search, confirm/reject actions |
| Packages | Card grid, publish/unpublish, delete, pricing preview |
| Media | Cloudinary image gallery, upload, delete |
| Reviews | Approve & feature, delete, star ratings |
| Settings | Contact info, social links, currency rates |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# → http://localhost:3000

# Build for production
npm run build
npm start
```

---

## Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your-public-site-key
```

Online booking requires a Turnstile site key. Configure server-side token validation in the booking API before deploying public bookings. The companion API currently has stub routes for admin and blog content.

## Site media dashboard

Open `/admin/content` for mobile editing of the hero, about highlights, section headings, packages, events, reviews, FAQs, blog posts, and business details. The media editor is linked from the same screen. Both editors use `SITE_MEDIA_ADMIN_PASSWORD`. Content publishes through the Next.js endpoint `PUT /api/site-content` and is stored in `landing.json` under `SITE_MEDIA_DIR`.

Package, event, review, and blog sections use the public API feeds until an editor publishes a website copy. Use **Use source records again** in a section and publish to resume reading its feed. Website package edits affect the public cards. Booking prices, inventory, and eligibility come from the booking API.

The companion FastAPI project currently has public package and booking routes. Staff sign-in and write operations for packages, events, reviews, blog posts, and settings still need backend implementations before the editor can use FastAPI as its publishing store.

Open `/admin/media` to publish the landing banner, gallery photos and YouTube videos, package photos, blog covers, and event banners. Blog and event controls appear when the API supplies those items or when they have been published from the landing editor. Enter the media password before uploading or publishing. Upload JPEG, PNG, WebP or AVIF images up to 8 MB, or paste an HTTPS image URL. Published changes appear on the next page visit.

Set `SITE_MEDIA_ADMIN_PASSWORD` in `.env.local` to a generated password of at least 16 characters and restart the server. The media dashboard uses its own publishing password while the main admin authentication API is unfinished. Use HTTPS for deployed access.

The app saves settings and uploads in `.site-media/` by default. For deployment on a single Node server, set `SITE_MEDIA_DIR` to a persistent writable directory and include it in backups. Editing and uploads require a persistent filesystem.

---

## API Integration

All API calls are in [`src/lib/api.ts`](src/lib/api.ts):

- **Public API** (`api.*`) – Packages, availability, bookings, reviews, FAQs, blog, settings, events
- **Admin API** (`adminApi.*`) – Full CRUD for all resources, JWT-authenticated

The booking flow:
1. `POST /bookings` → creates booking, triggers OTP email
2. `POST /bookings/{id}/verify-email` → verifies OTP, confirms booking
3. Admin approves via `POST /admin/bookings/{id}/confirm`

---

## Git Setup

```bash
cd kithulgala-rafting-frontend
git init
git add .
git commit -m "feat: initial frontend — landing page + admin dashboard"

# Push to GitHub
git remote add origin https://github.com/YOUR_USERNAME/kithulgala-rafting-frontend.git
git push -u origin main
```
