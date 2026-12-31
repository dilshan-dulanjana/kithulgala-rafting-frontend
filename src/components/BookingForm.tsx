"use client";
import { Minus, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { activityPrice, day, duration, money, packagePrice, time } from "@/lib/format";
import { bookUrl, loginUrl, type Selection } from "@/lib/selection";
import { api, ApiError, useSession } from "@/lib/session";
import type { Activity, Audience, Booking, Package, Quote } from "@/lib/types";
import { Field, Notice, Residency } from "./Form";
import { TripCalendar } from "./TripCalendar";

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t-2 border-ink py-8">
      <h2 className="mb-5 text-4xl">{title}</h2>
      {children}
    </section>
  );
}

function Counter({ label, value, min, onChange }: { label: string; value: number; min: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-lg font-bold">{label}</span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label={`Fewer ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          className="grid size-12 place-items-center rounded-full border-2 border-ink disabled:border-reed disabled:text-reed"
        >
          <Minus aria-hidden="true" />
        </button>
        <output aria-label={label} className="w-12 text-center text-xl font-bold">
          {value}
        </output>
        <button
          type="button"
          aria-label={`More ${label.toLowerCase()}`}
          disabled={value >= 50}
          onClick={() => onChange(value + 1)}
          className="grid size-12 place-items-center rounded-full border-2 border-ink disabled:border-reed"
        >
          <Plus aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function Choice({ type, checked, onChange, title, detail, price }: {
  type: "radio" | "checkbox";
  checked: boolean;
  onChange: () => void;
  title: string;
  detail: string;
  price: string;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-4 rounded-md border-2 border-reed bg-foam p-4 has-checked:border-river has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-river">
      <input type={type} name={type} checked={checked} onChange={onChange} className="size-6 shrink-0 accent-river" />
      <span className="min-w-0 flex-1">
        <span className="block font-bold">{title}</span>
        <span className="block text-sm text-moss">{detail}</span>
      </span>
      <span className="shrink-0 font-bold">{price}</span>
    </label>
  );
}

export function BookingForm({ initial, packages, activities, today }: {
  initial: Selection;
  packages: Package[];
  activities: Activity[];
  today: string;
}) {
  const router = useRouter();
  const { status, customer } = useSession();
  const [choice, setChoice] = useState<Selection>(() => ({
    ...initial,
    // Something deleted since the link was made is dropped rather than failing at the end.
    package: packages.some((p) => p.slug === initial.package) ? initial.package : "",
    activities: initial.activities.filter((s) => activities.some((a) => a.slug === s)),
    date: initial.date >= today ? initial.date : "",
  }));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [localOverride, setLocal] = useState<boolean | null>(null);
  const local = localOverride ?? customer?.is_local ?? false;
  const [quote, setQuote] = useState<{ key: string; data?: Quote; error?: string } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const errorBox = useRef<HTMLDivElement>(null);
  const audience: Audience = local ? "LOCAL" : "FOREIGN";
  const update = (changes: Partial<Selection>) => setChoice((c) => ({ ...c, ...changes }));

  // The address always describes the current choice, so signing in or refreshing keeps it.
  useEffect(() => {
    window.history.replaceState(null, "", bookUrl(choice));
  }, [choice]);
  useEffect(() => {
    if (status === "out") router.replace(loginUrl(bookUrl(choice)));
  }, [status, choice, router]);

  const pkg = packages.find((p) => p.slug === choice.package);
  const picked = activities.filter((a) => choice.activities.includes(a.slug));
  const order = useMemo(() => {
    if (!pkg && !picked.length) return null;
    return {
      date: choice.date || today,
      audience,
      adults,
      children,
      package_id: pkg?.id,
      activity_ids: picked.map((a) => a.id),
      promo_code: choice.promo || undefined,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- picked is derived from choice
  }, [choice, audience, adults, children, today]);
  // A code depends on the trip date, so it is only checked once a date is chosen.
  const quoteKey = JSON.stringify(order && !choice.date ? { ...order, promo_code: undefined } : order);

  useEffect(() => {
    if (quoteKey === "null" || status !== "in") return;
    const timer = setTimeout(() => {
      api<Quote>("/bookings/quote", { body: JSON.parse(quoteKey) })
        .then((data) => setQuote({ key: quoteKey, data }))
        .catch((e: Error) => setQuote({ key: quoteKey, error: e.message }));
    }, 250);
    return () => clearTimeout(timer);
  }, [quoteKey, status]);

  const current = quote?.key === quoteKey ? quote : null;
  const price = (p: { amount: number; currency: string } | undefined) => (p ? money(p.amount, p.currency) : "Ask us");
  const missing = !order ? "Choose a package or an activity" : !choice.date ? "Choose a date" : !choice.slot ? "Choose a time" : "";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (missing || !order || current?.error) {
      setError(missing || current?.error || "");
      requestAnimationFrame(() => errorBox.current?.scrollIntoView({ block: "center" }));
      return;
    }
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const booking = await api<Booking>("/bookings/checkout", {
        body: { ...order, slot: choice.slot, phone: form.get("phone") || undefined, notes: form.get("notes") },
      });
      router.push(`/account?booked=${encodeURIComponent(booking.reference)}`);
    } catch (e) {
      setBusy(false);
      if (e instanceof ApiError && e.status === 401) return router.replace(loginUrl(bookUrl(choice)));
      setError(e instanceof ApiError ? e.message : "Something went wrong. Try again.");
      requestAnimationFrame(() => errorBox.current?.scrollIntoView({ block: "center" }));
    }
  }

  if (status !== "in") {
    return (
      <p role="status" className="wrap py-24 text-lg">
        Checking your account…
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="wrap grid gap-x-16 pt-10 pb-16 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <h1 className="mb-10">Book your trip</h1>
        <Part title="Who is coming?">
          <div className="space-y-4">
            <Residency value={local} onChange={setLocal} />
            <div className="divide-y divide-reed">
              <Counter label="Adults" value={adults} min={1} onChange={setAdults} />
              <Counter label="Children" value={children} min={0} onChange={setChildren} />
            </div>
          </div>
        </Part>
        <Part title="What would you like to do?">
          {packages.length > 0 && (
            <fieldset className="space-y-2">
              <legend className="mb-2 font-bold">Package</legend>
              {packages.map((p) => (
                <Choice
                  key={p.id}
                  type="radio"
                  checked={choice.package === p.slug}
                  onChange={() => update({ package: p.slug })}
                  title={p.title}
                  detail={`${duration(p.duration_minutes)}, age ${p.min_age} and over`}
                  price={price(packagePrice(p, audience))}
                />
              ))}
              {choice.package && (
                <button type="button" className="link py-2" onClick={() => update({ package: "" })}>
                  No package, only activities
                </button>
              )}
            </fieldset>
          )}
          {activities.length > 0 && (
            <fieldset className="mt-6 space-y-2">
              <legend className="mb-2 font-bold">{choice.package ? "Add activities" : "Activities"}</legend>
              {activities.map((a) => (
                <Choice
                  key={a.id}
                  type="checkbox"
                  checked={choice.activities.includes(a.slug)}
                  onChange={() =>
                    update({
                      activities: choice.activities.includes(a.slug)
                        ? choice.activities.filter((s) => s !== a.slug)
                        : [...choice.activities, a.slug],
                    })
                  }
                  title={a.name}
                  detail={duration(a.duration_minutes)}
                  price={price(activityPrice(a, audience))}
                />
              ))}
            </fieldset>
          )}
          <p className="mt-3 text-sm text-moss">Prices are per person.</p>
        </Part>
        <Part title="When?">
          <TripCalendar
            today={today}
            date={choice.date}
            slot={choice.slot}
            onChange={(date, slot) => update({ date, slot })}
          />
        </Part>
        <Part title="Your details">
          <div className="space-y-5">
            <Field
              label="Phone or WhatsApp"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              defaultValue={customer?.phone}
              pattern="\+?[0-9 \(\)\-]{7,25}"
              title="A phone number, like +94 77 123 4567"
              hint="We use this number to confirm your trip."
            />
            <div>
              <label htmlFor="notes" className="mb-1.5 block font-bold">
                Anything we should know? <span className="font-normal text-moss">Optional</span>
              </label>
              <textarea id="notes" name="notes" rows={3} maxLength={500} className="field" placeholder="Non-swimmers, injuries, pickup questions" />
            </div>
            <Field
              label="Promo code"
              name="promo"
              autoCapitalize="characters"
              autoComplete="off"
              maxLength={30}
              value={choice.promo}
              onChange={(e) => update({ promo: e.target.value.replace(/[^A-Za-z0-9_-]/g, "").toUpperCase() })}
              hint={choice.promo && !choice.date ? "We check the code once you choose a date." : undefined}
            />
          </div>
        </Part>
      </div>

      <aside aria-label="Your booking" className="self-start bg-ink p-6 text-foam sm:p-8 lg:sticky lg:top-24">
        <h2 className="text-4xl">Your booking</h2>
        <p className="mt-3">
          {choice.date ? day(choice.date) : "No date yet"}
          {choice.date && choice.slot && ` at ${time(choice.slot)}`}
        </p>
        {current?.data ? (
          <>
            <dl className="mt-5 space-y-2 border-t border-foam/25 pt-5">
              {current.data.lines.map((l) => (
                <div key={l.label} className="flex justify-between gap-4">
                  <dt>
                    {l.label} × {l.qty}
                  </dt>
                  <dd className="shrink-0">{money(l.amount, current.data!.currency)}</dd>
                </div>
              ))}
              {current.data.discount > 0 && (
                <div className="flex justify-between gap-4 font-bold text-helmet">
                  <dt>Code {choice.promo}</dt>
                  <dd>−{money(current.data.discount, current.data.currency)}</dd>
                </div>
              )}
            </dl>
            <p className="mt-5 flex items-end justify-between border-t border-foam/25 pt-5">
              <span>Pay on arrival</span>
              <strong className="font-display text-5xl leading-none" data-testid="total">
                {money(current.data.total, current.data.currency)}
              </strong>
            </p>
          </>
        ) : (
          <p className="mt-5 border-t border-foam/25 pt-5 text-reed" role="status">
            {current?.error ?? (order ? "Working out the price…" : "Choose a package or an activity to see the price.")}
          </p>
        )}
        <div ref={errorBox} className="mt-5 text-ink">
          {error && <Notice>{error}</Notice>}
        </div>
        <button type="submit" disabled={busy} className="btn btn-main mt-5 w-full">
          {busy ? "Sending…" : "Send booking request"}
        </button>
        <p className="mt-3 text-sm text-reed">No payment now. We call or WhatsApp you to confirm.</p>
      </aside>
    </form>
  );
}
