import type { Metadata } from "next";
import { AppTile } from "@/components/AppTile";
import { Chapter } from "@/components/Chapter";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { Hero } from "@/components/Hero";
import { WeatherSkies } from "@/components/WeatherSkies";
import { getProject, mainProjects } from "@/content/projects";
import styles from "./page.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const apps = ["shopping-cart", "to-do", "currency-converter", "hoorains-collection", "sfsb-group", "login-pages"];
const basics = ["tea-manager", "huffman-encoder", "restaurant-system"];

export default function Home() {
  return (
    <>
      <Hero />

      <section id="work" className="wrap" aria-labelledby="work-title">
        <h2 id="work-title" className="sr">Main projects</h2>
        {mainProjects.map((p) => (
          <Chapter key={p.slug} project={p} media={p.slug === "weather-app" ? <WeatherSkies /> : undefined} />
        ))}
      </section>

      <section className="band maroon" aria-labelledby="apps-title">
        <h2 id="apps-title">Front-end apps and websites</h2>
        <div className={styles.tiles}>{apps.map(getProject).map((p) => <AppTile key={p.slug} project={p} tone="light" />)}</div>
      </section>

      <section className="band cocoa" aria-labelledby="basics-title">
        <h2 id="basics-title">Foundations</h2>
        <div className={styles.tiles}>{basics.map(getProject).map((p) => <AppTile key={p.slug} project={p} tone="dark" />)}</div>
      </section>

      <About />
      <Contact />
    </>
  );
}
