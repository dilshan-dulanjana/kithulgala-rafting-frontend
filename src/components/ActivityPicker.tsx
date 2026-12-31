"use client";
import { Check, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { activityPrice, duration, money } from "@/lib/format";
import { bookUrl } from "@/lib/selection";
import type { Activity } from "@/lib/types";
import { Raft } from "./Raft";
import { Rapids } from "./Rapids";

/** Tap to add activities. Each one puts a helmet in the raft; then book them together. */
export function ActivityPicker({ activities }: { activities: Activity[] }) {
  const [chosen, setChosen] = useState<string[]>([]);
  const toggle = (slug: string) =>
    setChosen((now) => (now.includes(slug) ? now.filter((s) => s !== slug) : [...now, slug]));
  const total = (audience: "FOREIGN" | "LOCAL") => {
    const prices = activities.filter((a) => chosen.includes(a.slug)).map((a) => activityPrice(a, audience));
    return money(
      prices.reduce((sum, p) => sum + p.amount, 0),
      audience === "LOCAL" ? "LKR" : "USD",
    );
  };

  return (
    <div className="lg:grid lg:grid-cols-[1fr_20rem] lg:gap-14">
      <ul className="-mx-5 border-t border-foam/25 sm:mx-0">
        {activities.map((a) => {
          const on = chosen.includes(a.slug);
          const visitor = activityPrice(a, "FOREIGN");
          const local = activityPrice(a, "LOCAL");
          return (
            <li key={a.id} className="border-b border-foam/25">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(a.slug)}
                className={`relative block w-full px-5 py-7 text-left transition-colors duration-300 ${on ? "bg-helmet text-ink" : "hover:bg-ink/25"}`}
              >
                <span className="flood absolute inset-0" aria-hidden="true" />
                <span className="relative flex items-start gap-4">
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[clamp(2.6rem,11vw,4.5rem)] leading-[0.88] font-extrabold text-balance">
                      {a.name}
                    </span>
                    <span className={`mt-3 block max-w-prose ${on ? "" : "text-reed"}`}>{a.description}</span>
                    <span className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
                      <span className="font-bold">
                        {money(visitor.amount, visitor.currency)} or {money(local.amount, local.currency)}
                      </span>
                      {duration(a.duration_minutes)}
                      <span
                        className={
                          on
                            ? "[&_.stroke-reed]:stroke-ink/25 [&_.stroke-river]:stroke-ink"
                            : "[&_.stroke-reed]:stroke-foam/25 [&_.stroke-river]:stroke-helmet"
                        }
                      >
                        <Rapids level={a.difficulty} />
                      </span>
                    </span>
                  </span>
                  <span
                    className={`grid size-12 shrink-0 place-items-center rounded-full border-2 ${on ? "border-ink bg-ink text-helmet" : "border-foam/60"}`}
                  >
                    {on ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {/* On phones a loaded raft stays at the bottom of the screen, in place of the general booking bar. */}
      <div
        className={`flex items-center self-start lg:sticky lg:top-28 lg:mt-0 lg:flex-col lg:items-start lg:gap-6 ${chosen.length ? "max-lg:sticky max-lg:bottom-0 max-lg:z-40 max-lg:-mx-5 max-lg:gap-4 max-lg:bg-ink max-lg:px-5 max-lg:pt-3 max-lg:pb-[max(0.75rem,env(safe-area-inset-bottom))]" : "mt-10 gap-6"}`}
      >
        <Raft crew={chosen.length} className={`shrink-0 overflow-visible lg:w-40 ${chosen.length ? "w-12" : "w-24"}`} />
        <div aria-live="polite" className="min-w-0 flex-1">
          {chosen.length ? (
            <>
              <p className="leading-tight">
                <span className="font-display text-3xl leading-none font-extrabold lg:block lg:text-5xl">{total("FOREIGN")}</span>{" "}
                <span className="max-lg:text-base">or {total("LOCAL")} for locals</span>
              </p>
              <Link href={bookUrl({ activities: chosen })} className="btn btn-main mt-2 min-h-12 w-full lg:mt-4 lg:w-auto">
                Book {chosen.length === 1 ? "this activity" : `these ${chosen.length} activities`}
              </Link>
            </>
          ) : (
            <p className="max-w-xs">
              Tap an activity to put it in your raft. Dollar prices are for visitors, rupee prices for Sri Lankans, per
              person.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
