"use client";
import { Star } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { day, guests, money, time } from "@/lib/format";
import { loginUrl } from "@/lib/selection";
import { api, ApiError, useSession } from "@/lib/session";
import type { Booking, Customer } from "@/lib/types";
import { Field, Notice, Residency } from "./Form";

const STATUS: Record<Booking["status"], [string, string]> = {
  PENDING_APPROVAL: ["Waiting for us to confirm", "bg-helmet"],
  CONFIRMED: ["Confirmed", "bg-river text-foam"],
  COMPLETED: ["Completed", "bg-reed"],
  REJECTED: ["Not available", "bg-vest text-foam"],
  CANCELLED: ["Cancelled", "bg-reed"],
  NO_SHOW: ["Missed", "bg-reed"],
  EXPIRED: ["Expired", "bg-reed"],
};
const OPEN = ["PENDING_APPROVAL", "CONFIRMED"];
const text = (e: unknown) => (e instanceof ApiError ? e.message : "Something went wrong. Try again.");

function ReviewForm({ booking, onDone }: { booking: Booking; onDone: (b: Booking) => void }) {
  const [rating, setRating] = useState(5);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const comment = new FormData(event.currentTarget).get("comment");
    try {
      onDone(await api<Booking>(`/customer-auth/bookings/${booking.id}/review`, { body: { rating, comment } }));
    } catch (e) {
      setError(text(e));
    }
  }
  return (
    <form onSubmit={submit} className="mt-5 space-y-4 border-t border-reed pt-5">
      <fieldset>
        <legend className="font-bold">How was your trip?</legend>
        <div className="flex">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="grid size-12 cursor-pointer place-items-center has-focus-visible:outline-3 has-focus-visible:outline-river">
              <input type="radio" name="rating" className="sr-only" checked={rating === n} onChange={() => setRating(n)} aria-label={`${n} stars`} />
              <Star aria-hidden="true" className={n <= rating ? "fill-helmet text-helmet" : "text-moss"} />
            </label>
          ))}
        </div>
      </fieldset>
      <textarea name="comment" aria-label="Your review" required minLength={10} maxLength={1000} rows={3} className="field" placeholder="What should other guests know?" />
      {error && <Notice>{error}</Notice>}
      <button type="submit" className="btn btn-line">Send review</button>
    </form>
  );
}

function BookingItem({ booking: b, onChange }: { booking: Booking; onChange: (b: Booking) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [label, colour] = STATUS[b.status];
  const title = [b.package_title, ...b.activities.map((a) => a.name)].filter(Boolean).join(", ");

  async function cancel() {
    setBusy(true);
    try {
      onChange(await api<Booking>(`/customer-auth/bookings/${b.id}/cancel`, { method: "POST" }));
    } catch (e) {
      setError(text(e));
    } finally {
      setBusy(false);
      dialog.current?.close();
    }
  }

  return (
    <li className="bg-foam p-5 sm:p-7">
      <p className={`inline-block rounded-sm px-2.5 py-1 text-sm font-bold ${colour}`}>{label}</p>
      <h3 className="mt-3 text-4xl">{title}</h3>
      <p className="mt-2 text-lg font-bold">
        {day(b.date)}, {time(b.slot)}
      </p>
      <p className="text-moss">
        {guests(b.guests.adults, b.guests.children)}. {money(b.price_snapshot.total, b.price_snapshot.currency)}
        {b.payment_status === "PAID" ? ", paid" : OPEN.includes(b.status) ? " to pay on arrival" : ""}.
      </p>
      <p className="mt-1 text-sm text-moss">Reference {b.reference}</p>
      {b.status_reason && <p className="mt-3 border-l-4 border-vest pl-3">{b.status_reason}</p>}
      {error && (
        <div className="mt-4">
          <Notice>{error}</Notice>
        </div>
      )}
      {OPEN.includes(b.status) && (
        <button type="button" className="link mt-3 min-h-11" onClick={() => dialog.current?.showModal()}>
          Cancel booking
        </button>
      )}
      {b.status === "COMPLETED" && !b.reviewed && <ReviewForm booking={b} onDone={onChange} />}
      {b.reviewed && <p className="mt-3 text-river">Thank you for your review.</p>}
      <dialog ref={dialog} aria-labelledby={`cancel-${b.id}`}>
        <h2 id={`cancel-${b.id}`} className="text-4xl">
          Cancel this trip?
        </h2>
        <p className="mt-3">
          {title}, {day(b.date)}. Your time will be offered to someone else.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button type="button" className="btn btn-danger" disabled={busy} onClick={cancel}>
            Cancel booking
          </button>
          <button type="button" className="btn btn-line" onClick={() => dialog.current?.close()}>
            Keep it
          </button>
        </div>
      </dialog>
    </li>
  );
}

function Profile({ customer }: { customer: Customer }) {
  const { setCustomer } = useSession();
  const [local, setLocal] = useState(customer.is_local);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      const body = { name: form.get("name"), phone: form.get("phone"), is_local: local };
      setCustomer(await api<Customer>("/customer-auth/me", { method: "PATCH", body }));
      setResult({ ok: true, text: "Saved" });
    } catch (e) {
      setResult({ ok: false, text: text(e) });
    }
  }
  return (
    <form onSubmit={submit} className="max-w-md space-y-5">
      <Field label="Your name" name="name" defaultValue={customer.name} required minLength={2} maxLength={120} />
      <Field label="Phone or WhatsApp" name="phone" type="tel" defaultValue={customer.phone} required pattern="\+?[0-9 \(\)\-]{7,25}" />
      <Residency value={local} onChange={setLocal} />
      {result && <Notice kind={result.ok ? "good" : "error"}>{result.text}</Notice>}
      <button type="submit" className="btn btn-line">Save details</button>
    </form>
  );
}

