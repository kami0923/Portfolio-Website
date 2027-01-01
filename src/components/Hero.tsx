"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import portrait from "@/assets/portrait-cut.webp";
import { mainProjects, projects } from "@/content/projects";
import { beads } from "@/lib/orbits";
import type { DotScene } from "@/lib/scene";
import { search } from "@/lib/search";
import { SearchIcon } from "./icons";
import { OrbitsStill } from "./OrbitsStill";
import { SceneCanvas } from "./SceneCanvas";
import styles from "./Hero.module.css";

const TOPICS = ["AI", "SQL Server", "React", "Payments", "Urdu"];
const SHOWN = 4;

type Tip = { bead: number; x: number; y: number };

export function Hero() {
  const router = useRouter();
  const section = useRef<HTMLElement>(null);
  const [scene, setScene] = useState<DotScene | null>(null);
  const [query, setQuery] = useState("");
  const [pointed, setPointed] = useState<number | null>(null);
  const [tip, setTip] = useState<Tip | null>(null);

  const term = useDeferredValue(query.trim());
  const matches = useMemo(() => search(term), [term]);

  useEffect(() => {
    scene?.watchHover((bead, x, y) => {
      const top = section.current?.getBoundingClientRect().top ?? 0;
      setTip(bead === null ? null : { bead, x, y: y - top });
    });
  }, [scene]);

  // A search, or a project under the pointer, lights its orbit.
  useEffect(() => {
    if (!scene) return;
    if (pointed !== null) scene.light((project) => project === pointed);
    else if (!term) scene.light(null);
    else {
      const found = new Map(matches.map((m) => [projects.indexOf(m.project), new Set(m.facts)]));
      scene.light((project, fact) => {
        const facts = found.get(project);
        return Boolean(facts && (facts.size === 0 || facts.has(fact)));
      });
    }
  }, [scene, term, matches, pointed]);

  const bead = tip && beads[tip.bead];
  const tipProject = bead && projects[bead.project];

  return (
    <section
      ref={section}
      className={styles.hero}
      aria-label="Introduction"
      data-pick
      data-pointing={tip ? true : undefined}
      onClick={(e) => {
        if (tipProject && !(e.target as Element).closest("a, button, input")) router.push(`/work/${tipProject.slug}`);
      }}
    >
      <SceneCanvas onScene={setScene} />

      <div className={styles.photo}>
        <OrbitsStill half="back" className={styles.orbits} />
        <Image
          src={portrait}
          alt="Kamran Ahmed, with dark hair and a beard, wearing a pale pink shirt and a backpack"
          sizes="(max-width: 900px) 80vw, 520px"
          quality={92}
          preload
          data-portrait
        />
        <OrbitsStill half="front" className={styles.orbits} />
        <div className={styles.center} data-stage="orbits" data-radius="0.62" />
      </div>

      <div className={styles.words} data-words>
        <h1>Kamran <span>Ahmed</span></h1>
        <p className={styles.role}>Full-stack developer, moving into AI engineering</p>
        <p className={styles.about}>
          I build whole products in MERN and .NET: the interface, the API and the data behind them.
        </p>
        <div className={styles.actions}>
          <Link href="#work" className="button solid">See my projects</Link>
          <Link href="#contact" className="button">Contact me</Link>
        </div>

        <div className={styles.finder}>
          <form role="search" onSubmit={(e) => {
            e.preventDefault();
            router.push(term ? `/work?q=${encodeURIComponent(term)}` : "/work");
          }}>
            <label htmlFor="finder" className="sr">Search my work</label>
            <SearchIcon />
            <input
              id="finder"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a skill or a feature"
              autoComplete="off"
              enterKeyHint="search"
              aria-describedby="finder-note"
            />
          </form>
          <ul className={styles.topics} aria-label="Suggested searches">
            {TOPICS.map((t) => (
              <li key={t}>
                <button type="button" aria-pressed={query === t} onClick={() => setQuery(query === t ? "" : t)}>{t}</button>
              </li>
            ))}
          </ul>
          <p className={styles.note} id="finder-note" role="status">
            {!term
              ? "Each orbit is a project. Each bead is a part I built."
              : matches.length === 0
                ? "No project mentions that. Try a technology, such as MongoDB."
                : matches.length === 1
                  ? "1 project matches."
                  : `${matches.length} projects match.`}
          </p>
          {matches.length > 0 && (
            <ul className={styles.results}>
              {matches.slice(0, SHOWN).map((m) => (
                <li key={m.project.slug}>
                  <Link href={`/work/${m.project.slug}`}>
                    <strong>{m.project.name}</strong>
                    <span>{m.reason}</span>
                  </Link>
                </li>
              ))}
              {matches.length > SHOWN && (
                <li>
                  <Link href={`/work?q=${encodeURIComponent(term)}`} className={styles.more}>See all {matches.length}</Link>
                </li>
              )}
            </ul>
          )}
        </div>
      </div>

      <nav className={styles.jump} aria-label="Main projects" onPointerLeave={() => setPointed(null)}>
        {mainProjects.map((p) => {
          const index = projects.indexOf(p);
          return (
            <a
              key={p.slug}
              href={`#${p.slug}`}
              onPointerEnter={() => setPointed(index)}
              onFocus={() => setPointed(index)}
              onBlur={() => setPointed(null)}
            >
              {p.name}
            </a>
          );
        })}
      </nav>

      {tip && bead && tipProject && (
        <div className={styles.tip} style={{ left: tip.x, top: tip.y }} aria-hidden="true">
          {tipProject.facts[bead.fact]}
          <strong>{tipProject.name}</strong>
        </div>
      )}
    </section>
  );
}
