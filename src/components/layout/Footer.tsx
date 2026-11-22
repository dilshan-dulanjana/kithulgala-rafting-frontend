import React from "react";
import Link from "next/link";
import { Waves, Phone, Mail, MapPin } from "lucide-react";
import type { FooterSectionData, PublicSettings } from "@/lib/defaults";

export default function Footer({
  data,
  settings,
}: {
  data: FooterSectionData;
  settings: PublicSettings;
}) {
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL ?? "http://localhost:3001";
  const cleanWa = settings.whatsapp_number.replace(/\D/g, "");

  return (
    <footer className="bg-charcoal-800 border-t border-white/5 mt-20">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-sun-yellow rounded-full flex items-center justify-center">
                <Waves className="w-5 h-5 text-charcoal" />
              </div>
              <div>
                <span className="font-display font-bold text-cream text-lg block leading-tight">Kithulgala</span>
                <span className="text-sun-yellow text-xs font-semibold tracking-wider uppercase">Rafting Adventures</span>
              </div>
            </div>
            <p className="text-cream/55 text-sm leading-relaxed mb-5">{data.tagline}</p>
          </div>

          <div>
            <h4 className="font-bold text-cream mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm text-cream/55">
              <li><Link href="/#packages" className="hover:text-sun-yellow">Our Packages</Link></li>
              <li><Link href="/#gallery" className="hover:text-sun-yellow">Photo Gallery</Link></li>
              <li><Link href="/#events" className="hover:text-sun-yellow">Upcoming Events</Link></li>
              <li><Link href="/#about" className="hover:text-sun-yellow">About Us</Link></li>
              <li><Link href="/#faqs" className="hover:text-sun-yellow">FAQs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-cream mb-4 text-sm uppercase tracking-wider">Follow Us</h4>
            <ul className="space-y-2 text-sm text-cream/55">
              {settings.facebook_url && (
                <li><a href={settings.facebook_url} target="_blank" rel="noopener noreferrer" className="hover:text-sun-yellow">Facebook</a></li>
              )}
              {settings.instagram_url && (
                <li><a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" className="hover:text-sun-yellow">Instagram</a></li>
              )}
              {settings.youtube_channel_url && (
                <li><a href={settings.youtube_channel_url} target="_blank" rel="noopener noreferrer" className="hover:text-sun-yellow">YouTube</a></li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-cream mb-4 text-sm uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-3 text-sm text-cream/55">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sun-yellow mt-0.5 flex-shrink-0" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sun-yellow flex-shrink-0" />
                <a href={`tel:${settings.phone_number}`} className="hover:text-sun-yellow">{settings.phone_number}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sun-yellow flex-shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-sun-yellow">{settings.email}</a>
              </li>
            </ul>
            <a
              href={`https://wa.me/${cleanWa}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-leaf-green hover:bg-forest-green text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="river-divider mt-10" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-cream/35 text-xs">
          <p>© {new Date().getFullYear()} {data.copyright}</p>
          <a href={adminUrl} target="_blank" rel="noopener noreferrer" className="hover:text-sun-yellow">
            Admin Dashboard
          </a>
        </div>
      </div>
    </footer>
  );
}