export function Account() {
  const router = useRouter();
  const booked = useSearchParams().get("booked");
  const { status, customer, leave } = useSession();
  const [bookings, setBookings] = useState<Booking[] | null>(null);
  const [error, setError] = useState("");
  const leaving = useRef(false);

  useEffect(() => {
    if (status === "out" && !leaving.current) router.replace(loginUrl("/account"));
    if (status !== "in") return;
    api<Booking[]>("/customer-auth/bookings")
      .then(setBookings)
      .catch((e) => setError(text(e)));
  }, [status, router]);

  if (status !== "in" || !customer) {
    return (
      <p role="status" className="wrap py-24 text-lg">
        Checking your account…
      </p>
    );
  }
  async function signOut() {
    leaving.current = true; // the guard above would otherwise send them to the sign-in page
    try {
      await leave();
      router.replace("/");
    } catch (e) {
      leaving.current = false;
      setError(text(e));
    }
  }
  const replace = (b: Booking) => setBookings((all) => all?.map((x) => (x.id === b.id ? b : x)) ?? null);
  const fresh = bookings?.find((b) => b.reference === booked && b.status === "PENDING_APPROVAL");
  const open = bookings?.filter((b) => OPEN.includes(b.status)).sort((a, b) => a.date.localeCompare(b.date)) ?? [];
  const past = bookings?.filter((b) => !OPEN.includes(b.status)) ?? [];

  return (
    <div className="wrap py-10">
      {fresh && (
        <div role="status" className="mb-10 bg-helmet p-6 sm:p-10">
          <h2 className="text-5xl">Request sent</h2>
          <p className="mt-3 max-w-xl text-lg">
            We will call or WhatsApp {customer.phone} to confirm {day(fresh.date)} at {time(fresh.slot)}. Your reference is{" "}
            <strong>{fresh.reference}</strong>.
          </p>
        </div>
      )}
      <h1>My bookings</h1>
      {error && (
        <div className="mt-8">
          <Notice>{error}</Notice>
        </div>
      )}
      {!bookings && !error && (
        <p role="status" className="mt-8">
          Loading your bookings…
        </p>
      )}
      {bookings && open.length === 0 && (
        <div className="mt-8">
          <p className="text-lg">You have no upcoming trips.</p>
          <Link href="/book" className="btn btn-main mt-4">
            Book a trip
          </Link>
        </div>
      )}
      {open.length > 0 && (
        <ul className="mt-8 grid gap-4 lg:grid-cols-2">
          {open.map((b) => (
            <BookingItem key={b.id} booking={b} onChange={replace} />
          ))}
        </ul>
      )}
      {past.length > 0 && (
        <section className="mt-16">
          <h2>Earlier</h2>
          <ul className="mt-6 grid gap-4 lg:grid-cols-2">
            {past.map((b) => (
              <BookingItem key={b.id} booking={b} onChange={replace} />
            ))}
          </ul>
        </section>
      )}
      <section className="mt-16 border-t-2 border-ink pt-8">
        <h2 className="mb-2">My details</h2>
        <p className="mb-6 text-moss">{customer.email}</p>
        <Profile customer={customer} />
        <button
          type="button"
          className="link mt-10 min-h-11"
          onClick={signOut}
        >
          Sign out
        </button>
      </section>
    </div>
  );
}
