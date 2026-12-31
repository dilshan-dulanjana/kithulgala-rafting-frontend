import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/AuthForm";
import { Shell } from "@/components/Shell";
import { getTripNames } from "@/lib/content";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default async function Page() {
  const names = await getTripNames();
  return (
    <Shell>
      <Suspense>
        <AuthForm mode="login" names={names} />
      </Suspense>
    </Shell>
  );
}
