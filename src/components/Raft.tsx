// In boarding order: alternating sides keeps the raft balanced.
const SEATS = [
  [13, 19],
  [27, 34],
  [13, 49],
  [27, 19],
  [13, 34],
  [27, 49],
];

/** A raft seen from above, bow up. `crew` people are on board, six at most. */
export function Raft({ crew, className = "" }: { crew: number; className?: string }) {
  return (
    <svg viewBox="0 0 40 68" aria-hidden="true" className={className}>
      <rect x="1" y="1" width="38" height="66" rx="17" className="fill-vest" />
      <rect x="8" y="9" width="24" height="50" rx="10" className="fill-ink" />
      <path d="M8 26.5h24M8 41.5h24" strokeWidth="3" className="stroke-vest" />
      {SEATS.slice(0, crew).map(([x, y]) => {
        const out = x < 20 ? -1 : 1; // which side they paddle on
        return (
          <g key={`${x}-${y}`} className="helmet">
            <path
              d={`M${x} ${y + 2}L${x + out * 12} ${y - 5}`}
              strokeWidth="1.6"
              strokeLinecap="round"
              className="stroke-foam"
            />
            <rect x={x - 5.5} y={y - 1} width="11" height="6.5" rx="3.2" className="fill-reed" />
            <circle cx={x} cy={y} r="4.2" className="fill-helmet" />
          </g>
        );
      })}
    </svg>
  );
}
