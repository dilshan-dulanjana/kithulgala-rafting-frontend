import type { Metadata } from "next";
import { ForgotPassword } from "@/components/PasswordForms";
import { Shell } from "@/components/Shell";

export const metadata: Metadata = { title: "Reset your password", robots: { index: false } };

export default function Page() {
  return (
    <Shell>
      <ForgotPassword />
    </Shell>
  );
}
