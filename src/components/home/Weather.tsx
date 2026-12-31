"use client";

import Image, { type StaticImageData } from "next/image";
import { useState, type ReactNode } from "react";
import cloudy from "@/assets/sky-cloudy.webp";
import night from "@/assets/sky-night.webp";
import rain from "@/assets/sky-rain.webp";
import snow from "@/assets/sky-snow.webp";
import storm from "@/assets/sky-storm.webp";
import sunny from "@/assets/sky-sunny.webp";
import styles from "./Weather.module.css";

const skies: { name: string; src: StaticImageData; bg: string; dark: boolean }[] = [
  { name: "Sun", src: sunny, bg: "#f3dd9d", dark: false },
  { name: "Cloud", src: cloudy, bg: "#b7c3cf", dark: false },
  { name: "Rain", src: rain, bg: "#2f4254", dark: true },
  { name: "Storm", src: storm, bg: "#1c2433", dark: true },
  { name: "Snow", src: snow, bg: "#c9dbea", dark: false },
  { name: "Night", src: night, bg: "#0c1740", dark: true },
];

export function Weather({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState(0);
  // Load the other skies on first use, then keep them for the crossfade.
  const [touched, setTouched] = useState(false);
  const sky = skies[current];

  return (
    <article className={styles.weather} style={{ background: sky.bg, color: sky.dark ? "#fff" : "#10151c" }}>
      <div className={styles.text}>
        {children}
        <fieldset
          className={styles.picker}
          onPointerEnter={() => setTouched(true)}
          onFocus={() => setTouched(true)}
        >
          <legend>Change the weather</legend>
          {skies.map((s, i) => (
            <label key={s.name}>
              <input
                type="radio"
                name="sky"
                checked={i === current}
                onChange={() => { setTouched(true); setCurrent(i); }}
              />
              <span>{s.name}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <figure className={styles.screen}>
        <div>
          {skies.map((s, i) =>
            i === current || touched ? (
              <Image
                key={s.name}
                src={s.src}
                alt={i === current ? `Weather App screen: ${s.name.toLowerCase()}` : ""}
                sizes="(max-width: 900px) 95vw, 64vw"
                quality={85}
                data-on={i === current || undefined}
              />
            ) : null,
          )}
        </div>
        <figcaption>Real screens of the app, shown with test data.</figcaption>
      </figure>
    </article>
  );
}
