import type { Sections } from "@/lib/types";

const CURRENT: [number, number, string][] = [
  [-13, 1.5, "46 30 18 90 70 54"],
  [-5, 2.5, "8 70 60 34 22 110"],
  [4, 1.5, "90 60 26 44"],
  [12, 2, "30 96 54 28 12 70"],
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
      <svg
        viewBox={`0 0 100 ${height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        className="river-run absolute inset-y-0 left-0 h-full w-24 sm:left-1/2 sm:w-48 sm:-translate-x-1/2"
      >
        <path d={d} fill="none" strokeWidth="44" vectorEffect="non-scaling-stroke" className="stroke-river" />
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
            className="stroke-mist/45"
          />
        ))}
      </svg>
      <ol>
        {steps.map((step, i) => (
          <li
            key={step.title}
            className={`relative flex min-h-40 flex-col justify-center py-6 pl-28 sm:min-h-44 sm:w-1/2 sm:pl-0 ${i % 2 ? "sm:pr-36 sm:text-right" : "sm:ml-auto sm:pl-36"}`}
          >
            <h3 className="text-3xl sm:text-4xl">{step.title}</h3>
            <p className={`mt-2 max-w-sm text-moss ${i % 2 ? "sm:ml-auto" : ""}`}>{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
