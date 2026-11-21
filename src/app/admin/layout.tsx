import React from "react";
import { AuthProvider } from "@/lib/auth-context";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Kithulgala Admin" },
  robots: "noindex,nofollow",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div className="admin-bg min-h-screen">{children}</div>
    </AuthProvider>
  );
}
