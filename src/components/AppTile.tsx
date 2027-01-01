import { learning } from "@/content/learning";
import type { Project } from "@/content/projects";
import { Cover } from "./Cover";
import { ProjectLinks } from "./ProjectLinks";
import { Status } from "./Status";
import styles from "./AppTile.module.css";

/** A smaller project: the screen, the tools, and what it connected and taught. */
export function AppTile({ project: p, tone }: { project: Project; tone: "light" | "dark" }) {
  const { integrated, learned } = learning[p.slug];
  return (
    <article id={p.slug} className={`gloss ${tone} ${styles.tile}`}>
      <Cover project={p} sizes="(max-width: 700px) 92vw, 660px" />
      <div className={styles.body}>
        <h3>{p.name}</h3>
        <Status project={p} note={false} />
        <p className="soft">{p.summary}</p>
        <ul className="chips" aria-label="Technologies">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        <h4>What I integrated</h4>
        <ul>
          {integrated.map((x) => <li key={x.name}><strong>{x.name}.</strong> {x.how}</li>)}
        </ul>
        <h4>What I learned</h4>
        <ul>
          {learned.map((x) => <li key={x.title}><strong>{x.title}.</strong> {x.text}</li>)}
        </ul>
        <div className={styles.links}><ProjectLinks project={p} details /></div>
      </div>
    </article>
  );
}
