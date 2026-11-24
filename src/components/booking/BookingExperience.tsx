"use client";
import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Check,
  Plus,
  Calendar as CalendarIcon,
  Clock,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Lock,
  Loader2,
  CheckCircle,
  Hourglass,
  Users,
} from "lucide-react";
import {
  api,
  type Activity,
  type CalendarResponse,
  type CustomerBooking,
} from "@/lib/api";
import { useCustomerAuth } from "@/lib/customer-auth";
import { formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function toMonthKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export default function BookingExperience({ activities }: { activities: Activity[] }) {
  const { customer, token, login, register } = useCustomerAuth();

  // Multi-activity cart & guest state
  const [selectedIds, setSelectedIds] = useState<string[]>(
    activities[0] ? [activities[0].id] : []
  );
  const [audience, setAudience] = useState<"LOCAL" | "FOREIGN">("LOCAL");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [notes, setNotes] = useState("");

  // Live Calendar state
  const [monthDate, setMonthDate] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [calendarData, setCalendarData] = useState<CalendarResponse | null>(null);
  const [loadingCal, setLoadingCal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<string>("");

  // Inline Customer Auth state (when not signed in)
  const [authMode, setAuthMode] = useState<"login" | "register">("register");
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [authBusy, setAuthBusy] = useState(false);

  // Checkout result
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<CustomerBooking | null>(null);

  const monthKey = toMonthKey(monthDate);

  const fetchCalendar = useCallback(async () => {
    setLoadingCal(true);
    try {
      const data = await api.calendar.get(monthKey);
      setCalendarData(data);
    } catch {
      // Fallback generated client-side if backend is offline
      const year = monthDate.getFullYear();
      const mon = monthDate.getMonth();
      const lastDay = new Date(year, mon + 1, 0).getDate();
      const todayStr = new Date().toISOString().slice(0, 10);
      const slots = ["08:00", "11:00", "14:00", "16:00"];
      const days = Array.from({ length: lastDay }, (_, i) => {
        const dStr = `${year}-${String(mon + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`;
        const isPast = dStr < todayStr;
        return {
          date: dStr,
          is_past: isPast,
          fully_booked: false,
          available_slots_count: isPast ? 0 : slots.length,
          slots: slots.map((s) => ({
            slot: s,
            status: (isPast ? "PAST" : "AVAILABLE") as "PAST" | "AVAILABLE",
            available: !isPast,
          })),
        };
      });
      setCalendarData({ month: monthKey, time_slots: slots, days });
    } finally {
      setLoadingCal(false);
    }
  }, [monthKey, monthDate]);

  useEffect(() => {
    fetchCalendar();
  }, [fetchCalendar]);

  const toggleActivity = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectedActivities = activities.filter((a) => selectedIds.includes(a.id));
  const totalGuests = adults + children;
  const currency = audience === "LOCAL" ? "LKR" : "USD";
  const totalAmount = selectedActivities.reduce(
    (sum, a) =>
      sum + (audience === "LOCAL" ? a.price_local : a.price_foreign) * totalGuests,
    0
  );

  const selectedDayObj = calendarData?.days.find((d) => d.date === selectedDate);
  const firstWeekday = new Date(
    monthDate.getFullYear(),
    monthDate.getMonth(),
    1
  ).getDay();

  const handleInlineAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthBusy(true);
    try {
      if (authMode === "login") {
        await login(authForm.email, authForm.password);
        toast.success("Signed in! You can now confirm your booking.");
      } else {
        await register({
          name: authForm.name,
          email: authForm.email,
          phone: authForm.phone,
          password: authForm.password,
          is_local: audience === "LOCAL",
        });
        toast.success("Account created! You can now confirm your booking.");
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleCheckout = async () => {
    if (!token || !customer) {
      toast.error("Please sign in first to complete your booking.");
      return;
    }
    if (selectedIds.length === 0) {
      toast.error("Please select at least one activity.");
      return;
    }
    if (!selectedDate || !selectedSlot) {
      toast.error("Please pick a date and available time slot from the calendar.");
      return;
    }

    setSubmitting(true);
    try {
      const created = await api.bookings.checkout(
        {
          date: selectedDate,
          slot: selectedSlot,
          audience,
          adults,
          children,
          activity_ids: selectedIds,
          phone: customer.phone,
          notes,
        },
        token
      );
      setConfirmedBooking(created);
      toast.success("Booking submitted! Status: Pending Admin Verification.");
      fetchCalendar();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Booking failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedBooking) {
    return (
      <div className="glass-card p-8 max-w-xl mx-auto text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-sun-yellow/20 text-sun-yellow flex items-center justify-center mx-auto">
          <Hourglass className="w-8 h-8" />
        </div>
        <h3 className="font-display text-2xl font-bold text-cream">
          Booking Received — Pending Verification
        </h3>
        <p className="text-cream/65 text-sm">
          Reference:{" "}
          <span className="font-mono font-bold text-sun-yellow">
            {confirmedBooking.reference}
          </span>
        </p>
        <div className="bg-charcoal rounded-xl p-4 text-left text-sm space-y-2 border border-white/10">
          <div className="flex justify-between">
            <span className="text-cream/50">Date &amp; Time</span>
            <span className="text-cream font-semibold">
              {confirmedBooking.date} at {confirmedBooking.slot}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-cream/50">Activities</span>
            <span className="text-cream font-semibold text-right">
              {confirmedBooking.activities.map((a) => a.name).join(", ")}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-cream/50">Total (Pay on Arrival)</span>
            <span className="text-sun-yellow font-bold">
              {formatPrice(
                confirmedBooking.price_snapshot.total ?? 0,
                confirmedBooking.price_snapshot.currency ?? "LKR"
              )}
            </span>
          </div>
        </div>
        <p className="text-xs text-cream/55 leading-relaxed">
          Our team will contact you shortly on WhatsApp/phone to verify your reservation.
          Once Admin confirms, your slot is officially locked on the calendar!
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link href="/account" className="btn-primary text-sm">
            View My Bookings
          </Link>
          <button
            type="button"
            onClick={() => {
              setConfirmedBooking(null);
              setSelectedSlot("");
            }}
            className="btn-outline text-sm"
          >
            Make Another Booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Step 1: Select Multiple Activities */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sun-yellow">
              Step 1 of 3
            </span>
            <h3 className="font-display text-2xl font-bold text-cream">
              Select Your Activities (Pick One or Multiple)
            </h3>
          </div>
          <div className="inline-flex rounded-full bg-charcoal p-1 border border-white/10">
            {(["LOCAL", "FOREIGN"] as const).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAudience(a)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${
                  audience === a
                    ? "bg-sun-yellow text-charcoal"
                    : "text-cream/65 hover:text-cream"
                }`}
              >
                {a === "LOCAL" ? "Sri Lankan (LKR)" : "Foreign (USD)"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {activities.map((act) => {
            const picked = selectedIds.includes(act.id);
            const price = audience === "LOCAL" ? act.price_local : act.price_foreign;
            return (
              <div
                key={act.id}
                onClick={() => toggleActivity(act.id)}
                className={`cursor-pointer rounded-2xl overflow-hidden border transition-all ${
                  picked
                    ? "border-sun-yellow bg-sun-yellow/10 shadow-lg shadow-sun-yellow/15"
                    : "border-white/10 bg-charcoal-700 hover:border-white/25"
                }`}
              >
                <div className="relative h-40 bg-forest-green/30">
                  {act.images[0]?.url ? (
                    <img
                      src={act.images[0].url}
                      alt={act.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl opacity-30">
                      🌊
                    </div>
                  )}
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-charcoal/90 text-sun-yellow text-xs font-bold">
                    {formatPrice(price, currency)} / person
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display font-bold text-cream text-base">
                      {act.name}
                    </h4>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                        picked
                          ? "bg-sun-yellow text-charcoal"
                          : "bg-white/10 text-cream/70"
                      }`}
                    >
                      {picked ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </div>
                  <p className="text-xs text-cream/60 line-clamp-2">{act.description}</p>
                  <div className="text-[11px] text-leaf-green font-semibold">
                    {act.duration_minutes} min · {act.difficulty}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step 2 & 3: Live Booking Calendar + Checkout / Sign-In */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Live Monthly Calendar */}
        <div className="lg:col-span-7 glass-card p-5 md:p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-sun-yellow">
                Step 2 of 3
              </span>
              <h3 className="font-display text-xl font-bold text-cream flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-sun-yellow" /> Choose Date &amp; Time
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setMonthDate(
                    new Date(monthDate.getFullYear(), monthDate.getMonth() - 1, 1)
                  )
                }
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer"
                aria-label="Previous month"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm font-bold text-cream min-w-[120px] text-center">
                {monthDate.toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <button
                type="button"
                onClick={() =>
                  setMonthDate(
                    new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 1)
                  )
                }
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer"
                aria-label="Next month"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Calendar Legend */}
          <div className="flex flex-wrap gap-4 text-xs text-cream/65">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-leaf-green" /> Available
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sun-yellow" /> Selected
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Booked / Unavailable
            </span>
          </div>

          {loadingCal ? (
            <div className="py-16 flex justify-center">
              <Loader2 className="w-6 h-6 text-sun-yellow animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-7 gap-1.5 text-center">
              {WEEKDAYS.map((w) => (
                <div key={w} className="text-[11px] font-bold text-cream/40 py-1">
                  {w}
                </div>
              ))}
              {Array.from({ length: firstWeekday }).map((_, i) => (
                <div key={`pad-${i}`} />
              ))}
              {calendarData?.days.map((day) => {
                const dayNum = Number(day.date.slice(-2));
                const isSelected = selectedDate === day.date;
                const disabled = day.is_past || day.fully_booked;
                return (
                  <button
                    key={day.date}
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      setSelectedDate(day.date);
                      setSelectedSlot("");
                    }}
                    className={`h-12 rounded-xl flex flex-col items-center justify-center text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-sun-yellow text-charcoal font-bold shadow-md"
                        : day.fully_booked
                        ? "bg-red-500/20 text-red-400 border border-red-500/30 cursor-not-allowed"
                        : day.is_past
                        ? "bg-white/5 text-cream/20 cursor-not-allowed"
                        : "bg-charcoal hover:border-sun-yellow/60 border border-white/10 text-cream cursor-pointer"
                    }`}
                  >
                    <span>{dayNum}</span>
                    {!day.is_past && (
                      <span
                        className={`text-[9px] leading-none mt-0.5 ${
                          isSelected
                            ? "text-charcoal/80"
                            : day.fully_booked
                            ? "text-red-400"
                            : "text-leaf-green"
                        }`}
                      >
                        {day.fully_booked ? "Full" : `${day.available_slots_count} open`}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Time Slots for Selected Day */}
          {selectedDayObj && (
            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="text-sm font-semibold text-cream flex items-center gap-2">
                <Clock className="w-4 h-4 text-sun-yellow" />
                Time Slots for {selectedDayObj.date}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {selectedDayObj.slots.map((s) => (
                  <button
                    key={s.slot}
                    type="button"
                    disabled={!s.available}
                    onClick={() => setSelectedSlot(s.slot)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                      selectedSlot === s.slot
                        ? "bg-sun-yellow text-charcoal border-sun-yellow"
                        : !s.available
                        ? "bg-red-500/15 text-red-400 border-red-500/30 cursor-not-allowed"
                        : "bg-charcoal border-white/15 text-cream hover:border-sun-yellow cursor-pointer"
                    }`}
                  >
                    <div>{s.slot}</div>
                    <div className="text-[10px] font-normal opacity-80">
                      {s.available ? "Available" : s.status === "BLOCKED" ? "Closed" : "Booked"}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Step 3: Cart Checkout & Customer Sign-In */}
        <div className="lg:col-span-5 glass-card p-5 md:p-6 space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sun-yellow">
              Step 3 of 3
            </span>
            <h3 className="font-display text-xl font-bold text-cream flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-sun-yellow" /> Checkout Summary
            </h3>
          </div>

          {/* Guests Counter */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Adults", val: adults, set: setAdults, min: 1 },
              { label: "Children", val: children, set: setChildren, min: 0 },
            ].map(({ label, val, set, min }) => (
              <div key={label} className="bg-charcoal p-3 rounded-xl border border-white/10">
                <div className="text-xs text-cream/55 flex items-center gap-1 mb-1.5">
                  <Users className="w-3.5 h-3.5" /> {label}
                </div>
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => set(Math.max(min, val - 1))}
                    className="w-8 h-8 rounded-lg bg-white/10 font-bold cursor-pointer"
                  >
                    −
                  </button>
                  <span className="font-bold text-cream">{val}</span>
                  <button
                    type="button"
                    onClick={() => set(val + 1)}
                    className="w-8 h-8 rounded-lg bg-white/10 font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Selected Activities List */}
          <div className="bg-charcoal rounded-xl p-4 border border-white/10 space-y-2 text-sm">
            {selectedActivities.length === 0 ? (
              <p className="text-cream/45 text-xs">Select at least one activity above.</p>
            ) : (
              selectedActivities.map((a) => {
                const unit = audience === "LOCAL" ? a.price_local : a.price_foreign;
                return (
                  <div key={a.id} className="flex justify-between gap-2">
                    <span className="text-cream/80">
                      {a.name} × {totalGuests}
                    </span>
                    <span className="font-semibold text-cream">
                      {formatPrice(unit * totalGuests, currency)}
                    </span>
                  </div>
                );
              })
            )}
            <div className="river-divider my-2" />
            <div className="flex justify-between text-xs text-cream/60">
              <span>Date &amp; Slot</span>
              <span>
                {selectedDate && selectedSlot
                  ? `${selectedDate} · ${selectedSlot}`
                  : "Pick from calendar"}
              </span>
            </div>
            <div className="flex justify-between font-bold text-base pt-1">
              <span className="text-cream">Total (Pay On-Site)</span>
              <span className="text-sun-yellow">{formatPrice(totalAmount, currency)}</span>
            </div>
            <p className="text-[11px] text-cream/40">
              Payment is collected manually on-site (Phase 2 online payment gateway ready).
            </p>
          </div>

          {/* Customer Account Gate */}
          {!customer ? (
            <form
              onSubmit={handleInlineAuth}
              className="bg-forest-green/15 border border-leaf-green/30 rounded-xl p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-sun-yellow flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" /> Sign In Required to Book
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setAuthMode((m) => (m === "login" ? "register" : "login"))
                  }
                  className="text-xs text-leaf-green underline cursor-pointer"
                >
                  {authMode === "login" ? "Create Account" : "Have an account? Sign In"}
                </button>
              </div>
              {authMode === "register" && (
                <>
                  <input
                    required
                    placeholder="Full Name"
                    className="input-field text-sm py-2.5"
                    value={authForm.name}
                    onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                  />
                  <input
                    required
                    type="tel"
                    placeholder="WhatsApp / Phone Number"
                    className="input-field text-sm py-2.5"
                    value={authForm.phone}
                    onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                  />
                </>
              )}
              <input
                required
                type="email"
                placeholder="Email Address"
                className="input-field text-sm py-2.5"
                value={authForm.email}
                onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
              />
              <input
                required
                type="password"
                minLength={6}
                placeholder="Password (min 6 chars)"
                className="input-field text-sm py-2.5"
                value={authForm.password}
                onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
              />
              <button
                type="submit"
                disabled={authBusy}
                className="btn-green w-full justify-center text-sm"
              >
                {authBusy && <Loader2 className="w-4 h-4 animate-spin" />}
                {authMode === "login" ? "Sign In & Continue" : "Create Account & Continue"}
              </button>
            </form>
          ) : (
            <div className="space-y-3">
              <div className="text-xs text-leaf-green bg-leaf-green/10 border border-leaf-green/25 rounded-xl px-3.5 py-2.5 flex items-center justify-between">
                <span>
                  Signed in as <strong>{customer.name}</strong> ({customer.phone})
                </span>
                <Link href="/account" className="underline">
                  My Bookings
                </Link>
              </div>
              <textarea
                rows={2}
                placeholder="Special notes (optional, e.g. pickup location, dietary needs)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="input-field text-sm resize-none"
              />
              <button
                type="button"
                disabled={submitting || !selectedDate || !selectedSlot || selectedIds.length === 0}
                onClick={handleCheckout}
                className="btn-primary w-full justify-center text-base disabled:opacity-50"
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <CheckCircle className="w-4 h-4" />
                )}
                {submitting ? "Submitting..." : "Confirm Booking (Pending Verification)"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
