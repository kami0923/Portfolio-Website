import { field, hubs, project2d } from "@/lib/field";
import styles from "./Hero.module.css";

const px = (n: number) => (n * 100).toFixed(1);

/** The field as a still SVG. It is in the first HTML, and stays when 3D is not used. */
export function FieldStill({ lit, hidden }: { lit: Set<number>; hidden: boolean }) {
  return (
    <svg
      className={styles.still}
      viewBox="-100 -100 200 200"
      preserveAspectRatio="none"
      aria-hidden="true"
      data-hidden={hidden || undefined}
      data-searching={lit.size > 0 || undefined}
    >
      {field.map((pt, i) => {
        const p = project2d(pt);
        const hub = project2d(field[hubs[pt.project]]);
        const size = (pt.r * p.k * 900).toFixed(1);
        return (
          <g key={i} data-lit={lit.has(i) || undefined}>
            {pt.fact >= 0 && (
              <path
                className={styles.thread}
                d={`M${px(hub.x)} ${px(-hub.y)}L${px(p.x)} ${px(-p.y)}`}
              />
            )}
            <path
              className={styles.dot}
              d={`M${px(p.x)} ${px(-p.y)}h0.001`}
              style={
                {
                  strokeWidth: size,
                  "--dx": `${((i * 37) % 60) - 30}px`,
                  "--dy": `${((i * 53) % 90) - 45}px`,
                } as React.CSSProperties
              }
            />
          </g>
        );
      })}
    </svg>
  );
}
