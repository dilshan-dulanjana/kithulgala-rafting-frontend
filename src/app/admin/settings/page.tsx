"use client";
import React, { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { adminApi, type SiteSettings } from "@/lib/api";
import { Save, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { Toaster } from "react-hot-toast";

const DEMO_SETTINGS: SiteSettings = {
  id: "1", contact_phone: "+94771234567", contact_email: "info@kithulgalarafting.com",
  whatsapp_number: "+94771234567", address: "Kithulgala, Sabaragamuwa Province, Sri Lanka",
  google_maps_url: "https://maps.google.com", social_links: { facebook: "https://facebook.com", instagram: "https://instagram.com", youtube: "https://youtube.com" },
  currency_lkr_rate: 300, currency_usd_rate: 1,
};

export default function AdminSettingsPage() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => { if (!isLoading && !user) router.push("/admin/login"); }, [user, isLoading, router]);

  useEffect(() => {
    if (!token) return;
    adminApi.settings.get(token).then(setSettings).catch(() => setSettings(DEMO_SETTINGS)).finally(() => setLoading(false));
  }, [token]);

  const save = async () => {
    if (!token || !settings) return;
    setSaving(true);
    try {
      await adminApi.settings.update(settings, token);
      toast.success("Settings saved!");
    } catch { toast.error("Failed to save"); }
    finally { setSaving(false); }
  };

  const update = (key: keyof SiteSettings, value: string | number) => {
    setSettings((s) => s ? { ...s, [key]: value } : null);
  };

  if (isLoading || !user) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 text-sun-yellow animate-spin" /></div>;

  const s = settings ?? DEMO_SETTINGS;

  return (
    <div className="flex h-screen overflow-hidden">
      <Toaster position="top-right" toastOptions={{ style: { background: "#1a1a1a", color: "#F8F4E9", border: "1px solid rgba(255,255,255,0.1)" } }} />
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl font-bold text-cream">Site Settings</h1>
            <p className="text-cream/40 text-sm mt-1">Contact info, social links, and currency rates</p>
          </div>
          <button onClick={save} disabled={saving} className="btn-primary py-2.5 px-5 text-sm">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Changes
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 text-sun-yellow animate-spin" /></div>
        ) : (
          <div className="max-w-2xl space-y-6">
            {/* Contact */}
            <div className="bg-charcoal-700 border border-white/5 rounded-2xl p-6">
              <h3 className="font-semibold text-cream mb-5">Contact Information</h3>
              <div className="space-y-4">
                {[
                  { key: "contact_phone", label: "Phone Number", type: "tel" },
                  { key: "contact_email", label: "Email Address", type: "email" },
                  { key: "whatsapp_number", label: "WhatsApp Number", type: "tel" },
                  { key: "address", label: "Address", type: "text" },
                  { key: "google_maps_url", label: "Google Maps URL", type: "url" },
                ].map(({ key, label, type }) => (
                  <div key={key}>
                    <label className="text-cream/60 text-sm mb-1.5 block">{label}</label>
                    <input
                      type={type}
                      value={s[key as keyof SiteSettings] as string}
                      onChange={(e) => update(key as keyof SiteSettings, e.target.value)}
                      className="input-field"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-charcoal-700 border border-white/5 rounded-2xl p-6">
              <h3 className="font-semibold text-cream mb-5">Social Media Links</h3>
              <div className="space-y-4">
                {["facebook", "instagram", "youtube"].map((platform) => (
                  <div key={platform}>
                    <label className="text-cream/60 text-sm mb-1.5 block capitalize">{platform}</label>
                    <input
                      type="url"
                      value={s.social_links?.[platform] ?? ""}
                      onChange={(e) => update("social_links", { ...s.social_links, [platform]: e.target.value } as unknown as string)}
                      placeholder={`https://${platform}.com/kithulgalarafting`}
                      className="input-field"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Currency */}
            <div className="bg-charcoal-700 border border-white/5 rounded-2xl p-6">
              <h3 className="font-semibold text-cream mb-5">Currency Rates</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-cream/60 text-sm mb-1.5 block">LKR Rate (1 USD = X LKR)</label>
                  <input type="number" value={s.currency_lkr_rate} onChange={(e) => update("currency_lkr_rate", Number(e.target.value))} className="input-field" />
                </div>
                <div>
                  <label className="text-cream/60 text-sm mb-1.5 block">USD Rate</label>
                  <input type="number" value={s.currency_usd_rate} onChange={(e) => update("currency_usd_rate", Number(e.target.value))} className="input-field" />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
