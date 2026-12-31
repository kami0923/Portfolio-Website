import { projects } from "@/content/projects";

/**
 * The hero field. Every project is a hub on a wide arch around the portrait,
 * and its facts scatter near it. Units: y runs from -1 (bottom) to 1 (top),
 * x from -1 to 1 across the full width of the stage, z towards the viewer.
 * The still SVG and the 3D scene both read these positions.
 */
export type FieldPoint = {
  x: number;
  y: number;
  z: number;
  /** Radius in stage units (half the stage height is 1). */
  r: number;
  project: number;
  /** Index into the project's facts, or -1 for the project's hub. */
  fact: number;
};

function random(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (n: number) => Math.round(n * 1000) / 1000;

function build(): FieldPoint[] {
  const rand = random(923);
  const count = projects.length;
  return projects.flatMap((project, p) => {
    // Alternate sides so the largest clusters do not sit together.
    const slot = p % 2 === 0 ? p / 2 : count - 1 - (p - 1) / 2;
    const angle = Math.PI * (1 - slot / (count - 1));
    const outer = p % 3 === 0 ? 1 : p % 3 === 1 ? 0.76 : 0.88;
    const hub = {
      x: Math.cos(angle) * 0.9 * outer,
      y: 0.04 + Math.sin(angle) * 0.76 * outer,
      z: (rand() - 0.5) * 0.9,
    };
    const facts = project.facts.map((_, fact) => {
      const a = (fact / project.facts.length) * Math.PI * 2 + rand();
      const d = 0.13 + rand() * 0.2;
      return {
        x: round(hub.x + Math.cos(a) * d * 0.62),
        // Stay above the introduction and the search box.
        y: round(Math.max(-0.22, hub.y + Math.sin(a) * d)),
        z: round(hub.z + (rand() - 0.5) * 0.7),
        r: round(0.009 + rand() * 0.007),
        project: p,
        fact,
      };
    });
    return [
      { x: round(hub.x), y: round(hub.y), z: round(hub.z), r: 0.021, project: p, fact: -1 },
      ...facts,
    ];
  });
}

export const field = build();
export const factCount = projects.reduce((n, p) => n + p.facts.length, 0);

/** Index in `field` of each project's hub. */
export const hubs = projects.map((_, p) => field.findIndex((f) => f.project === p && f.fact === -1));

/** Perspective used by both renderers: the camera sits this far from z = 0. */
export const CAMERA = 5;
export const project2d = (pt: { x: number; y: number; z: number }) => {
  const k = CAMERA / (CAMERA - pt.z);
  return { x: round(pt.x * k), y: round(pt.y * k), k: round(k) };
};
