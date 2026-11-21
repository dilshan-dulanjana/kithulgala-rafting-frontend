"use client";
import React, { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { adminApi } from "@/lib/api";
import {
  Calendar, Users, TrendingUp, Package,
  CheckCircle, Clock, XCircle, AlertCircle, Loader2,
  ArrowUpRight, ArrowDownRight
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid
} from "recharts";
import { cn } from "@/lib/utils";

interface ReportSummary {
  total_bookings: number;
  confirmed_bookings: number;
  total_revenue: number;
  new_customers: number;
  bookings_by_status: Record<string, number>;
  revenue_by_month: { month: string; amount: number }[];
}

const DEMO_SUMMARY: ReportSummary = {
  total_bookings: 1247,
  confirmed_bookings: 1089,
  total_revenue: 15640000,
  new_customers: 342,
  bookings_by_status: {
    CONFIRMED: 1089, PENDING_APPROVAL: 48, CANCELLED: 65,
    COMPLETED: 876, EXPIRED: 32, NO_SHOW: 13,
  },
  revenue_by_month: [
    { month: "Jun", amount: 1200000 },
    { month: "Jul", amount: 1850000 },
    { month: "Aug", amount: 2100000 },
    { month: "Sep", amount: 1650000 },
    { month: "Oct", amount: 1980000 },
    { month: "Nov", amount: 2300000 },
  ],
};

const RECENT_BOOKINGS = [
  { ref: "KR-2026-001234", name: "James Mitchell", package: "Classic Rafting", date: "2026-11-25", status: "CONFIRMED", total: "$35" },
  { ref: "KR-2026-001235", name: "Priya Sharma", package: "Family Adventure", date: "2026-11-26", status: "PENDING_APPROVAL", total: "$75" },
  { ref: "KR-2026-001236", name: "Lars Eriksson", package: "Extreme Rapids", date: "2026-11-28", status: "EMAIL_PENDING", total: "$55" },
  { ref: "KR-2026-001237", name: "Chen Wei", package: "Sunrise Expedition", date: "2026-12-01", status: "CONFIRMED", total: "$45" },
  { ref: "KR-2026-001238", name: "Sarah Johnson", package: "Classic Rafting", date: "2026-12-02", status: "CANCELLED", total: "$35" },
];

const STATUS_STYLES: Record<string, string> = {
  CONFIRMED: "badge-green",
  COMPLETED: "badge-green",
  PENDING_APPROVAL: "badge-yellow",
  EMAIL_PENDING: "badge-yellow",
  CANCELLED: "badge-red",
  REJECTED: "badge-red",
  EXPIRED: "badge-gray",
  NO_SHOW: "badge-gray",
};

export default function AdminDashboard() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();
  const [summary, setSummary] = useState<ReportSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/admin/login");
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (!token) return;
    adminApi.reports
      .summary(token)
      .then(setSummary)
      .catch(() => setSummary(DEMO_SUMMARY))
      .finally(() => setLoading(false));
  }, [token]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-sun-yellow animate-spin" />
      </div>
    );
  }

  const data = summary ?? DEMO_SUMMARY;

  const STAT_CARDS = [
    {
      label: "Total Bookings", value: data.total_bookings.toLocaleString(),
      icon: Calendar, change: "+12%", up: true, color: "text-sun-yellow", bg: "bg-sun-yellow/10",
    },
    {
      label: "Confirmed", value: data.confirmed_bookings.toLocaleString(),
      icon: CheckCircle, change: "+8%", up: true, color: "text-leaf-green", bg: "bg-leaf-green/10",
    },
    {
      label: "Revenue (LKR)", value: `${(data.total_revenue / 100).toLocaleString()}`,
      icon: TrendingUp, change: "+18%", up: true, color: "text-sun-yellow", bg: "bg-sun-yellow/10",
    },
    {
      label: "New Customers", value: data.new_customers.toLocaleString(),
      icon: Users, change: "-3%", up: false, color: "text-leaf-green", bg: "bg-leaf-green/10",
    },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto p-6 md:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-cream">Dashboard</h1>
            <p className="text-cream/40 text-sm mt-1">Welcome back, {user.email.split("@")[0]}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-cream/30 text-sm">{new Date().toLocaleDateString("en-GB", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</div>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          {STAT_CARDS.map(({ label, value, icon: Icon, change, up, color, bg }) => (
            <div key={label} className="stat-card hover:border-white/10 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", bg)}>
                  <Icon className={cn("w-5 h-5", color)} />
                </div>
                <span className={cn("flex items-center gap-1 text-xs font-semibold", up ? "text-leaf-green" : "text-red-400")}>
                  {up ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                  {change}
                </span>
              </div>
              <div className="font-display font-bold text-2xl text-cream">{loading ? "—" : value}</div>
              <div className="text-cream/40 text-xs">{label}</div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Revenue chart */}
          <div className="lg:col-span-2 bg-charcoal-700 border border-white/5 rounded-2xl p-6">
            <h3 className="font-semibold text-cream mb-5">Revenue (Last 6 Months)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={data.revenue_by_month}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: "rgba(248,244,233,0.4)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(248,244,233,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} />
                <Tooltip
                  contentStyle={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#F8F4E9" }}
                  formatter={(v: any) => [`LKR ${(Number(v || 0) / 100).toLocaleString()}`, "Revenue"]}
                />
                <Bar dataKey="amount" fill="#F4B400" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Booking status donut */}
          <div className="bg-charcoal-700 border border-white/5 rounded-2xl p-6">
            <h3 className="font-semibold text-cream mb-5">Bookings by Status</h3>
            <div className="space-y-3">
              {Object.entries(data.bookings_by_status).map(([status, count]) => {
                const total = Object.values(data.bookings_by_status).reduce((a, b) => a + b, 0);
                const pct = Math.round((count / total) * 100);
                return (
                  <div key={status}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-cream/60">{status.replace("_", " ")}</span>
                      <span className="text-cream font-semibold">{count} ({pct}%)</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${pct}%`,
                          background: status === "CONFIRMED" || status === "COMPLETED" ? "#4C9A2A" : status.includes("PENDING") ? "#F4B400" : "#ef4444",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent bookings table */}
        <div className="bg-charcoal-700 border border-white/5 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-white/5">
            <h3 className="font-semibold text-cream">Recent Bookings</h3>
            <a href="/admin/bookings" className="text-sun-yellow hover:text-yellow-300 text-sm font-medium transition-colors flex items-center gap-1">
              View all <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="table-th">Reference</th>
                  <th className="table-th">Guest</th>
                  <th className="table-th">Package</th>
                  <th className="table-th">Date</th>
                  <th className="table-th">Total</th>
                  <th className="table-th">Status</th>
                  <th className="table-th">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {RECENT_BOOKINGS.map((b) => (
                  <tr key={b.ref} className="hover:bg-white/2 transition-colors">
                    <td className="table-td font-mono text-sun-yellow text-xs">{b.ref}</td>
                    <td className="table-td font-medium text-cream">{b.name}</td>
                    <td className="table-td text-cream/60">{b.package}</td>
                    <td className="table-td text-cream/60">{b.date}</td>
                    <td className="table-td font-semibold text-cream">{b.total}</td>
                    <td className="table-td">
                      <span className={STATUS_STYLES[b.status] ?? "badge-gray"}>{b.status.replace("_", " ")}</span>
                    </td>
                    <td className="table-td">
                      <a href={`/admin/bookings/${b.ref}`} className="text-sun-yellow hover:text-yellow-300 text-xs font-medium transition-colors">
                        View
                      </a>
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
