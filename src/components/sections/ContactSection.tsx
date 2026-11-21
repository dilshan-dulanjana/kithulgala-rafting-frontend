"use client";
import React, { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Send, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill all required fields");
      return;
    }
    setSending(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    toast.success("Message sent! We'll reply via WhatsApp or email within 24h.");
    setForm({ name: "", email: "", phone: "", message: "" });
    setSending(false);
  };

  const whatsappMsg = encodeURIComponent(
    `Hi! I'm ${form.name || "interested in rafting"} and would like more information about your packages.`
  );

  return (
    <section id="contact" className="py-20 bg-charcoal-800 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0">
        <svg viewBox="0 0 1440 40" className="w-full" preserveAspectRatio="none" fill="#0A0A0A">
          <path d="M0,20 C360,40 1080,0 1440,20 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative">
        <div className="text-center mb-12">
          <span className="section-subtitle">Get in Touch</span>
          <h2 className="section-title mt-2">
            We're Here to <span className="gradient-text">Help</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <div>
            <p className="text-cream/60 leading-relaxed mb-8">
              Have questions about our packages? Need help planning your adventure? 
              Reach out via WhatsApp for the fastest response, or use the form and we'll be in touch within 24 hours.
            </p>

            <div className="space-y-5 mb-8">
              {[
                { icon: Phone, label: "Phone / WhatsApp", value: "+94 77 123 4567", href: "tel:+94771234567" },
                { icon: Mail, label: "Email", value: "info@kithulgalarafting.com", href: "mailto:info@kithulgalarafting.com" },
                { icon: MapPin, label: "Location", value: "Kithulgala, Sabaragamuwa Province, Sri Lanka", href: "https://maps.google.com" },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 glass-card hover:border-white/20 transition-all group"
                >
                  <div className="w-10 h-10 bg-sun-yellow/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-sun-yellow/20 transition-colors">
                    <Icon className="w-5 h-5 text-sun-yellow" />
                  </div>
                  <div>
                    <div className="text-cream/40 text-xs">{label}</div>
                    <div className="text-cream font-medium text-sm">{value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* WhatsApp quick CTA */}
            <a
              href={`https://wa.me/94771234567?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green w-full justify-center text-base"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp Now
            </a>
          </div>

          {/* Contact form */}
          <form onSubmit={handleSend} className="glass-card p-6 md:p-8 space-y-4">
            <h3 className="font-display text-xl text-cream font-bold mb-2">Send Us a Message</h3>
            {[
              { key: "name", label: "Your Name *", type: "text", placeholder: "John Doe" },
              { key: "email", label: "Email Address *", type: "email", placeholder: "john@example.com" },
              { key: "phone", label: "Phone / WhatsApp", type: "tel", placeholder: "+94 77 123 4567" },
            ].map(({ key, label, type, placeholder }) => (
              <div key={key}>
                <label className="text-cream/60 text-sm mb-1.5 block">{label}</label>
                <input
                  type={type}
                  placeholder={placeholder}
                  value={form[key as keyof typeof form]}
                  onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                  className="input-field"
                />
              </div>
            ))}
            <div>
              <label className="text-cream/60 text-sm mb-1.5 block">Message *</label>
              <textarea
                rows={4}
                placeholder="Tell us about your group size, preferred dates, and package interest..."
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="input-field resize-none"
              />
            </div>
            <button type="submit" disabled={sending} className="btn-primary w-full justify-center">
              {sending ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
              ) : (
                <><Send className="w-4 h-4" /> Send Message</>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
