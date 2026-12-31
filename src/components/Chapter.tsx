import Image from "next/image";
import { ViewTransition, type ReactNode } from "react";
import { learning } from "@/content/learning";
import type { Project } from "@/content/projects";
import { Pipeline } from "./Pipeline";
import { ProjectLinks } from "./ProjectLinks";
import { Stage } from "./Stage";
import { Status } from "./Status";
import { Story } from "./Story";
import styles from "./Chapter.module.css";

/** One main project on the home page: the dots take its shape, then the full story sits on one sheet. */
export function Chapter({ project: p, media }: { project: Project; media?: ReactNode }) {
  const phone = p.gallery?.find((g) => g.phone);
  const { built } = learning[p.slug];
  const screen =
    media ??
    (p.cover && (
      <figure>
        <ViewTransition name={`cover-${p.slug}`} share="cover" default="none">
          <Image src={p.cover.src} alt={p.cover.alt} sizes="(max-width: 900px) 92vw, 760px" quality={85} />
        </ViewTransition>
        {phone && <Image src={phone.src} alt={phone.alt} sizes="180px" quality={85} className={styles.phone} />}
        <figcaption>{p.cover.caption}</figcaption>
      </figure>
    ));

  return (
    <article id={p.slug} className={styles.chapter} data-hue={p.shape}>
      <header className={styles.head}>
        <div>
          <h3>{p.name}</h3>
          <Status project={p} />
          <p className={styles.summary}>{p.summary}</p>
          <ul className="chips" aria-label="Technologies">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          <ProjectLinks project={p} details />
        </div>
        <Stage name={p.shape!} className={styles.stage} />
      </header>

      <div className={`light band ${styles.sheet}`}>
        <section className={styles.built} data-screen={screen ? true : undefined}>
          {screen}
          <div>
            <h4>What I built</h4>
            <ul className="ticks">{built.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
        </section>
        {p.slug === "knowledgebase-api" && (
          <section>
            <h4>From a file to an answer</h4>
            <Pipeline />
          </section>
        )}
        <Story slug={p.slug} />
      </div>
    </article>
  );
}
