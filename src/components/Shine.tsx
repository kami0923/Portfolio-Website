"use client";

import { useEffect } from "react";

/** Moves the light on every `.gloss` surface to where the pointer is. */
export function Shine() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !(e.target instanceof Element)) return;
      const card = e.target.closest<HTMLElement>(".gloss");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - box.left}px`);
      card.style.setProperty("--my", `${e.clientY - box.top}px`);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
  return null;
}
