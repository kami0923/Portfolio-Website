"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import cloudy from "@/assets/sky-cloudy.webp";
import night from "@/assets/sky-night.webp";
import rain from "@/assets/sky-rain.webp";
import snow from "@/assets/sky-snow.webp";
import storm from "@/assets/sky-storm.webp";
import sunny from "@/assets/sky-sunny.webp";
import styles from "./WeatherSkies.module.css";

const skies: { name: string; src: StaticImageData }[] = [
  { name: "Sun", src: sunny },
  { name: "Cloud", src: cloudy },
  { name: "Rain", src: rain },
  { name: "Storm", src: storm },
  { name: "Snow", src: snow },
  { name: "Night", src: night },
];

/** The app's six skies. The weather can be changed from the tile itself. */
export function WeatherSkies() {
  const [current, setCurrent] = useState(0);
  // Load the other skies on first use, then keep them for the crossfade.
  const [touched, setTouched] = useState(false);

  return (
    <div className={styles.skies}>
      <div className={styles.screen}>
        {skies.map((s, i) =>
          i === current || touched ? (
            <Image
              key={s.name}
              src={s.src}
              alt={i === current ? `Weather App screen with test data: ${s.name.toLowerCase()}` : ""}
              sizes="(max-width: 700px) 92vw, 560px"
              quality={85}
              data-on={i === current || undefined}
            />
          ) : null,
        )}
      </div>
      <fieldset className={styles.picker} onPointerEnter={() => setTouched(true)} onFocus={() => setTouched(true)}>
        <legend className="sr">Change the weather</legend>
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
  );
}
