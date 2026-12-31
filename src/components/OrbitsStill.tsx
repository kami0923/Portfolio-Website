import { beads, beadTone, orbits, ROLL, TILT } from "@/lib/orbits";

const n = (v: number) => v.toFixed(3);
const flat = Math.sin(TILT);

/** Half of the orbits, so the photo can stand between the back and the front. */
export function OrbitsStill({ half, className }: { half: "back" | "front"; className?: string }) {
  const front = half === "front";
  return (
    <svg viewBox="-1 -1 2 2" className={`still ${className ?? ""}`} aria-hidden="true">
      <g transform={`rotate(${n((-ROLL * 180) / Math.PI)})`}>
        <path
          d={orbits.map((r) => `M${n(-r)} 0A${n(r)} ${n(r * flat)} 0 0 ${front ? 0 : 1} ${n(r)} 0`).join("")}
          fill="none"
          stroke="var(--dot)"
          strokeWidth="1"
          strokeDasharray="0.1 5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity={front ? 0.9 : 0.5}
        />
        {beads.map((b, i) =>
          Math.sin(b.angle) > 0 === front && Math.cos(b.angle) * orbits[b.project] > -1.25 ? (
            <circle
              key={i}
              cx={n(Math.cos(b.angle) * orbits[b.project])}
              cy={n(Math.sin(b.angle) * orbits[b.project] * flat)}
              r={front ? 0.018 : 0.012}
              fill={["var(--dot)", "var(--accent)", "var(--text)"][beadTone(i)]}
              opacity={front ? 1 : 0.7}
            />
          ) : null,
        )}
      </g>
    </svg>
  );
}
