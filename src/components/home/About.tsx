import Image from "next/image";
import Link from "next/link";
import photo from "@/assets/about.webp";
import { journey, skills } from "@/content/profile";
import { getProject } from "@/content/projects";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={styles.lead}>
        <Image src={photo} alt="Kamran Ahmed outdoors on a green street" sizes="(max-width: 700px) 92vw, 34vw" />
        <div>
          <h2 id="about-title">Two stacks, one way of building</h2>
          <div className={`text ${styles.prose}`}>
            <p>
              I study computer science at Bahria University Islamabad and split my work between two
              ecosystems on purpose. .NET gives me Clean Architecture, strongly typed APIs and
              disciplined data access. MERN keeps me fast when a product needs to reach people soon.
            </p>
            <p>
              The habits carry over: layered services, careful authentication, and an API designed
              for the front end that will use it. I want code that is secure, can be tested, and is
              easy for the next developer to read.
            </p>
            <p>
              Now I am taking that into AI engineering. KnowledgeBaseAPI is where I build retrieval
              step by step: extraction, chunks, embeddings, search, and answers that cite their
              sources. Next on my list are Docker, Azure and AWS, and a dedicated vector database.
            </p>
          </div>
          <dl className={styles.facts}>
            <div><dt>Degree</dt><dd>BS Computer Science, since 2024</dd></div>
            <div><dt>Based in</dt><dd>Islamabad, Pakistan</dd></div>
            <div><dt>English</dt><dd>IELTS 6.5</dd></div>
            <div><dt>German</dt><dd>A1 to B1</dd></div>
          </dl>
        </div>
      </div>

      <div className={styles.columns}>
        <div>
          <h2>How I got here</h2>
          <p className={styles.note}>Dated by when each repository was created.</p>
          <ol className={styles.journey}>
            {journey.map((j) => (
              <li key={j.when}>
                <p className={styles.when}>{j.when}</p>
                <div>
                  <h3>{j.title}</h3>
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
        <div>
          <h2>What I work with</h2>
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
