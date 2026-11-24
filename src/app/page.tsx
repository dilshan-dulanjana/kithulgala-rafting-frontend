import React from "react";
import { api } from "@/lib/api";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import PackagesSection from "@/components/sections/PackagesSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import GallerySection from "@/components/sections/GallerySection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import BookingSection from "@/components/sections/BookingSection";
import EventsSection from "@/components/sections/EventsSection";
import FaqSection from "@/components/sections/FaqSection";
import BlogSection from "@/components/sections/BlogSection";
import ContactSection from "@/components/sections/ContactSection";
import { Toaster } from "react-hot-toast";

export default async function HomePage() {
  const [sections, settings, activities, packages, events, gallery, reviews, faqs, posts] =
    await Promise.all([
      api.sections.getAll(),
      api.settings.get(),
      api.activities.list(),
      api.packages.list(),
      api.events.list(),
      api.media.gallery(),
      api.reviews.featured(),
      api.faqs.list(),
      api.posts.list(),
    ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: "Kithulgala Rafting Adventures",
    description: settings.seo_description,
    telephone: settings.phone_number,
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressCountry: "LK",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1a1a1a",
            color: "#F8F4E9",
            border: "1px solid rgba(255,255,255,0.1)",
          },
        }}
      />
      <Navbar phone={settings.phone_number} />

      <main>
        {sections.hero.visible && <HeroSection data={sections.hero} />}
        {sections.booking.visible && (
          <BookingSection header={sections.booking} activities={activities} />
        )}
        {sections.packages.visible && (
          <PackagesSection header={sections.packages} packages={packages} />
        )}
        {sections.about.visible && <WhyChooseUs data={sections.about} />}
        {sections.events.visible && (
          <EventsSection header={sections.events} events={events} />
        )}
        {sections.gallery.visible && (
          <GallerySection header={sections.gallery} media={gallery} />
        )}
        {sections.reviews.visible && (
          <ReviewsSection header={sections.reviews} reviews={reviews} />
        )}
        {sections.faq.visible && <FaqSection header={sections.faq} faqs={faqs} />}
        {sections.blog.visible && <BlogSection header={sections.blog} posts={posts} />}
        {sections.contact.visible && (
          <ContactSection header={sections.contact} settings={settings} />
        )}
      </main>

      {sections.footer.visible && (
        <Footer data={sections.footer} settings={settings} />
      )}
    </>
  );
}
