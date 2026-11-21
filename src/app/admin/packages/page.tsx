"use client";
import React, { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { adminApi, type Package } from "@/lib/api";
import { Plus, Edit2, Trash2, Eye, EyeOff, Loader2, Package as PkgIcon } from "lucide-react";
import { cn, difficultyLabel, difficultyColor } from "@/lib/utils";
import toast from "react-hot-toast";
import { Toaster } from "react-hot-toast";

const DEMO_PACKAGES: Package[] = [
  { id: "1", title: "Classic Rafting", slug: "classic", summary: "Grade 2-3 rapids for beginners", description_html: "", duration_minutes: 120, difficulty: "MODERATE", min_age: 12, capacity_per_slot: 20, slots: ["08:00","12:00","15:00"], pricing: [{ audience: "LOCAL", age_group: "ADULT", currency: "LKR", amount: 450000 },{ audience: "FOREIGN", age_group: "ADULT", currency: "USD", amount: 3500 }], inclusions: ["Safety gear","Guide","Refreshments"], exclusions: [], itinerary: [], images: [], youtube_urls: [], seo: {}, status: "PUBLISHED", created_at: "2026-01-01", updated_at: "2026-01-01" },
  { id: "2", title: "Extreme Rapids", slug: "extreme", summary: "Grade 4-5 for thrill-seekers", description_html: "", duration_minutes: 180, difficulty: "EXTREME", min_age: 16, capacity_per_slot: 12, slots: ["07:00","13:00"], pricing: [{ audience: "FOREIGN", age_group: "ADULT", currency: "USD", amount: 5500 }], inclusions: ["Full gear","Expert guide","Lunch","Photos"], exclusions: [], itinerary: [], images: [], youtube_urls: [], seo: {}, status: "PUBLISHED", created_at: "2026-01-01", updated_at: "2026-01-01" },
  { id: "3", title: "Family Adventure", slug: "family", summary: "Fun grade 1-2 for all ages", description_html: "", duration_minutes: 90, difficulty: "EASY", min_age: 8, capacity_per_slot: 25, slots: ["09:00","14:00","16:00"], pricing: [{ audience: "FOREIGN", age_group: "ADULT", currency: "USD", amount: 2500 }], inclusions: ["Life jackets","Helmets","Snacks"], exclusions: [], itinerary: [], images: [], youtube_urls: [], seo: {}, status: "PUBLISHED", created_at: "2026-01-01", updated_at: "2026-01-01" },
  { id: "4", title: "Sunrise Expedition", slug: "sunrise", summary: "Early morning magical paddle", description_html: "", duration_minutes: 150, difficulty: "MODERATE", min_age: 12, capacity_per_slot: 16, slots: ["06:00"], pricing: [{ audience: "FOREIGN", age_group: "ADULT", currency: "USD", amount: 4500 }], inclusions: ["Full gear","Sunrise breakfast","Photos"], exclusions: [], itinerary: [], images: [], youtube_urls: [], seo: {}, status: "DRAFT", created_at: "2026-01-01", updated_at: "2026-01-01" },
];

export default function AdminPackagesPage() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && !user) router.push("/admin/login");
  }, [user, isLoading, router]);

  const loadPackages = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const data = await adminApi.packages.list(token);
      setPackages(data);
    } catch {
      setPackages(DEMO_PACKAGES);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { loadPackages(); }, [loadPackages]);

  const togglePublish = async (pkg: Package) => {
    if (!token) return;
    setActionLoading(pkg.id);
    try {
      if (pkg.status === "DRAFT") {
        await adminApi.packages.publish(pkg.id, token);
        toast.success(`"${pkg.title}" published!`);
      } else {
        await adminApi.packages.update(pkg.id, { status: "DRAFT" }, token);
        toast.success(`"${pkg.title}" moved to draft`);
      }
      await loadPackages();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed");
    } finally {
      setActionLoading(null);
    }
  };

  const deletePackage = async (id: string, title: string) => {
    if (!token || !confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setActionLoading(id);
    try {
      await adminApi.packages.delete(id, token);
      toast.success("Package deleted");
      await loadPackages();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to delete");
    } finally {
      setActionLoading(null);
    }
  };

  if (isLoading || !user) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 text-sun-yellow animate-spin" /></div>;

  const display = packages.length ? packages : DEMO_PACKAGES;

  return (
    <div className="flex h-screen overflow-hidden">
      <Toaster position="top-right" toastOptions={{ style: { background: "#1a1a1a", color: "#F8F4E9", border: "1px solid rgba(255,255,255,0.1)" } }} />
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl font-bold text-cream">Packages</h1>
            <p className="text-cream/40 text-sm mt-1">Manage rafting packages and pricing</p>
          </div>
          <button className="btn-primary py-2.5 px-5 text-sm">
            <Plus className="w-4 h-4" /> New Package
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 text-sun-yellow animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {display.map((pkg) => (
              <div key={pkg.id} className="bg-charcoal-700 border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-all">
                {/* Header */}
                <div className="p-5 border-b border-white/5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="w-10 h-10 bg-sun-yellow/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <PkgIcon className="w-5 h-5 text-sun-yellow" />
                    </div>
                    <span className={cn("badge mt-1", pkg.status === "PUBLISHED" ? "badge-green" : pkg.status === "DRAFT" ? "badge-yellow" : "badge-gray")}>
                      {pkg.status}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-cream mb-1">{pkg.title}</h3>
                  <p className="text-cream/40 text-sm line-clamp-2">{pkg.summary}</p>
                </div>

                {/* Meta */}
                <div className="px-5 py-3 grid grid-cols-2 gap-2 border-b border-white/5">
                  {[
                    { label: "Duration", value: `${Math.floor(pkg.duration_minutes / 60)}h ${pkg.duration_minutes % 60}m` },
                    { label: "Difficulty", value: difficultyLabel(pkg.difficulty), cls: difficultyColor(pkg.difficulty) },
                    { label: "Min Age", value: `${pkg.min_age}+` },
                    { label: "Capacity", value: `${pkg.capacity_per_slot} guests` },
                  ].map(({ label, value, cls }) => (
                    <div key={label}>
                      <div className="text-cream/30 text-xs">{label}</div>
                      <div className={cn("text-sm font-medium", cls ?? "text-cream")}>{value}</div>
                    </div>
                  ))}
                </div>

                {/* Pricing preview */}
                <div className="px-5 py-3 border-b border-white/5">
                  <div className="text-cream/30 text-xs mb-2">Pricing</div>
                  <div className="flex flex-wrap gap-2">
                    {pkg.pricing.slice(0, 3).map((p, i) => (
                      <span key={i} className="text-xs bg-white/5 px-2 py-1 rounded-lg text-cream/60">
                        {p.audience} {p.age_group}: {p.currency} {(p.amount / 100).toFixed(0)}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="p-4 flex items-center gap-2">
                  <button
                    onClick={() => togglePublish(pkg)}
                    disabled={actionLoading === pkg.id}
                    className={cn("flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5",
                      pkg.status === "PUBLISHED"
                        ? "bg-white/5 hover:bg-white/10 text-cream/60"
                        : "bg-leaf-green/20 hover:bg-leaf-green/30 text-leaf-green"
                    )}
                  >
                    {actionLoading === pkg.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : pkg.status === "PUBLISHED" ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {pkg.status === "PUBLISHED" ? "Unpublish" : "Publish"}
                  </button>
                  <button className="p-2 bg-white/5 hover:bg-white/10 text-cream/50 hover:text-cream rounded-xl transition-all">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deletePackage(pkg.id, pkg.title)}
                    className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            {/* Add new card */}
            <button className="border-2 border-dashed border-white/10 hover:border-sun-yellow/30 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 text-cream/30 hover:text-sun-yellow/70 transition-all">
              <Plus className="w-8 h-8" />
              <span className="text-sm font-medium">Add New Package</span>
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
