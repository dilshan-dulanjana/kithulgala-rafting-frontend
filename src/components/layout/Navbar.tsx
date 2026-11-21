"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Waves, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Packages", href: "/#packages" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Events", href: "/#events" },
  { label: "Blog", href: "/#blog" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-10 h-10 bg-sun-yellow rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Waves className="w-5 h-5 text-charcoal" />
              </div>
              <div className="absolute -inset-1 bg-sun-yellow/20 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity" />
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

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-cream/80 hover:text-sun-yellow font-medium transition-colors duration-200 text-sm relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-sun-yellow group-hover:w-4/5 transition-all duration-300 rounded-full" />
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+94771234567"
              className="flex items-center gap-2 text-cream/70 hover:text-sun-yellow transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>+94 77 123 4567</span>
            </a>
            <Link href="/#booking" className="btn-primary text-sm py-2 px-5">
              Book Now
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-cream hover:text-sun-yellow transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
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
              className="px-4 py-3 text-cream/80 hover:text-sun-yellow hover:bg-white/5 rounded-xl transition-all font-medium"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-white/10 mt-2">
            <Link
              href="/#booking"
              className="btn-primary w-full justify-center"
              onClick={() => setMenuOpen(false)}
            >
              Book Your Adventure
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
