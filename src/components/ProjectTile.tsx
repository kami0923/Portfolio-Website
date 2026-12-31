import type { ReactNode } from "react";
import { learning } from "@/content/learning";
import type { Project } from "@/content/projects";
import { Cover } from "./Cover";
import { ProjectLinks } from "./ProjectLinks";
import { Status } from "./Status";
import styles from "./ProjectTile.module.css";

type Props = {
  project: Project;
  /** "wide" fills the row, "half" sits two to a row, "small" three. */
  size: "wide" | "half" | "small";
  /** Shown instead of the cover. */
  media?: ReactNode;
};

const sizes = {
  wide: "(max-width: 900px) 92vw, 560px",
  half: "(max-width: 900px) 92vw, 560px",
  small: "(max-width: 700px) 92vw, 380px",
};

/** One project at a glance: the screen, the tools, what was built and what it taught. */
export function ProjectTile({ project: p, size, media }: Props) {
  const { built, lessons } = learning[p.slug];
  return (
    <article id={p.slug} className={`panel ${styles.tile}`} data-size={size}>
      <div className={styles.media}>{media ?? <Cover project={p} sizes={sizes[size]} />}</div>
      <div className={styles.head}>
        <h3>{p.name}</h3>
        <Status project={p} note={size !== "small"} />
        <p>{p.summary}</p>
      </div>
      <div className={styles.links}><ProjectLinks project={p} details /></div>
      <div className={styles.tools}>
        <h4>Technologies</h4>
        <ul className="chips">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <div className={styles.built}>
        <h4>What I built</h4>
        <ul className="ticks">{built.map((b) => <li key={b}>{b}</li>)}</ul>
      </div>
      <div className={styles.learned}>
        <h4>What I learned</h4>
        <ul className="ticks">{lessons.map((l) => <li key={l}>{l}</li>)}</ul>
      </div>
    </article>
  );
}
