"use client";
import React from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard, Package, Calendar, Users, BarChart3,
  Settings, Image, FileText, Star, MessageSquare, LogOut,
  Waves, ChevronRight, Bell, Shield
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Bookings", href: "/admin/bookings", icon: Calendar },
  { label: "Packages", href: "/admin/packages", icon: Package },
  { label: "Customers", href: "/admin/customers", icon: Users },
  { label: "Events & Promos", href: "/admin/events", icon: Bell },
  { label: "Media", href: "/admin/media", icon: Image },
  { label: "Blog Posts", href: "/admin/blog", icon: FileText },
  { label: "Reviews", href: "/admin/reviews", icon: Star },
  { label: "Reports", href: "/admin/reports", icon: BarChart3 },
  { label: "Audit Logs", href: "/admin/audit", icon: Shield },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminSidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/admin/login");
  };

  return (
    <aside className="w-64 h-screen bg-charcoal-800 border-r border-white/5 flex flex-col flex-shrink-0 sticky top-0">
      {/* Logo */}
      <div className="p-5 border-b border-white/5">
        <Link href="/admin" className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-sun-yellow rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
            <Waves className="w-4 h-4 text-charcoal" />
          </div>
          <div>
            <div className="font-display font-bold text-cream text-sm leading-tight">Kithulgala</div>
            <div className="text-sun-yellow text-xs font-semibold">Admin Panel</div>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 overflow-y-auto space-y-0.5">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || (href !== "/admin" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn("admin-sidebar-link", active && "active")}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1 text-sm">{label}</span>
              {active && <ChevronRight className="w-3 h-3" />}
            </Link>
          );
        })}
      </nav>

      {/* User info + logout */}
      <div className="p-3 border-t border-white/5">
        {user && (
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 bg-gradient-to-br from-forest-green to-leaf-green rounded-full flex items-center justify-center font-bold text-cream text-sm flex-shrink-0">
              {user.email[0].toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="text-cream text-xs font-medium truncate">{user.email}</div>
              <div className="text-cream/30 text-xs capitalize">{user.role.toLowerCase()}</div>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="admin-sidebar-link w-full text-red-400/70 hover:text-red-400 hover:bg-red-500/5"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm">Sign Out</span>
        </button>
        <Link href="/" className="admin-sidebar-link text-xs mt-1">
          <Waves className="w-3.5 h-3.5" />
          <span className="text-xs">View Public Site</span>
        </Link>
      </div>
    </aside>
  );
}
