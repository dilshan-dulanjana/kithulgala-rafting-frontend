import React from "react";
import { Suspense } from "react";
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

export default function HomePage() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1a1a1a",
            color: "#F8F4E9",
            border: "1px solid rgba(255,255,255,0.1)",
          },
          success: { iconTheme: { primary: "#4C9A2A", secondary: "#F8F4E9" } },
          error: { iconTheme: { primary: "#ef4444", secondary: "#F8F4E9" } },
        }}
      />
      <Navbar />

      <main>
        <HeroSection />

        <Suspense fallback={<div className="h-96 flex items-center justify-center"><div className="w-8 h-8 border-2 border-sun-yellow border-t-transparent rounded-full animate-spin" /></div>}>
          <PackagesSection />
        </Suspense>

        <WhyChooseUs />

        <Suspense fallback={<div className="h-64" />}>
          <EventsSection />
        </Suspense>

        <Suspense fallback={<div className="h-64" />}>
          <GallerySection />
        </Suspense>

        <Suspense fallback={<div className="h-64" />}>
          <ReviewsSection />
        </Suspense>

        <Suspense fallback={<div className="h-64" />}>
          <BookingSection />
        </Suspense>

        <FaqSection />

        <Suspense fallback={<div className="h-64" />}>
          <BlogSection />
        </Suspense>

        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
