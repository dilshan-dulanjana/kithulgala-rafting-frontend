import React from "react";
import Link from "next/link";
import { Waves, Facebook, Instagram, Youtube, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal-800 border-t border-white/5 mt-20">
      {/* Wave decoration */}
      <div className="relative overflow-hidden h-16">
        <svg
          viewBox="0 0 1440 64"
          className="absolute bottom-0 w-full"
          preserveAspectRatio="none"
          fill="#121212"
        >
          <path d="M0,32 C360,0 1080,64 1440,32 L1440,64 L0,64 Z" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal to-charcoal-800" />
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-sun-yellow rounded-full flex items-center justify-center">
                <Waves className="w-5 h-5 text-charcoal" />
              </div>
              <div>
                <span className="font-display font-bold text-cream text-lg block leading-tight">Kithulgala</span>
                <span className="text-sun-yellow text-xs font-semibold tracking-wider uppercase">Rafting Adventures</span>
              </div>
            </div>
            <p className="text-cream/50 text-sm leading-relaxed mb-5">
              Sri Lanka's premier white water rafting experience on the legendary Kelani River. Where every wave is a new adventure.
            </p>
            <div className="flex items-center gap-3">
              {[
                { Icon: Facebook, href: "https://facebook.com" },
                { Icon: Instagram, href: "https://instagram.com" },
                { Icon: Youtube, href: "https://youtube.com" },
              ].map(({ Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/5 hover:bg-sun-yellow/20 border border-white/10 hover:border-sun-yellow/50 rounded-lg flex items-center justify-center text-cream/50 hover:text-sun-yellow transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-cream mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Our Packages", href: "/#packages" },
                { label: "Photo Gallery", href: "/#gallery" },
                { label: "Upcoming Events", href: "/#events" },
                { label: "Adventure Blog", href: "/#blog" },
                { label: "About Us", href: "/#about" },
                { label: "FAQs", href: "/#faqs" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-cream/50 hover:text-sun-yellow text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Packages */}
          <div>
            <h4 className="font-bold text-cream mb-4 text-sm uppercase tracking-wider">Packages</h4>
            <ul className="space-y-2">
              {[
                "Classic Rafting",
                "Extreme Rapids",
                "Family Adventure",
                "Sunrise Expedition",
                "Sunset Paddle",
                "Corporate Groups",
              ].map((pkg) => (
                <li key={pkg}>
                  <Link href="/#packages" className="text-cream/50 hover:text-sun-yellow text-sm transition-colors">
                    {pkg}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-cream mb-4 text-sm uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-sun-yellow mt-0.5 flex-shrink-0" />
                <span className="text-cream/50 text-sm">Kithulgala, Sabaragamuwa Province, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-sun-yellow flex-shrink-0" />
                <a href="tel:+94771234567" className="text-cream/50 hover:text-sun-yellow text-sm transition-colors">
                  +94 77 123 4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-sun-yellow flex-shrink-0" />
                <a href="mailto:info@kithulgalarafting.com" className="text-cream/50 hover:text-sun-yellow text-sm transition-colors">
                  info@kithulgalarafting.com
                </a>
              </li>
            </ul>
            <div className="mt-5">
              <a
                href="https://wa.me/94771234567?text=Hi! I'd like to book a rafting experience"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 text-white text-sm font-semibold rounded-xl transition-colors"
              >
                <span>💬</span> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="river-divider mt-10" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-cream/30 text-xs">
          <p>© {new Date().getFullYear()} Kithulgala Rafting Adventures. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-sun-yellow transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-sun-yellow transition-colors">Terms & Conditions</Link>
            <Link href="/admin" className="hover:text-sun-yellow transition-colors">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
