import type { Sections } from "@/lib/types";
import { RiverRaft } from "./RiverRaft";

const CURRENT: [number, number, string][] = [
  [-14, 4, "70 160 26 210"],
  [-4, 2, "24 130 90 170"],
  [5, 5, "50 240 34 150"],
  [13, 2, "110 120 18 190"],
];

/** The booking steps sit on a river that bends once per step. */
export function RiverSteps({ steps }: { steps: Sections["steps"]["steps"] }) {
  const height = steps.length * 100;
  // One S-bend per step: the bank swings right at each odd step and left at each even one.
  const course = steps.map((_, i) => {
    const x = i % 2 ? 22 : 78;
    return `C${x} ${i * 100 + 25} ${x} ${i * 100 + 75} 50 ${i * 100 + 100}`;
  });
  const d = `M50 0${course.join("")}`;
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 w-28 sm:left-1/2 sm:w-72 sm:-translate-x-1/2">
      <svg
        viewBox={`0 0 100 ${height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 size-full overflow-visible mask-y-from-94% mask-y-to-100%"
      >
        {/* Shallows along both banks, then the deep water. */}
        <path d={d} fill="none" vectorEffect="non-scaling-stroke" className="stroke-reed [stroke-width:58] sm:[stroke-width:136]" />
        <path d={d} fill="none" vectorEffect="non-scaling-stroke" className="stroke-river [stroke-width:46] sm:[stroke-width:104]" />
        {/* Uneven streaks of current. One even dashed line would read as a road. */}
        {CURRENT.map(([shift, width, dash]) => (
          <path
            key={shift}
            d={d}
            transform={`translate(${shift} 0)`}
            fill="none"
            strokeWidth={width}
            strokeLinecap="round"
            strokeDasharray={dash}
            vectorEffect="non-scaling-stroke"
            className="stroke-mist/35"
          />
        ))}
      </svg>
      <RiverRaft course={d} height={height} />
      </div>
      <ol>
        {steps.map((step, i) => (
          <li
            key={step.title}
            className={`relative flex min-h-48 flex-col justify-center py-6 pl-34 sm:min-h-64 sm:w-1/2 sm:pl-0 ${i % 2 ? "sm:pr-48 sm:text-right" : "sm:ml-auto sm:pl-48"}`}
          >
            <h3 className="text-4xl sm:text-6xl">{step.title}</h3>
            <p className={`mt-2 max-w-sm text-moss sm:text-lg ${i % 2 ? "sm:ml-auto" : ""}`}>{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
