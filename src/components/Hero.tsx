"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import portrait from "@/assets/portrait.webp";
import { projects } from "@/content/projects";
import { factCount, field, hubs } from "@/lib/field";
import { search } from "@/lib/search";
import type { Pointer } from "./Field3D";
import { FieldStill } from "./FieldStill";
import { SearchIcon } from "./icons";
import styles from "./Hero.module.css";

const Field3D = dynamic(() => import("./Field3D"), { ssr: false });

const TOPICS = ["AI", "SQL Server", "React", "Payments", "Urdu"];
const SHOWN = 4;

function canRender3D() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  if ((nav.deviceMemory ?? 8) < 4 || (nav.hardwareConcurrency ?? 8) < 4) return false;
  return Boolean(document.createElement("canvas").getContext("webgl2"));
}

type Tip = { index: number; x: number; y: number };

/** `children` is the introduction, rendered on the server. */
export function Hero({ children }: { children: ReactNode }) {
  const router = useRouter();
  const section = useRef<HTMLElement>(null);
  const pointer = useRef<Pointer>({ x: 0, y: 0, inside: false });
  const [query, setQuery] = useState("");
  const [use3D, setUse3D] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const [tip, setTip] = useState<Tip | null>(null);

  const term = useDeferredValue(query.trim());
  const matches = useMemo(() => search(term), [term]);
  const lit = useMemo(() => {
    const set = new Set<number>();
    for (const m of matches) {
      const hub = hubs[projects.indexOf(m.project)];
      set.add(hub);
      for (const f of m.facts) set.add(hub + 1 + f);
    }
    return set;
  }, [matches]);

  // The 3D scene loads once the page is idle, so it never delays the text.
  useEffect(() => {
    const start = () => setUse3D(canRender3D());
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(start, { timeout: 2500 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(start, 600);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!section.current) return;
    const seen = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    seen.observe(section.current);
    return () => seen.disconnect();
  }, []);

  const move = (e: React.PointerEvent) => {
    const stage = section.current?.querySelector(`.${styles.stage}`)?.getBoundingClientRect();
    if (!stage || e.pointerType === "touch") return;
    const free = !(e.target as Element).closest("a, button, input, p, ul");
    pointer.current = {
      x: ((e.clientX - stage.left) / stage.width) * 2 - 1,
      y: 1 - ((e.clientY - stage.top) / stage.height) * 2,
      inside: free,
    };
  };

  const tipPoint = tip && field[tip.index];
  const tipProject = tipPoint && projects[tipPoint.project];

  return (
    <section
      ref={section}
      className={styles.hero}
      onPointerMove={move}
      onPointerLeave={() => (pointer.current.inside = false)}
      onClick={(e) => {
        if (tipProject && !(e.target as Element).closest("a, button, input, label")) {
          router.push(`/work/${tipProject.slug}`);
        }
      }}
      data-pointing={tip ? true : undefined}
    >
      <div className={styles.intro}>
        <h1 className={styles.name}>
          <span>Kamran</span> <span>Ahmed</span>
        </h1>
        {children}
      </div>

      <div className={styles.stage}>
        <div className={styles.sun} aria-hidden="true" />
        <FieldStill lit={lit} hidden={ready} />
        {use3D && (
          <div className={styles.canvas} data-ready={ready || undefined}>
            <Field3D
              lit={lit}
              pointer={pointer}
              active={active}
              onReady={() => setReady(true)}
              onHover={(index, x, y) => setTip(index === null ? null : { index, x, y })}
            />
          </div>
        )}
        <Image
          src={portrait}
          alt="Painted portrait of Kamran Ahmed, with dark hair and a beard, in front of a setting sun"
          className={styles.portrait}
          sizes="(max-width: 900px) 84vw, 44vw"
          preload
          draggable={false}
        />
        {tip && tipPoint && tipProject && (
          <div className={styles.tip} style={{ left: tip.x, top: tip.y }} aria-hidden="true">
            {tipPoint.fact >= 0 && <span>{tipProject.facts[tipPoint.fact]}</span>}
            <strong>{tipProject.name}</strong>
          </div>
        )}
      </div>

      <div className={styles.finder}>
        <form role="search" onSubmit={(e) => {
          e.preventDefault();
          router.push(term ? `/work?q=${encodeURIComponent(term)}` : "/work");
        }}>
          <label htmlFor="finder">Search my work</label>
          <div className={styles.field}>
            <SearchIcon />
            <input
              id="finder"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="A skill or a feature"
              autoComplete="off"
              enterKeyHint="search"
              aria-describedby="finder-note"
            />
          </div>
        </form>
        <ul className={styles.topics} aria-label="Suggested searches">
          {TOPICS.map((t) => (
            <li key={t}>
              <button
                type="button"
                aria-pressed={query === t}
                onClick={() => setQuery(query === t ? "" : t)}
              >
                {t}
              </button>
            </li>
          ))}
        </ul>
        <p className={styles.note} id="finder-note" role="status">
          {!term
            ? `Each dot is one fact about a project, ${factCount} in all. Search to pull out the ones that match.`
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
                <Link href={`/work?q=${encodeURIComponent(term)}`} className={styles.more}>
                  See all {matches.length}
                </Link>
              </li>
            )}
          </ul>
        )}
      </div>
    </section>
  );
}
