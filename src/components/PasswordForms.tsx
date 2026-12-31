"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { api, ApiError, useSession } from "@/lib/session";
import { Field, Notice } from "./Form";

const message = (e: unknown) => (e instanceof ApiError ? e.message : "Something went wrong. Try again.");

export function ForgotPassword() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    setBusy(true);
    setError("");
    try {
      await api("/customer-auth/forgot-password", { body: { email } });
      setSent(true);
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md px-5 py-12">
      <h1 className="text-6xl">Reset your password</h1>
      {sent ? (
        <div className="mt-8">
          <Notice kind="good">
            If that email has an account, a link is on its way. It works for 30 minutes. Check your spam folder too.
          </Notice>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-8 space-y-5">
          <Field label="Email" name="email" type="email" autoComplete="email" required />
          {error && <Notice>{error}</Notice>}
          <button type="submit" disabled={busy} className="btn btn-main w-full">
            Send me a link
          </button>
        </form>
      )}
    </div>
  );
}

export function ResetPassword() {
  const router = useRouter();
  const { enter } = useSession();
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    // The token is in the #fragment, which browsers never send to a server.
    const read = () => setToken(new URLSearchParams(window.location.hash.slice(1)).get("token") ?? "");
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = new FormData(event.currentTarget).get("password");
    setBusy(true);
    setError("");
    try {
      await enter("reset-password", { token, password });
      router.replace("/account");
    } catch (e) {
      setError(message(e));
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md px-5 py-12">
      <h1 className="text-6xl">Choose a new password</h1>
      {token === "" ? (
        <p className="mt-6 text-lg">
          This link is incomplete.{" "}
          <Link href="/forgot-password" className="link">
            Request a new one
          </Link>
          .
        </p>
      ) : (
        <form onSubmit={submit} className="mt-8 space-y-5">
          <Field
            label="New password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            maxLength={128}
            hint="8 characters or more"
          />
          {error && <Notice>{error}</Notice>}
          <button type="submit" disabled={busy || !token} className="btn btn-main w-full">
            Save password
          </button>
        </form>
      )}
    </div>
  );
}
