import type { Metadata } from "next";
import { ResetPassword } from "@/components/PasswordForms";
import { Shell } from "@/components/Shell";

export const metadata: Metadata = { title: "Choose a new password", robots: { index: false } };

export default function Page() {
  return (
    <Shell>
      <ResetPassword />
    </Shell>
  );
}
