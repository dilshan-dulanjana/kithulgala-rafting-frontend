import React from "react";
import Link from "next/link";
import { Waves, Phone, Mail, MapPin } from "lucide-react";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="white" />
    </svg>
  );
}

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
                { Icon: FacebookIcon, href: "https://facebook.com" },
                { Icon: InstagramIcon, href: "https://instagram.com" },
                { Icon: YoutubeIcon, href: "https://youtube.com" },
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
