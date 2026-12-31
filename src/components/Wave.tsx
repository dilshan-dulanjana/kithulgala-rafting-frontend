import type { Difficulty } from "@/lib/types";

const SHAPE: Record<Difficulty, { waves: number; height: number; peak: number }> = {
  EASY: { waves: 2, height: 12, peak: 0 },
  MODERATE: { waves: 3, height: 22, peak: 0.35 },
  HARD: { waves: 5, height: 34, peak: 0.7 },
  EXTREME: { waves: 7, height: 44, peak: 1 },
};
const PERIOD = 1200;

/** Two identical periods side by side, so sliding by half its length loops without a seam. */
function course(level: Difficulty): string {
  const { waves, height, peak } = SHAPE[level];
  const points: string[] = [];
  for (let x = 0; x <= PERIOD * 2; x += 20) {
    const t = (x / PERIOD) * Math.PI * 2;
    const swell = Math.sin(waves * t);
    const crest = 1 - 2 * Math.abs(Math.sin((waves * t) / 2)); // sharp tops, like real rapids
    const chop = Math.sin((waves + 3) * t + 1) * 0.3;
    points.push(`${x} ${Math.round(50 + height * ((1 - peak) * swell - peak * crest + chop))}`);
  }
  return `M0 100L${points.join("L")}L${PERIOD * 2} 100Z`;
}

const PATHS = Object.fromEntries((Object.keys(SHAPE) as Difficulty[]).map((l) => [l, course(l)]));

/**
 * A running water edge: along the inside of its positioned parent's bottom, or standing on its top.
 * `className` sets its colour with text-*, which should match the area the water belongs to.
 */
export function Wave({
  level = "EASY",
  side = "bottom",
  className = "",
}: {
  level?: Difficulty;
  side?: "bottom" | "top";
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 h-10 overflow-hidden sm:h-16 ${side === "top" ? "bottom-[calc(100%-1px)]" : "-bottom-px"} ${className}`}
    >
      {["opacity-40 [animation-duration:31s] [animation-direction:reverse]", "[animation-duration:22s]"].map((layer) => (
        <svg
          key={layer}
          viewBox={`0 0 ${PERIOD * 2} 100`}
          preserveAspectRatio="none"
          className={`drift absolute left-0 h-full w-[400%] fill-current sm:w-[200%] ${layer}`}
        >
          <path d={PATHS[level] ?? PATHS.MODERATE} />
        </svg>
      ))}
    </div>
  );
}
