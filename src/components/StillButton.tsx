"use client";
import { Pause, Play } from "lucide-react";
import { useEffect } from "react";
import { setStill, useStill } from "@/lib/motion";

export function StillButton() {
  const still = useStill();
  useEffect(() => {
    document.documentElement.toggleAttribute("data-still", still);
  }, [still]);
  return (
    <button
      type="button"
      onClick={() => setStill(!still)}
      aria-label={still ? "Let the water run" : "Pause the water"}
      className="grid size-12 place-items-center rounded-full bg-ink/70 text-foam hover:bg-ink motion-reduce:hidden"
    >
      {still ? <Play size={20} aria-hidden="true" /> : <Pause size={20} aria-hidden="true" />}
    </button>
  );
}
