import Link from "next/link";
import type { Project } from "@/content/projects";
import { OutIcon } from "./icons";
import styles from "./ProjectLinks.module.css";

/** Live and code links. Anything missing is explained in words. */
export function ProjectLinks({ project, details = false }: { project: Project; details?: boolean }) {
  const { live, code, liveNote, codeNote, slug, name } = project;
  const notes = [!live && liveNote, codeNote].filter(Boolean).join(" ");
  return (
    <div className={styles.links}>
      <div className={styles.row}>
        {details && (
          <Link href={`/work/${slug}`} className="button solid">
            Project page<span className="sr">: {name}</span>
          </Link>
        )}
        {live && (
          <a href={live} className={details ? styles.plain : "button solid"}>
            Visit the site <OutIcon />
          </a>
        )}
        {code && (
          <a href={code} className={details || live ? styles.plain : "button solid"}>
            Code on GitHub <OutIcon />
          </a>
        )}
      </div>
      {!details && notes && <p>{notes}</p>}
    </div>
  );
}
