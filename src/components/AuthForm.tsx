"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { loginUrl, parseSelection, safeNext } from "@/lib/selection";
import { ApiError, useSession } from "@/lib/session";
import { Field, Notice, Residency } from "./Form";

type Names = Record<string, string>; // slug -> title

/** Sign in or register, then go straight back to the trip the visitor was booking. */
export function AuthForm({ mode, names }: { mode: "login" | "register"; names: Names }) {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const { status, enter } = useSession();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [local, setLocal] = useState(false);
  const register = mode === "register";

  useEffect(() => {
    if (status === "in") router.replace(next);
  }, [status, next, router]);

  const booking = next.startsWith("/book") ? parseSelection(new URLSearchParams(next.split("?")[1])) : null;
  const chosen = booking
    ? [booking.package, ...booking.activities].map((slug) => names[slug]).filter(Boolean)
    : [];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    delete form.residency;
    setBusy(true);
    setError("");
    try {
      await enter(mode, register ? { ...form, is_local: local } : form);
      // The effect above sends them on.
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Something went wrong. Try again.");
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md px-5 py-12">
      <h1 className="text-6xl">{register ? "Create your account" : "Sign in"}</h1>
      {booking && (
        <p className="mt-4 text-lg text-moss">
          {chosen.length ? (
            <>
              Then you can finish booking <strong className="text-ink">{chosen.join(", ")}</strong>.
            </>
          ) : (
            "Then you can finish your booking."
          )}
        </p>
      )}
      <form onSubmit={submit} className="mt-8 space-y-5">
        {register && <Field label="Your name" name="name" autoComplete="name" required minLength={2} maxLength={120} />}
        <Field label="Email" name="email" type="email" autoComplete="email" inputMode="email" required />
        {register && (
          <>
            <Field
              label="Phone or WhatsApp"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              pattern="\+?[0-9 \(\)\-]{7,25}"
              title="A phone number, like +94 77 123 4567"
              hint="We call or message this number to confirm your trip. Add your country code."
            />
            <Residency value={local} onChange={setLocal} />
          </>
        )}
        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete={register ? "new-password" : "current-password"}
          required
          minLength={register ? 8 : 1}
          maxLength={128}
          hint={register ? "8 characters or more" : undefined}
        />
        {error && <Notice>{error}</Notice>}
        <button type="submit" disabled={busy || status !== "out"} className="btn btn-main w-full">
          {busy ? "One moment…" : register ? "Create account" : "Sign in"}
        </button>
        {register && (
          <p className="text-moss">
            Our{" "}
            <Link href="/privacy" className="link">
              privacy notice
            </Link>{" "}
            explains how we use your details.
          </p>
        )}
      </form>
      <div className="mt-8 space-y-3">
        <p>
          {register ? "Already have an account? " : "New here? "}
          <Link href={loginUrl(next, register ? "/login" : "/register")} className="link">
            {register ? "Sign in" : "Create an account"}
          </Link>
        </p>
        {!register && (
          <p>
            <Link href="/forgot-password" className="link">
              Forgot your password?
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
