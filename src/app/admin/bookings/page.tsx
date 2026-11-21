"use client";
import React, { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { adminApi, type BookingOut } from "@/lib/api";
import { Search, Filter, CheckCircle, XCircle, Loader2, RefreshCw } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";
import toast from "react-hot-toast";
import { Toaster } from "react-hot-toast";

const STATUS_STYLES: Record<string, string> = {
  CONFIRMED: "badge-green", COMPLETED: "badge-green",
  PENDING_APPROVAL: "badge-yellow", EMAIL_PENDING: "badge-yellow",
  CANCELLED: "badge-red", REJECTED: "badge-red",
  EXPIRED: "badge-gray", NO_SHOW: "badge-gray",
};

const DEMO_BOOKINGS: BookingOut[] = [
  { id: "1", reference: "KR-2026-001234", package_id: "1", date: "2026-11-25", slot: "08:00", guests: { adults: 2, children: 0 }, contact: { name: "James Mitchell", email: "james@example.com" }, price_snapshot: { lines: [], subtotal: 7000, discount: 0, total: 7000, currency: "USD" }, status: "CONFIRMED", email_verified: true, payment_status: "UNPAID", created_at: "2026-11-20T10:30:00Z" },
  { id: "2", reference: "KR-2026-001235", package_id: "3", date: "2026-11-26", slot: "09:00", guests: { adults: 2, children: 2 }, contact: { name: "Priya Sharma", email: "priya@example.com" }, price_snapshot: { lines: [], subtotal: 8000, discount: 0, total: 8000, currency: "USD" }, status: "PENDING_APPROVAL", email_verified: true, payment_status: "UNPAID", created_at: "2026-11-20T11:00:00Z" },
  { id: "3", reference: "KR-2026-001236", package_id: "2", date: "2026-11-28", slot: "07:00", guests: { adults: 1, children: 0 }, contact: { name: "Lars Eriksson", email: "lars@example.com" }, price_snapshot: { lines: [], subtotal: 5500, discount: 0, total: 5500, currency: "USD" }, status: "EMAIL_PENDING", email_verified: false, payment_status: "UNPAID", created_at: "2026-11-20T14:00:00Z" },
  { id: "4", reference: "KR-2026-001237", package_id: "1", date: "2026-12-01", slot: "08:00", guests: { adults: 4, children: 0 }, contact: { name: "Chen Wei", email: "chen@example.com" }, price_snapshot: { lines: [], subtotal: 14000, discount: 0, total: 14000, currency: "USD" }, status: "CONFIRMED", email_verified: true, payment_status: "UNPAID", created_at: "2026-11-21T09:00:00Z" },
  { id: "5", reference: "KR-2026-001238", package_id: "1", date: "2026-12-02", slot: "12:00", guests: { adults: 2, children: 0 }, contact: { name: "Sarah Johnson", email: "sarah@example.com" }, price_snapshot: { lines: [], subtotal: 7000, discount: 0, total: 7000, currency: "USD" }, status: "CANCELLED", email_verified: true, payment_status: "UNPAID", created_at: "2026-11-21T10:00:00Z" },
];

export default function AdminBookingsPage() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState<BookingOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    if (!isLoading && !user) router.push("/admin/login");
  }, [user, isLoading, router]);

  const loadBookings = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const params: Record<string, string> = {};
      if (statusFilter) params.status = statusFilter;
      if (search) params.search = search;
      const data = await adminApi.bookings.list(params, token);
      setBookings(data.items);
    } catch {
      setBookings(DEMO_BOOKINGS);
    } finally {
      setLoading(false);
    }
  }, [token, statusFilter, search]);

  useEffect(() => { loadBookings(); }, [loadBookings]);

  const confirm = async (id: string) => {
    if (!token) return;
    setActionLoading(id);
    try {
      await adminApi.bookings.confirm(id, token);
      toast.success("Booking confirmed!");
      await loadBookings();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to confirm");
    } finally {
      setActionLoading(null);
    }
  };

  const reject = async (id: string) => {
    if (!token) return;
    setActionLoading(id);
    try {
      await adminApi.bookings.reject(id, "Admin rejection", token);
      toast.success("Booking rejected");
      await loadBookings();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to reject");
    } finally {
      setActionLoading(null);
    }
  };

  if (isLoading || !user) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 text-sun-yellow animate-spin" /></div>;

  return (
    <div className="flex h-screen overflow-hidden">
      <Toaster position="top-right" toastOptions={{ style: { background: "#1a1a1a", color: "#F8F4E9", border: "1px solid rgba(255,255,255,0.1)" } }} />
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl font-bold text-cream">Bookings</h1>
            <p className="text-cream/40 text-sm mt-1">Manage all rafting reservations</p>
          </div>
          <button onClick={loadBookings} className="btn-outline py-2 px-4 text-sm">
            <RefreshCw className="w-4 h-4" /> Refresh
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cream/30" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by reference, name, email..."
              className="input-field pl-10"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-field sm:w-48"
          >
            <option value="">All Statuses</option>
            {["EMAIL_PENDING", "PENDING_APPROVAL", "CONFIRMED", "COMPLETED", "CANCELLED", "REJECTED", "EXPIRED", "NO_SHOW"].map((s) => (
              <option key={s} value={s}>{s.replace("_", " ")}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="bg-charcoal-700 border border-white/5 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  {["Reference", "Guest", "Date & Slot", "Guests", "Total", "Status", "Actions"].map((h) => (
                    <th key={h} className="table-th">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="text-center py-16">
                      <Loader2 className="w-6 h-6 text-sun-yellow animate-spin mx-auto" />
                    </td>
                  </tr>
                ) : (bookings.length ? bookings : DEMO_BOOKINGS).map((b) => (
                  <tr key={b.id} className="hover:bg-white/2 transition-colors">
                    <td className="table-td">
                      <span className="font-mono text-sun-yellow text-xs">{b.reference}</span>
                    </td>
                    <td className="table-td">
                      <div className="font-medium text-cream">{b.contact.name}</div>
                      <div className="text-cream/30 text-xs">{b.contact.email}</div>
                    </td>
                    <td className="table-td">
                      <div className="text-cream">{b.date}</div>
                      <div className="text-cream/40 text-xs">{b.slot}</div>
                    </td>
                    <td className="table-td text-cream/70">
                      {b.guests.adults}A{b.guests.children > 0 ? ` + ${b.guests.children}C` : ""}
                    </td>
                    <td className="table-td font-semibold text-cream">
                      {b.price_snapshot.currency} {(b.price_snapshot.total / 100).toFixed(0)}
                    </td>
                    <td className="table-td">
                      <span className={STATUS_STYLES[b.status] ?? "badge-gray"}>
                        {b.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="table-td">
                      <div className="flex items-center gap-2">
                        {b.status === "PENDING_APPROVAL" && (
                          <>
                            <button
                              onClick={() => confirm(b.id)}
                              disabled={actionLoading === b.id}
                              className="p-1.5 bg-leaf-green/20 hover:bg-leaf-green/30 text-leaf-green rounded-lg transition-colors"
                              title="Confirm"
                            >
                              {actionLoading === b.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle className="w-3.5 h-3.5" />}
                            </button>
                            <button
                              onClick={() => reject(b.id)}
                              disabled={actionLoading === b.id}
                              className="p-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
                              title="Reject"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                        <a href={`/admin/bookings/${b.reference}`} className="p-1.5 bg-white/5 hover:bg-white/10 text-cream/50 hover:text-cream rounded-lg transition-colors text-xs">View</a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
