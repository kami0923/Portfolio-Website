import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/portrait.webp";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { Intro } from "@/components/Intro";
import { ProjectTile } from "@/components/ProjectTile";
import { WeatherSkies } from "@/components/WeatherSkies";
import { getProject } from "@/content/projects";
import styles from "./page.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const half = ["knowledgebase-api", "meridian-commerce", "tasksync", "clinic-appointments"];
const apps = ["shopping-cart", "to-do", "currency-converter", "hoorains-collection", "sfsb-group", "login-pages"];
const basics = ["tea-manager", "huffman-encoder", "restaurant-system"];

export default function Home() {
  return (
    <>
      <Intro>
        {/* The side panel shows the photo on wide screens. */}
        <Image src={portrait} alt="" sizes="(max-width: 1000px) 92vw, 1px" quality={92} className={styles.photo} />
        <h1>I build whole products: the interface, the API and the data behind them</h1>
        <p>
          I study computer science at Bahria University Islamabad, work in MERN and .NET, and am
          moving into AI engineering.
        </p>
        <div className={styles.actions}>
          <Link href="#work" className="button solid">See my projects</Link>
          <Link href="#contact" className="button">Contact me</Link>
        </div>
      </Intro>

      <section id="work" className="section" aria-labelledby="work-title">
        <h2 id="work-title">Main projects</h2>
        <div className={styles.halves}>
          <ProjectTile project={getProject("schoolwave")} size="wide" />
          {half.map(getProject).map((p) => <ProjectTile key={p.slug} project={p} size="half" />)}
          <ProjectTile project={getProject("weather-app")} size="wide" media={<WeatherSkies />} />
        </div>
      </section>

      <section className="section" aria-labelledby="apps-title">
        <h2 id="apps-title">Front-end apps and websites</h2>
        <div className={styles.thirds}>
          {apps.map(getProject).map((p) => <ProjectTile key={p.slug} project={p} size="small" />)}
        </div>
      </section>

      <section className="section" aria-labelledby="basics-title">
        <h2 id="basics-title">Foundations</h2>
        <div className={styles.thirds}>
          {basics.map(getProject).map((p) => <ProjectTile key={p.slug} project={p} size="small" />)}
        </div>
      </section>

      <About />
      <Contact />
    </>
  );
}
