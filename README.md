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
```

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
