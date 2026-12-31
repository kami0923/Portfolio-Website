import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover } from "@/components/Cover";
import { Pipeline } from "@/components/Pipeline";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Status } from "@/components/Status";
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
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <article className={styles.project}>
      <header>
        <h1>{p.name}</h1>
        <p className={styles.kind}>{p.kind}</p>
        <div>
          <Status project={p} />
          <p className="text">{p.summary}</p>
          <ProjectLinks project={p} />
        </div>
      </header>

      <figure className={styles.cover}>
        <Cover project={p} sizes="96vw" preload />
        {p.cover && <figcaption>{p.cover.caption}</figcaption>}
        {slug === "huffman-encoder" && (
          <figcaption>Codes for the readme&apos;s example, “aaaa bb c ddddd”. Common characters get two bits, rare ones three.</figcaption>
        )}
      </figure>

      {slug === "knowledgebase-api" && (
        <section className={styles.night} aria-labelledby="pipeline-title">
          <h2 id="pipeline-title">From a file to an answer</h2>
          <Pipeline />
        </section>
      )}

      <div className={styles.body}>
        <section className={styles.highlights}>
          {p.highlights.map((h) => (
            <div key={h.title}>
              <h2>{h.title}</h2>
              <p className="text">{h.text}</p>
            </div>
          ))}
        </section>
        <aside aria-label="Project facts">
          <h2>Built with</h2>
          <ul>{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          <h2>In the project</h2>
          <ul>{p.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          {p.limits && (
            <>
              <h2>Not there yet</h2>
              <ul>{p.limits.map((l) => <li key={l}>{l}</li>)}</ul>
            </>
          )}
        </aside>
      </div>

      {p.gallery && (
        <section className={styles.gallery} aria-label="Screenshots">
          {p.gallery.map((g) => (
            <figure key={g.caption} data-phone={g.phone || undefined}>
              <Image src={g.src} alt={g.alt} sizes={g.phone ? "320px" : "(max-width: 700px) 92vw, 48vw"} />
              <figcaption>{g.caption}</figcaption>
            </figure>
          ))}
        </section>
      )}

      <nav aria-label="Next project" className={styles.next}>
        <Link href={`/work/${next.slug}`}>
          <span>Next project</span>
          <strong>{next.name}</strong>
        </Link>
        <Link href="/work">All projects</Link>
      </nav>
    </article>
  );
}
