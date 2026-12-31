import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkIndex } from "@/components/WorkIndex";
import { projects } from "@/content/projects";
import styles from "./work.module.css";

export const metadata: Metadata = {
  title: "All projects",
  description: `All ${projects.length} projects by Kamran Ahmed, with the status of each one.`,
  alternates: { canonical: "/work" },
};

export default function Work() {
  return (
    <div className={styles.index}>
      <h1>All projects</h1>
      <Suspense>
        <WorkIndex />
      </Suspense>
    </div>
  );
}
