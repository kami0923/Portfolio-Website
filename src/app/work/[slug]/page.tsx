import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover } from "@/components/Cover";
import { Pipeline } from "@/components/Pipeline";
import { ProjectLinks } from "@/components/ProjectLinks";
import { SceneCanvas } from "@/components/SceneCanvas";
import { Stage } from "@/components/Stage";
import { Status } from "@/components/Status";
import { Story } from "@/components/Story";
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

  const cover = (
    <figure>
      <Cover project={p} sizes="(max-width: 900px) 92vw, 760px" preload />
      {p.cover && <figcaption>{p.cover.caption}</figcaption>}
      {slug === "huffman-encoder" && (
        <figcaption>Codes for the readme&apos;s example, “aaaa bb c ddddd”. Common characters get two bits, rare ones three.</figcaption>
      )}
    </figure>
  );
  const coverInside = p.shape && p.cover;

  return (
    <article className="wrap" data-hue={p.shape}>
      {p.shape && <SceneCanvas />}
      <header className={styles.top}>
        <div>
          <h1>{p.name}</h1>
          <p className={styles.kind}>{p.kind}</p>
          <Status project={p} />
          <p className={styles.summary}>{p.summary}</p>
          <ul className="chips" aria-label="Technologies">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          <ProjectLinks project={p} />
        </div>
        {p.shape ? <Stage name={p.shape} className={styles.stage} /> : cover}
      </header>

      <div className={`light band ${styles.sheet}`}>
        <section className={styles.built} data-cover={coverInside ? true : undefined}>
          {coverInside && cover}
          <div>
            <h2>What I built</h2>
            <dl className={styles.pairs}>
              {p.highlights.map((h) => (
                <div key={h.title}><dt>{h.title}</dt><dd>{h.text}</dd></div>
              ))}
            </dl>
          </div>
        </section>
        {slug === "knowledgebase-api" && (
          <section>
            <h2>From a file to an answer</h2>
            <Pipeline />
          </section>
        )}
        <Story slug={slug} as="h2" />
        <div className={styles.lists}>
          <section>
            <h2>In the project</h2>
            <ul className="ticks">{p.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          </section>
          {p.limits && (
            <section>
              <h2>Not there yet</h2>
              <ul className="ticks">{p.limits.map((l) => <li key={l}>{l}</li>)}</ul>
            </section>
          )}
        </div>
        {p.gallery && (
          <section>
            <h2>Screenshots</h2>
            <div className={styles.gallery}>
              {p.gallery.map((g) => (
                <figure key={g.caption} data-phone={g.phone || undefined}>
                  <Image src={g.src} alt={g.alt} sizes={g.phone ? "280px" : "(max-width: 700px) 92vw, 620px"} quality={85} />
                  <figcaption>{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
      </div>

      <nav aria-label="Next project" className={styles.next}>
        <Link href="/work">All projects</Link>
        <Link href={`/work/${next.slug}`}>Next: <strong>{next.name}</strong></Link>
      </nav>
    </article>
  );
}
