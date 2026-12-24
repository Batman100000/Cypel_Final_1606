/**
 * Continues the circuit lines of the logo outwards from the apple.
 * Every path starts under the emblem (centre 500,500) and ends in a node.
 */
const TRACES: { d: string; end: [number, number]; live?: boolean }[] = [
  { d: "M500 440H700L770 370H1000", end: [1000, 370], live: true },
  { d: "M500 470H740L780 430H890", end: [890, 430] },
  { d: "M500 500H1000", end: [1000, 500] },
  { d: "M500 530H730L790 590H930", end: [930, 590], live: true },
  { d: "M500 560H690L800 670H1000", end: [1000, 670] },
  { d: "M500 440H300L230 370H20", end: [20, 370] },
  { d: "M500 470H260L220 430H110", end: [110, 430] },
  { d: "M500 500H0", end: [0, 500], live: true },
  { d: "M500 530H270L210 590H70", end: [70, 590] },
  { d: "M500 560H310L200 670H0", end: [0, 670] },
  { d: "M560 500V720L640 800V930", end: [640, 930], live: true },
  { d: "M530 500V760L560 790V860", end: [560, 860] },
  { d: "M500 500V980", end: [500, 980] },
  { d: "M470 500V760L440 790V880", end: [440, 880] },
  { d: "M440 500V720L360 800V940", end: [360, 940] },
  { d: "M590 500V680L740 830V900", end: [740, 900] },
  { d: "M410 500V680L260 830V890", end: [260, 890], live: true },
  { d: "M600 500V330L720 210V110", end: [720, 110] },
  { d: "M620 500V370L820 170V130", end: [820, 130], live: true },
  { d: "M400 500V330L280 210V110", end: [280, 110] },
  { d: "M380 500V370L180 170V120", end: [180, 120] },
];

const CircuitTraces = ({ className }: { className?: string }) => (
  <svg viewBox="-20 60 1040 960" fill="none" aria-hidden="true" className={className}>
    {TRACES.map(({ d, end, live }, i) => (
      <g key={d}>
        <path d={d} pathLength={1} className="trace" style={{ animationDelay: `${(i % 7) * 60}ms` }} />
        {live && <path d={d} pathLength={1} className="trace-pulse" style={{ animationDelay: `${1.4 + i * 0.35}s` }} />}
        <circle cx={end[0]} cy={end[1]} r={7} className={live ? "trace-node trace-node-live" : "trace-node"} />
      </g>
    ))}
  </svg>
);

export default CircuitTraces;
