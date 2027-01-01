"use client";

import { useEffect, useRef } from "react";
import type { DotScene } from "@/lib/scene";

function canRender3D() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  if ((nav.deviceMemory ?? 8) < 4 || (nav.hardwareConcurrency ?? 8) < 4) return false;
  return Boolean(document.createElement("canvas").getContext("webgl2"));
}

/**
 * The dots behind the page. They load once the page is idle, so they never
 * delay the text. Until then, and wherever 3D is not wanted, each stage shows
 * its still drawing.
 */
export function SceneCanvas({ onScene }: { onScene?: (scene: DotScene | null) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const report = useRef(onScene);

  useEffect(() => {
    let scene: DotScene | null = null;
    let gone = false;
    const tell = report.current;
    const start = async () => {
      if (gone || !canRender3D()) return;
      const { DotScene } = await import("@/lib/scene");
      if (gone || !canvas.current) return;
      scene = new DotScene(canvas.current);
      document.documentElement.dataset.scene = "on";
      tell?.(scene);
    };
    const idle = "requestIdleCallback" in window;
    const id = idle ? requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 500);
    return () => {
      gone = true;
      if (idle) cancelIdleCallback(id as number);
      else clearTimeout(id);
      scene?.dispose();
      tell?.(null);
      delete document.documentElement.dataset.scene;
    };
  }, []);

  return <canvas ref={canvas} className="scene" aria-hidden="true" />;
}
