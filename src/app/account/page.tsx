import type { Metadata } from "next";
import { Suspense } from "react";
import { Account } from "@/components/Account";
import { Shell } from "@/components/Shell";

export const metadata: Metadata = { title: "My bookings", robots: { index: false } };

export default function AccountPage() {
  return (
    <Shell>
      <Suspense>
        <Account />
      </Suspense>
    </Shell>
  );
}
