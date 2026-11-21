"use client";
import React, { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { adminApi, type Review } from "@/lib/api";
import { Star, CheckCircle, Trash2, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { Toaster } from "react-hot-toast";
import { cn } from "@/lib/utils";

const DEMO_REVIEWS: Review[] = [
  { id: "1", customer_name: "James Mitchell", country: "United Kingdom", rating: 5, comment: "Absolutely incredible! The guides were professional, the rapids were thrilling.", is_featured: true, is_verified: true, source: "google", created_at: "2026-10-20", package_id: "1" },
  { id: "2", customer_name: "Priya Sharma", country: "India", rating: 5, comment: "We did the family package with our kids. Everyone had an amazing time!", is_featured: true, is_verified: false, source: "tripadvisor", created_at: "2026-10-18", package_id: "3" },
  { id: "3", customer_name: "Lars Eriksson", country: "Sweden", rating: 4, comment: "Went for the extreme rapids package. Fantastic experience!", is_featured: false, is_verified: false, source: "manual", created_at: "2026-10-15", package_id: "2" },
  { id: "4", customer_name: "Chen Wei", country: "China", rating: 5, comment: "Perfect combination of nature, adventure, and safety.", is_featured: true, is_verified: true, source: "google", created_at: "2026-10-10", package_id: "1" },
];

export default function AdminReviewsPage() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && !user) router.push("/admin/login");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (!token) return;
    adminApi.reviews.list(token).then(setReviews).catch(() => setReviews(DEMO_REVIEWS)).finally(() => setLoading(false));
  }, [token]);

  const approve = async (id: string) => {
    if (!token) return;
    setActionLoading(id);
    try {
      await adminApi.reviews.approve(id, token);
      setReviews((r) => r.map((x) => x.id === id ? { ...x, is_verified: true, is_featured: true } : x));
      toast.success("Review approved & featured!");
    } catch { toast.error("Failed"); }
    finally { setActionLoading(null); }
  };

  const remove = async (id: string) => {
    if (!token || !confirm("Delete this review?")) return;
    setActionLoading(id);
    try {
      await adminApi.reviews.delete(id, token);
      setReviews((r) => r.filter((x) => x.id !== id));
      toast.success("Review deleted");
    } catch { toast.error("Failed"); }
    finally { setActionLoading(null); }
  };

  if (isLoading || !user) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 text-sun-yellow animate-spin" /></div>;

  const display = reviews.length ? reviews : DEMO_REVIEWS;

  return (
    <div className="flex h-screen overflow-hidden">
      <Toaster position="top-right" toastOptions={{ style: { background: "#1a1a1a", color: "#F8F4E9", border: "1px solid rgba(255,255,255,0.1)" } }} />
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className="mb-8">
          <h1 className="font-display text-2xl font-bold text-cream">Reviews</h1>
          <p className="text-cream/40 text-sm mt-1">Moderate and feature guest reviews</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 text-sun-yellow animate-spin" /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {display.map((review) => (
              <div key={review.id} className={cn("bg-charcoal-700 border rounded-2xl p-5 transition-all", review.is_featured ? "border-sun-yellow/20" : "border-white/5")}>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-forest-green to-leaf-green rounded-full flex items-center justify-center font-bold text-cream">
                      {review.customer_name[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-cream">{review.customer_name}</div>
                      <div className="text-cream/40 text-xs">🌍 {review.country}</div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    {review.is_featured && <span className="badge badge-yellow">Featured</span>}
                    {review.is_verified && <span className="badge badge-green">Verified</span>}
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-2">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} className={cn("w-4 h-4", s <= review.rating ? "text-sun-yellow fill-sun-yellow" : "text-cream/10")} />
                  ))}
                  <span className="text-cream/30 text-xs ml-1">via {review.source}</span>
                </div>

                <p className="text-cream/70 text-sm italic leading-relaxed mb-4">&ldquo;{review.comment}&rdquo;</p>

                <div className="flex items-center gap-2">
                  {!review.is_verified && (
                    <button
                      onClick={() => approve(review.id)}
                      disabled={actionLoading === review.id}
                      className="flex-1 py-2 bg-leaf-green/20 hover:bg-leaf-green/30 text-leaf-green rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                    >
                      {actionLoading === review.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle className="w-3.5 h-3.5" />}
                      Approve & Feature
                    </button>
                  )}
                  <button
                    onClick={() => remove(review.id)}
                    className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
