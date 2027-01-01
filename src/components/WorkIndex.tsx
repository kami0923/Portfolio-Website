"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { projects, statuses } from "@/content/projects";
import { search } from "@/lib/search";
import { Status } from "./Status";
import styles from "@/app/work/work.module.css";

/** The address holds the search and the filter, so every result can be linked to. */
export function WorkIndex() {
  const params = useSearchParams();
  const term = params.get("q") ?? "";
  const status = params.get("status") ?? "";
  const input = useRef<HTMLInputElement>(null);

  // Links and the back button change the address from outside the input.
  useEffect(() => {
    if (input.current && input.current !== document.activeElement) input.current.value = term;
  }, [term]);

  const update = (next: { q?: string; status?: string }) => {
    const p = new URLSearchParams();
    const q = (next.q ?? input.current?.value ?? "").trim();
    const s = next.status ?? status;
    if (q) p.set("q", q);
    if (s) p.set("status", s);
    history.replaceState(null, "", p.size ? `/work?${p}` : "/work");
  };

  const found = term
    ? search(term)
    : projects.map((project) => ({ project, reason: project.summary }));
  const shown = found.filter((m) => !status || m.project.status === status);
  const count = (s: string) => found.filter((m) => !s || m.project.status === s).length;

  return (
    <>
      <form role="search" className={styles.filters} onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="q">Search by skill or feature</label>
          <input
            id="q"
            type="search"
            ref={input}
            defaultValue={term}
            autoComplete="off"
            onChange={(e) => update({ q: e.target.value })}
          />
        </div>
        <fieldset>
          <legend>Status</legend>
          {["", ...statuses].map((s) => (
            <label key={s || "all"}>
              <input type="radio" name="status" checked={status === s} onChange={() => update({ status: s })} />
              <span>{s || "All"} {count(s)}</span>
            </label>
          ))}
        </fieldset>
      </form>
      <p role="status" className={styles.count}>
        {shown.length === 1 ? "1 project" : `${shown.length} projects`}
        {term && ` for “${term}”`}
      </p>
      {shown.length === 0 && (
        <p className={styles.empty}>
          Nothing matches.{" "}
          <button type="button" onClick={() => update({ q: "", status: "" })}>
            Show every project
          </button>
        </p>
      )}
      <ul className={styles.list}>
        {shown.map(({ project: p, reason }) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`}>
              <h2>{p.name}</h2>
              <p>{term ? reason : p.summary}</p>
              <Status project={p} note={false} />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
