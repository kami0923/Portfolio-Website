import { learning } from "@/content/learning";
import styles from "./Story.module.css";

/** Three to a row, or four when that leaves no gap. */
const columns = (count: number) => (count % 3 === 0 ? 3 : count % 4 === 0 || count === 7 ? 4 : count === 2 ? 2 : 3);

type Props = {
  slug: string;
  /** Heading level of each part. */
  as?: "h2" | "h4";
};

/** What was integrated, which problems came up, and what they taught. */
export function Story({ slug, as: H = "h4" }: Props) {
  const { integrated, solved, learned } = learning[slug];
  return (
    <>
      <section className={styles.part}>
        <H>What I integrated, and how it works</H>
        <dl className={styles.integrated} data-columns={columns(integrated.length)}>
          {integrated.map((x) => (
            <div key={x.name} className="gloss"><dt>{x.name}</dt><dd>{x.how}</dd></div>
          ))}
        </dl>
      </section>
      <section className={styles.part}>
        <H>Problems, and how I solved them</H>
        <ul className={styles.solved} data-columns={columns(solved.length)}>
          {solved.map((x) => (
            <li key={x.title} className="gloss dark">
              <strong>{x.title}</strong>
              <p>{x.problem}</p>
              <p className={styles.fix}>{x.fix}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className={`gloss dark ${styles.part} ${styles.learned}`}>
        <H>What I learned</H>
        <dl data-columns={columns(learned.length)}>
          {learned.map((x) => (
            <div key={x.title}><dt>{x.title}</dt><dd>{x.text}</dd></div>
          ))}
        </dl>
      </section>
    </>
  );
}
