import type { Metadata } from "next";
import Link from "next/link";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { KnowledgeBase, Meridian, SchoolWave, TaskSync } from "@/components/home/Leads";
import { MoreWork } from "@/components/home/More";
import { Weather } from "@/components/home/Weather";
import { Hero } from "@/components/Hero";
import { OutIcon } from "@/components/icons";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Status } from "@/components/Status";
import { profile } from "@/content/profile";
import { getProject } from "@/content/projects";
import styles from "./page.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const weather = getProject("weather-app");
  return (
    <>
      <Hero>
        <p className={styles.role}>{profile.role}</p>
        <div className={styles.actions}>
          <Link href="#work" className="button solid">View my work</Link>
          <Link href="#contact" className="button">Contact me</Link>
        </div>
        <p className={styles.social}>
          <a href={profile.linkedin}>LinkedIn <OutIcon /></a>
          <a href={profile.github}>GitHub <OutIcon /></a>
        </p>
      </Hero>
      <section id="work" aria-labelledby="work-title" className={styles.work}>
        <h2 id="work-title">Selected work</h2>
        <SchoolWave />
        <KnowledgeBase />
        <Meridian />
        <TaskSync />
        <Weather>
          <h3>{weather.name}</h3>
          <Status project={weather} />
          <p className="text">{weather.summary}</p>
          <ProjectLinks project={weather} details />
        </Weather>
      </section>
      <MoreWork />
      <About />
      <Contact />
    </>
  );
}
