import Link from "next/link";
import { journey, skills } from "@/content/profile";
import { getProject } from "@/content/projects";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" className="light band" aria-labelledby="about-title">
      <h2 id="about-title">About me</h2>
      <div className={styles.grid}>
        <div className="gloss dark panel">
          <h3>Two stacks, one way of building</h3>
          <div className={styles.prose}>
            <p>
              I split my work between two ecosystems on purpose. .NET gives me Clean Architecture,
              strongly typed APIs and disciplined data access. MERN keeps me fast when a product
              needs to reach people soon. In both I want code that is secure, can be tested, and is
              easy for the next developer to read.
            </p>
            <p>
              Now I am taking that into AI engineering. KnowledgeBaseAPI is where I build retrieval
              step by step. Next on my list are Docker, Azure and AWS, and a dedicated vector
              database.
            </p>
          </div>
        </div>
        <dl className={`gloss dark panel ${styles.facts}`}>
          <div><dt>Degree</dt><dd>BS Computer Science, since 2024</dd></div>
          <div><dt>Based in</dt><dd>Islamabad, Pakistan</dd></div>
          <div><dt>English</dt><dd>IELTS 6.5</dd></div>
          <div><dt>German</dt><dd>A1 to B1</dd></div>
        </dl>
        <div className="gloss dark panel">
          <h3>How I got here</h3>
          <p className={styles.note}>Dated by when each repository was created.</p>
          <ol className={styles.journey}>
            {journey.map((j) => (
              <li key={j.when}>
                <p className={styles.when}>{j.when}</p>
                <div>
                  <h4>{j.title}</h4>
                  <p>{j.text}</p>
                  <p className={styles.refs}>
                    {j.slugs.map(getProject).map((p) => (
                      <Link key={p.slug} href={`/work/${p.slug}`}>{p.name}</Link>
                    ))}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="gloss dark panel">
          <h3>What I work with</h3>
          <p className={styles.note}>Each link shows the projects that use it.</p>
          <dl className={styles.skills}>
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>
                  {s.items.map((i) =>
                    i.query ? (
                      <Link key={i.name} href={`/work?q=${encodeURIComponent(i.query)}`}>{i.name}</Link>
                    ) : (
                      <span key={i.name}>{i.name}</span>
                    ),
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
