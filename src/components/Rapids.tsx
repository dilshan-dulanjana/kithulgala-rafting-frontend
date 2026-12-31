import type { Difficulty } from "@/lib/types";

const LEVEL: Record<Difficulty, [number, string]> = {
  EASY: [1, "Easy"],
  MODERATE: [2, "Moderate"],
  HARD: [3, "Hard"],
  EXTREME: [4, "Extreme"],
};

export const difficultyName = (d: Difficulty) => LEVEL[d]?.[1] ?? "";

/** Difficulty drawn as waves: the more waves, the bigger the water. */
export function Rapids({ level }: { level: Difficulty }) {
  const [waves, name] = LEVEL[level] ?? LEVEL.MODERATE;
  return (
    <span className="inline-flex items-center gap-2 font-semibold">
      <svg viewBox="0 0 64 16" className="h-4 w-16" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M${i * 16 + 1} 12c4 0 5-8 8-8 2.5 0 2 4 0 4M${i * 16 + 9} 4c4 0 3 8 7 8`}
            fill="none"
            strokeWidth="2.5"
            strokeLinecap="round"
            className={i < waves ? "stroke-river" : "stroke-reed"}
          />
        ))}
      </svg>
      {name}
    </span>
  );
}
