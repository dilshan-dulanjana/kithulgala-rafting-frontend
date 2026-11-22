"use client";
import React, { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import toast from "react-hot-toast";
import type { ContactSectionData, PublicSettings } from "@/lib/defaults";

export default function ContactSection({
  header,
  settings,
}: {
  header: ContactSectionData;
  settings: PublicSettings;
}) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const cleanWa = settings.whatsapp_number.replace(/\D/g, "");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.message) {
      toast.error("Please enter your name and message");
      return;
    }
    const text = encodeURIComponent(
      `Hi Kithulgala Rafting!\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nMessage: ${form.message}`
    );
    window.open(`https://wa.me/${cleanWa}?text=${text}`, "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp with your message!");
  };

  return (
    <section id="contact" className="py-20 bg-charcoal-800 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0">
        <svg viewBox="0 0 1440 40" className="w-full" preserveAspectRatio="none" fill="#0A0A0A">
          <path d="M0,20 C360,40 1080,0 1440,20 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative">
        <div className="text-center mb-12">
          <span className="section-subtitle">{header.eyebrow}</span>
          <h2 className="section-title mt-2">
            {header.title} <span className="gradient-text">{header.highlight}</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-cream/65 leading-relaxed mb-8">{header.intro}</p>

            <div className="space-y-4 mb-8">
              {[
                { icon: Phone, label: "Phone / WhatsApp", value: settings.phone_number, href: `tel:${settings.phone_number}` },
                { icon: Mail, label: "Email", value: settings.email, href: `mailto:${settings.email}` },
                { icon: MapPin, label: "Location", value: settings.address, href: settings.google_maps_url || "https://maps.google.com" },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 glass-card hover:border-white/20 transition-all group"
                >
                  <div className="w-10 h-10 bg-sun-yellow/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-sun-yellow" />
                  </div>
                  <div>
                    <div className="text-cream/40 text-xs">{label}</div>
                    <div className="text-cream font-medium text-sm">{value}</div>
                  </div>
                </a>
              ))}
            </div>

            <a
              href={`https://wa.me/${cleanWa}?text=${encodeURIComponent("Hi! I'd like to inquire about rafting packages.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green w-full justify-center text-base"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp Now
            </a>
          </div>

          <form onSubmit={handleSend} className="glass-card p-6 md:p-8 space-y-4">
            <h3 className="font-display text-xl text-cream font-bold mb-2">Send Us a Message</h3>
            <input
              type="text"
              placeholder="Your Name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input-field"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input-field"
            />
            <input
              type="tel"
              placeholder="Phone / WhatsApp"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="input-field"
            />
            <textarea
              rows={4}
              placeholder="Tell us about your group size, preferred dates, and package interest *"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="input-field resize-none"
            />
            <button type="submit" className="btn-primary w-full justify-center">
              <Send className="w-4 h-4" /> Send via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
