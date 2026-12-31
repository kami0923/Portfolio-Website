import Image from "next/image";
import mcAtelier from "@/assets/mc-d-atelier.webp";
import mcBold from "@/assets/mc-d-bold.webp";
import mcHeritage from "@/assets/mc-d-heritage.webp";
import mcPhone from "@/assets/mc-m-dash.webp";
import swPhone from "@/assets/sw-parent-results.webp";
import { getProject, type Project } from "@/content/projects";
import { Cover } from "../Cover";
import { Pipeline } from "../Pipeline";
import { ProjectLinks } from "../ProjectLinks";
import { Status } from "../Status";
import styles from "./Leads.module.css";

const tint = (p: Project) => ({ "--tint": p.tint }) as React.CSSProperties;

export function SchoolWave() {
  const p = getProject("schoolwave");
  return (
    <article className={`panel rise ${styles.school}`} style={tint(p)}>
      <div className={styles.words}>
        <h3>{p.name}</h3>
        <Status project={p} />
        <p className="text">{p.summary}</p>
        <ProjectLinks project={p} details />
      </div>
      <div className={styles.schoolArt}>
        <Cover project={p} sizes="(max-width: 900px) 90vw, 52vw" />
        <Image src={swPhone} alt="A child's exam results in the SchoolWave parent app" sizes="200px" className={styles.phone} />
      </div>
    </article>
  );
}

export function KnowledgeBase() {
  const p = getProject("knowledgebase-api");
  return (
    <article id="ai" className={`panel rise ${styles.kb}`} style={tint(p)}>
      <div className={styles.kbHead}>
        <h3>{p.name}</h3>
        <div>
          <Status project={p} />
          <p className="text">{p.summary}</p>
        </div>
      </div>
      <Pipeline />
      <div className={styles.kbFoot}>
        <p>
          Still to build: a screen for asking questions in the React client, and background
          processing for uploads.
        </p>
        <ProjectLinks project={p} details />
      </div>
    </article>
  );
}

const designs = [
  { src: mcAtelier, alt: "Clothing store design with an italic serif headline" },
  { src: mcBold, alt: "Cosmetics store design with bold capitals on violet" },
  { src: mcHeritage, alt: "Jewellery store design in warm browns" },
];

export function Meridian() {
  const p = getProject("meridian-commerce");
  return (
    <article className={`panel rise ${styles.meridian}`} style={tint(p)}>
      <div className={styles.meridianArt}>
        <Cover project={p} sizes="(max-width: 900px) 90vw, 50vw" />
        <Image src={mcPhone} alt="The Meridian merchant dashboard on a phone" sizes="260px" className={styles.phone} />
      </div>
      <div className={styles.words}>
        <h3>{p.name}</h3>
        <Status project={p} />
        <p className="text">{p.summary}</p>
        <ProjectLinks project={p} details />
      </div>
      <ul className={styles.designs} aria-label="Three of the eleven store designs">
        {designs.map((d) => (
          <li key={d.alt}><Image src={d.src} alt={d.alt} sizes="(max-width: 700px) 70vw, 28vw" /></li>
        ))}
      </ul>
    </article>
  );
}

const planned = ["Profile page", "Automated tests", "Live deployment"];

export function TaskSync() {
  const p = getProject("tasksync");
  return (
    <article className={`panel rise ${styles.task}`} style={tint(p)}>
      <div className={styles.words}>
        <h3>{p.name}</h3>
        <Status project={p} />
        <p className="text">{p.summary}</p>
        <ProjectLinks project={p} details />
      </div>
      <div className={styles.board}>
        <div>
          <h4>Done</h4>
          <ul>{p.facts.slice(0, 6).map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
        <div>
          <h4>To Do</h4>
          <ul>{planned.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
        <p>Where the project itself stands.</p>
      </div>
    </article>
  );
}
