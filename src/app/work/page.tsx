import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkIndex } from "@/components/WorkIndex";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "All projects",
  description: `All ${projects.length} projects by Kamran Ahmed, with the status of each one.`,
  alternates: { canonical: "/work" },
};

export default function Work() {
  return (
    <>
      <h1 className="wrap" style={{ paddingBlock: "2.25rem 2rem" }}>All projects</h1>
      <div className="light band">
        <Suspense>
          <WorkIndex />
        </Suspense>
      </div>
    </>
  );
}
