import Link from "next/link";
import { getProject } from "@/content/projects";
import { Cover } from "../Cover";
import { Status } from "../Status";
import styles from "./More.module.css";

const apps = [
  "allama-iqbal-school",
  "shopping-cart",
  "to-do",
  "hoorains-collection",
  "currency-converter",
  "sfsb-group",
  "login-pages",
];
const small = ["huffman-encoder", "tea-manager", "restaurant-system", "clinic-appointments"];

export function MoreWork() {
  return (
    <section className={styles.more} aria-labelledby="more-title">
      <h2 id="more-title">Smaller builds</h2>
      <ul className={styles.grid}>
        {apps.map(getProject).map((p) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`}>
              <div className={styles.shot}>
                <Cover project={p} sizes="(max-width: 700px) 92vw, 55vw" />
              </div>
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <Status project={p} />
            </Link>
          </li>
        ))}
      </ul>

      <div className={styles.foundations}>
        <h2>Foundations</h2>
        <ul>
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
