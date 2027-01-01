import { shape, TONE, type ShapeName } from "@/lib/shapes";
import styles from "./Stage.module.css";

const STILL = 420;
const cos = Math.cos(-0.38);
const sin = Math.sin(-0.38);

/** One path for each tone, seen from the same angle as the 3D scene. */
function paths(name: ShapeName) {
  const d = ["", "", ""];
  for (const { x, y, z, tone } of shape(name, STILL)) {
    d[tone] += `M${((x * cos + z * sin) * 100).toFixed(0)} ${(-y * 100).toFixed(0)}h0`;
  }
  return d;
}

/** A place where the dots gather. The still drawing shows until the 3D scene is ready. */
export function Stage({ name, className = "" }: { name: ShapeName; className?: string }) {
  const d = paths(name);
  return (
    <div className={`${styles.stage} ${className}`} data-stage={name} aria-hidden="true">
      <svg viewBox="-117 -105 234 210" className="still">
        <path d={d[TONE.base]} className={styles.base} />
        <path d={d[TONE.bright]} className={styles.bright} />
        <path d={d[TONE.accent]} className={styles.accent} />
      </svg>
    </div>
  );
}
