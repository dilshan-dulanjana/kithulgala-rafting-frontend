"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { day, time } from "@/lib/format";
import { api } from "@/lib/session";
import type { Calendar } from "@/lib/types";
import { Notice } from "./Form";

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function shiftMonth(month: string, by: number): string {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1 + by, 1)).toISOString().slice(0, 7);
}

export function TripCalendar({
  today,
  date,
  slot,
  onChange,
}: {
  today: string;
  date: string;
  slot: string;
  onChange: (date: string, slot: string) => void;
}) {
  const [month, setMonth] = useState((date >= today ? date : today).slice(0, 7));
  const [calendar, setCalendar] = useState<Calendar | null>(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    api<Calendar>(`/availability/calendar?month=${month}`)
      .then((c) => {
        if (!active) return;
        setCalendar(c);
        setError("");
      })
      .catch((e: Error) => active && setError(e.message));
    return () => {
      active = false;
    };
  }, [month, attempt]);

  const loaded = calendar?.month === month ? calendar : null;
  const blanks = (new Date(`${month}-01T00:00:00Z`).getUTCDay() + 6) % 7;
  const selected = loaded?.days.find((d) => d.date === date);
  const first = today.slice(0, 7);
  const label = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${month}-01T00:00:00Z`),
  );

  return (
    <div>
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          disabled={month <= first}
          onClick={() => setMonth(shiftMonth(month, -1))}
          className="grid size-12 place-items-center disabled:opacity-25"
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <p className="font-display text-3xl font-extrabold" aria-live="polite">
          {label}
        </p>
        <button
          type="button"
          aria-label="Next month"
          disabled={month >= shiftMonth(first, 12)}
          onClick={() => setMonth(shiftMonth(month, 1))}
          className="grid size-12 place-items-center disabled:opacity-25"
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      {error ? (
        <Notice>
          {error}{" "}
          <button type="button" className="link" onClick={() => setAttempt((n) => n + 1)}>
            Try again
          </button>
        </Notice>
      ) : (
        <div className="grid min-h-80 grid-cols-7 content-start gap-1 text-center" aria-busy={!loaded}>
          {WEEK.map((w) => (
            <span key={w} className="py-1 text-sm text-moss">
              {w}
            </span>
          ))}
          {Array.from({ length: blanks }, (_, i) => (
            <span key={i} />
          ))}
          {loaded?.days.map((d) => {
            const open = d.available_slots_count > 0;
            const chosen = d.date === date;
            const state = open ? `${d.available_slots_count} times open` : d.is_past ? "not available" : "full";
            return (
              <button
                key={d.date}
                type="button"
                disabled={!open}
                aria-pressed={chosen}
                aria-label={`${day(d.date)}, ${state}`}
                onClick={() => onChange(d.date, d.slots.some((s) => s.slot === slot && s.available) ? slot : "")}
                className={`grid aspect-square min-h-11 w-full place-items-center rounded-md text-lg font-bold ${
                  chosen
                    ? "bg-river text-foam"
                    : open
                      ? "bg-foam hover:bg-reed"
                      : `font-normal text-moss/60 ${d.is_past ? "" : "line-through"}`
                }`}
              >
                {Number(d.date.slice(8))}
              </button>
            );
          })}
        </div>
      )}
      {selected && (
        <fieldset className="mt-6">
          <legend className="mb-2 font-bold">Departure on {day(date)}</legend>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {selected.slots.map((s) => (
              <label
                key={s.slot}
                className={`flex min-h-13 items-center justify-center rounded-md border-2 font-bold has-checked:border-river has-checked:bg-river has-checked:text-foam has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-river ${s.available ? "cursor-pointer border-reed bg-foam" : "border-transparent font-normal text-moss line-through"}`}
              >
                <input
                  type="radio"
                  name="slot"
                  className="sr-only"
                  disabled={!s.available}
                  checked={slot === s.slot && s.available}
                  onChange={() => onChange(date, s.slot)}
                />
                {time(s.slot)}
              </label>
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );
}
