import type { Project } from "@/content/projects";
import styles from "./Status.module.css";

export function Status({ project, note = true }: { project: Project; note?: boolean }) {
  return (
    <span className={styles.status} data-status={project.status}>
      <i aria-hidden="true" />
      <span>
        <b>{project.status}</b>
        {note && project.statusNote && `, ${project.statusNote}`}
      </span>
    </span>
  );
}
