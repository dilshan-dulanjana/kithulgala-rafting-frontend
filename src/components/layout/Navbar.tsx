"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Waves, Phone, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCustomerAuth } from "@/lib/customer-auth";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Activities", href: "/#booking" },
  { label: "Packages", href: "/#packages" },
  { label: "Gallery", href: "/#gallery" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar({ phone = "+94 77 123 4567" }: { phone?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { customer } = useCustomerAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-charcoal/95 backdrop-blur-md border-b border-white/5 shadow-lg"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-sun-yellow rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <Waves className="w-5 h-5 text-charcoal" />
            </div>
            <div>
              <span className="font-display font-bold text-cream text-lg leading-tight block">
                Kithulgala
              </span>
              <span className="text-sun-yellow text-xs font-semibold tracking-wider uppercase leading-none">
                Rafting Adventures
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-cream/80 hover:text-sun-yellow font-medium transition-colors text-sm"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${phone}`}
              className="flex items-center gap-1.5 text-cream/70 hover:text-sun-yellow transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>{phone}</span>
            </a>
            <Link
              href="/account"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-cream/90 hover:border-sun-yellow hover:text-sun-yellow text-sm font-medium transition-colors"
            >
              <User className="w-4 h-4" />
              {customer ? customer.name.split(" ")[0] : "Sign In"}
            </Link>
            <Link href="/#booking" className="btn-primary text-sm py-2 px-5">
              Book Now
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-cream hover:text-sun-yellow transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 bg-charcoal border-b border-white/5",
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="px-4 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-3 text-cream/80 hover:text-sun-yellow hover:bg-white/5 rounded-xl font-medium"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/account"
            className="px-4 py-3 text-sun-yellow hover:bg-white/5 rounded-xl font-semibold flex items-center gap-2"
            onClick={() => setMenuOpen(false)}
          >
            <User className="w-4 h-4" />
            {customer ? `My Bookings (${customer.name})` : "Sign In / Create Account"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
