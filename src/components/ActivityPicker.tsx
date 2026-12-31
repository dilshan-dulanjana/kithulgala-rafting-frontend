"use client";
import { Check, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { activityPrice, duration, money } from "@/lib/format";
import { bookUrl } from "@/lib/selection";
import type { Activity } from "@/lib/types";
import { Rapids } from "./Rapids";

/** Tap to add activities, then book them together. */
export function ActivityPicker({ activities }: { activities: Activity[] }) {
  const [chosen, setChosen] = useState<string[]>([]);
  const toggle = (slug: string) =>
    setChosen((now) => (now.includes(slug) ? now.filter((s) => s !== slug) : [...now, slug]));

  return (
    <>
      <ul className="divide-y divide-foam/20 border-y border-foam/20">
        {activities.map((a) => {
          const on = chosen.includes(a.slug);
          const visitor = activityPrice(a, "FOREIGN");
          const local = activityPrice(a, "LOCAL");
          return (
            <li key={a.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(a.slug)}
                className="flex w-full items-start gap-4 py-6 text-left"
              >
                <span
                  className={`mt-0.5 grid size-11 shrink-0 place-items-center rounded-full border-2 ${on ? "border-helmet bg-helmet text-ink" : "border-foam/60"}`}
                >
                  {on ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}
                </span>
                <span className="min-w-0 flex-1 md:grid md:grid-cols-[1.2fr_1.5fr_1fr] md:gap-8">
                  <span className="block font-display text-3xl leading-none font-extrabold">{a.name}</span>
                  <span className="mt-2 block text-reed md:mt-0">{a.description}</span>
                  <span className="mt-3 block md:mt-0">
                    <span className="block font-bold">
                      {money(visitor.amount, visitor.currency)} or {money(local.amount, local.currency)}
                    </span>
                    <span className="mt-1 flex flex-wrap gap-x-4 [&_.stroke-reed]:stroke-foam/25 [&_.stroke-river]:stroke-helmet">
                      {duration(a.duration_minutes)}
                      <Rapids level={a.difficulty} />
                    </span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-8" aria-live="polite">
        {chosen.length ? (
          <Link href={bookUrl({ activities: chosen })} className="btn btn-main w-full sm:w-auto">
            Book {chosen.length === 1 ? "this activity" : `these ${chosen.length} activities`}
          </Link>
        ) : (
          <p className="text-reed">
            Tap an activity to add it. The dollar price is for visitors, the rupee price for Sri Lankans, per person.
          </p>
        )}
      </div>
    </>
  );
}
