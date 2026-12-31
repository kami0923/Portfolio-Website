import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover } from "@/components/Cover";
import { Pipeline } from "@/components/Pipeline";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Status } from "@/components/Status";
import { learning } from "@/content/learning";
import { bySlug, projects } from "@/content/projects";
import styles from "../work.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = bySlug((await params).slug);
  return p
    ? { title: p.name, description: p.summary, alternates: { canonical: `/work/${p.slug}` } }
    : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();
  const { learned, integrated, wentThrough } = learning[slug];
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <article className={styles.project} style={{ "--tint": p.tint } as React.CSSProperties}>
      <header className={styles.top}>
        <div>
          <h1>{p.name}</h1>
          <p className={styles.kind}>{p.kind}</p>
          <Status project={p} />
          <p>{p.summary}</p>
          <ProjectLinks project={p} />
          <h2>Technologies</h2>
          <ul className="chips">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <figure>
          <Cover project={p} sizes="(max-width: 900px) 92vw, 640px" preload />
          {p.cover && <figcaption>{p.cover.caption}</figcaption>}
          {slug === "huffman-encoder" && (
            <figcaption>Codes for the readme&apos;s example, “aaaa bb c ddddd”. Common characters get two bits, rare ones three.</figcaption>
          )}
        </figure>
      </header>

      {slug === "knowledgebase-api" && (
        <section className={`panel ${styles.pipeline}`} aria-labelledby="pipeline-title">
          <h2 id="pipeline-title">From a file to an answer</h2>
          <Pipeline />
        </section>
      )}

      <div className={styles.grid}>
        <section className={`panel ${styles.wide}`}>
          <h2>What I built</h2>
          <dl className={styles.pairs}>
            {p.highlights.map((h) => (
              <div key={h.title}><dt>{h.title}</dt><dd>{h.text}</dd></div>
            ))}
          </dl>
        </section>
        <section className="panel">
          <h2>What I learned</h2>
          <ul className="ticks">{learned.map((l) => <li key={l}>{l}</li>)}</ul>
        </section>
        <section className="panel">
          <h2>What I went through</h2>
          <dl className={styles.terms}>
            {wentThrough.map((w) => (
              <div key={w.title}><dt>{w.title}</dt><dd>{w.text}</dd></div>
            ))}
          </dl>
        </section>
        <section className="panel">
          <h2>What I integrated</h2>
          <dl className={styles.terms}>
            {integrated.map((x) => (
              <div key={x.name}><dt>{x.name}</dt><dd>{x.purpose}</dd></div>
            ))}
          </dl>
        </section>
        <section className="panel">
          <h2>In the project</h2>
          <ul className="ticks">{p.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          {p.limits && (
            <>
              <h2>Not there yet</h2>
              <ul className={`ticks ${styles.limits}`}>{p.limits.map((l) => <li key={l}>{l}</li>)}</ul>
            </>
          )}
        </section>
      </div>

      {p.gallery && (
        <section className={styles.gallery} aria-label="Screenshots">
          {p.gallery.map((g) => (
            <figure key={g.caption} data-phone={g.phone || undefined}>
              <Image src={g.src} alt={g.alt} sizes={g.phone ? "280px" : "(max-width: 700px) 92vw, 560px"} quality={85} />
              <figcaption>{g.caption}</figcaption>
            </figure>
          ))}
        </section>
      )}

      <nav aria-label="Next project" className={styles.next}>
        <Link href="/work">All projects</Link>
        <Link href={`/work/${next.slug}`}>Next: <strong>{next.name}</strong></Link>
      </nav>
    </article>
  );
}
