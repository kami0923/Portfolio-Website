import Image from "next/image";
import { ViewTransition } from "react";
import type { Project } from "@/content/projects";
import styles from "./Cover.module.css";

type Props = { project: Project; sizes: string; preload?: boolean; className?: string };

/** A real screenshot, or the project's own words set large. Never an invented screen. */
export function Cover({ project, sizes, preload, className = "" }: Props) {
  const { cover, coverText, color, slug } = project;
  return (
    <ViewTransition name={`cover-${slug}`} share="cover" default="none">
      {cover ? (
        <Image
          src={cover.src}
          alt={cover.alt}
          sizes={sizes}
          preload={preload}
          quality={85}
          className={`${styles.image} ${className}`}
        />
      ) : (
        <div
          className={`${styles.words} ${className}`}
          data-long={(coverText?.length ?? 0) > 3 || undefined}
          style={{ background: color.bg, color: color.fg }}
        >
          {coverText?.map((line) => <span key={line}>{line}</span>)}
        </div>
      )}
    </ViewTransition>
  );
}
