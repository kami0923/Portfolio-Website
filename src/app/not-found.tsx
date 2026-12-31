import Link from "next/link";
import styles from "./work/work.module.css";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className={styles.index}>
      <h1>This page is not here</h1>
      <p className="text" style={{ margin: "1.75rem 0" }}>
        The address may have changed when the portfolio was rebuilt.
      </p>
      <Link href="/work" className="button solid">See all projects</Link>
    </div>
  );
}
