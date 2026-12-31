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

const skies: { name: string; src: StaticImageData; tint: string }[] = [
  { name: "Sun", src: sunny, tint: "#d9a24a" },
  { name: "Cloud", src: cloudy, tint: "#7d8ea6" },
  { name: "Rain", src: rain, tint: "#3f6d8e" },
  { name: "Storm", src: storm, tint: "#4a4f86" },
  { name: "Snow", src: snow, tint: "#86a9cf" },
  { name: "Night", src: night, tint: "#3446b8" },
];

export function Weather({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState(0);
  // Load the other skies on first use, then keep them for the crossfade.
  const [touched, setTouched] = useState(false);
  const sky = skies[current];

  return (
    <article
      className={`panel rise ${styles.weather}`}
      style={{ "--tint": sky.tint } as React.CSSProperties}
    >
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
