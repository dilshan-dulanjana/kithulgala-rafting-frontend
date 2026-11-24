"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useCustomerAuth } from "@/lib/customer-auth";
import { api, type CustomerBooking } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import { Calendar, Clock, LogOut, Loader2, CheckCircle, Hourglass } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function CustomerAccountPage() {
  const { customer, token, loading, login, register, logout } = useCustomerAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const [bookings, setBookings] = useState<CustomerBooking[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);

  useEffect(() => {
    if (!token) return;
    setLoadingBookings(true);
    api.customerAuth
      .myBookings(token)
      .then(setBookings)
      .catch(() => {})
      .finally(() => setLoadingBookings(false));
  }, [token]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (mode === "login") {
        await login(form.email, form.password);
        toast.success("Signed in!");
      } else {
        await register({
          name: form.name,
          email: form.email,
          phone: form.phone,
          password: form.password,
        });
        toast.success("Account created! You can now book activities.");
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Toaster position="top-right" toastOptions={{ style: { background: "#1a1a1a", color: "#F8F4E9" } }} />
      <Navbar />
      <main className="min-h-screen pt-28 pb-20 px-4 max-w-4xl mx-auto">
        {loading ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="w-8 h-8 text-sun-yellow animate-spin" />
          </div>
        ) : !customer ? (
          <div className="max-w-md mx-auto glass-card p-7 space-y-5">
            <div className="text-center">
              <h1 className="font-display text-2xl font-bold text-cream">
                {mode === "login" ? "Customer Sign In" : "Create Account"}
              </h1>
              <p className="text-cream/55 text-sm mt-1">
                Sign in to book activities and track your reservation status.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1 bg-charcoal rounded-xl">
              {(["login", "register"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`py-2 rounded-lg text-sm font-semibold cursor-pointer ${
                    mode === m ? "bg-sun-yellow text-charcoal" : "text-cream/60"
                  }`}
                >
                  {m === "login" ? "Sign In" : "Sign Up"}
                </button>
              ))}
            </div>

            <form onSubmit={handleAuth} className="space-y-3">
              {mode === "register" && (
                <>
                  <input
                    required
                    placeholder="Full Name"
                    className="input-field"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <input
                    required
                    type="tel"
                    placeholder="WhatsApp / Phone Number"
                    className="input-field"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </>
              )}
              <input
                required
                type="email"
                placeholder="Email Address"
                className="input-field"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <input
                required
                type="password"
                minLength={6}
                placeholder="Password (min 6 chars)"
                className="input-field"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <button type="submit" disabled={submitting} className="btn-primary w-full justify-center">
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {mode === "login" ? "Sign In" : "Create Account"}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="glass-card p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-bold text-cream">Welcome, {customer.name}</h1>
                <p className="text-cream/55 text-sm">{customer.email} · {customer.phone}</p>
              </div>
              <div className="flex gap-3">
                <Link href="/#booking" className="btn-primary text-sm py-2 px-4">
                  + New Booking
                </Link>
                <button onClick={logout} className="btn-outline text-sm py-2 px-4">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </div>

            <h2 className="font-display text-xl font-bold text-cream">My Bookings</h2>
            {loadingBookings ? (
              <div className="py-10 flex justify-center">
                <Loader2 className="w-6 h-6 text-sun-yellow animate-spin" />
              </div>
            ) : bookings.length === 0 ? (
              <div className="glass-card p-10 text-center space-y-3">
                <p className="text-cream/55">You haven&apos;t made any bookings yet.</p>
                <Link href="/#booking" className="btn-primary inline-flex">
                  Explore Activities &amp; Calendar
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((b) => (
                  <div key={b.id} className="glass-card p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-xs text-sun-yellow">{b.reference}</span>
                        <div className="flex items-center gap-3 text-sm text-cream/80 mt-1">
                          <span className="inline-flex items-center gap-1"><Calendar className="w-4 h-4 text-sun-yellow" /> {b.date}</span>
                          <span className="inline-flex items-center gap-1"><Clock className="w-4 h-4 text-sun-yellow" /> {b.slot}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span
                          className={`badge ${
                            b.status === "CONFIRMED" || b.status === "COMPLETED"
                              ? "badge-green"
                              : b.status === "PENDING_APPROVAL"
                              ? "badge-yellow"
                              : "badge-red"
                          }`}
                        >
                          {b.status === "PENDING_APPROVAL" ? (
                            <><Hourglass className="w-3 h-3 mr-1" /> Pending Admin Verification</>
                          ) : b.status === "CONFIRMED" ? (
                            <><CheckCircle className="w-3 h-3 mr-1" /> Confirmed</>
                          ) : (
                            b.status.replace("_", " ")
                          )}
                        </span>
                        <span className={`badge ${b.payment_status === "PAID" ? "badge-green" : "badge-gray"}`}>
                          {b.payment_status === "PAID" ? "Paid" : "Pay on Arrival"}
                        </span>
                      </div>
                    </div>

                    {b.activities?.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {b.activities.map((a, idx) => (
                          <span key={idx} className="text-xs px-2.5 py-1 rounded-lg bg-white/5 text-cream/80">
                            {a.name} × {a.quantity}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t border-white/10 text-sm">
                      <span className="text-cream/50">
                        Guests: {b.guests.adults ?? 1} Adult(s){b.guests.children ? `, ${b.guests.children} Child(ren)` : ""}
                      </span>
                      <span className="font-bold text-sun-yellow">
                        {formatPrice(b.price_snapshot.total ?? 0, b.price_snapshot.currency ?? "LKR")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </>
  );
}
