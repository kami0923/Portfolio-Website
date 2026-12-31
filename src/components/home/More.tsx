import Link from "next/link";
import { getProject } from "@/content/projects";
import { Cover } from "../Cover";
import { Status } from "../Status";
import styles from "./More.module.css";

const apps = [
  "clinic-appointments",
  "shopping-cart",
  "to-do",
  "hoorains-collection",
  "currency-converter",
  "sfsb-group",
];
const small = ["huffman-encoder", "login-pages", "tea-manager", "restaurant-system"];

export function MoreWork() {
  return (
    <section className={styles.more} aria-labelledby="more-title">
      <h2 id="more-title">More builds</h2>
      <ul className={styles.grid}>
        {apps.map(getProject).map((p) => (
          <li key={p.slug} className="rise">
            <Link href={`/work/${p.slug}`}>
              <div className={styles.shot}>
                <Cover project={p} sizes="(max-width: 700px) 92vw, 40vw" />
              </div>
              <div className={styles.words}>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <Status project={p} />
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div className={styles.foundations}>
        <h2>Foundations</h2>
        <ul className="rise">
          {small.map(getProject).map((p) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`}>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <Status project={p} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
