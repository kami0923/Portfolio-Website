import { projects } from "@/content/projects";

/** Perspective used by both renderers: the camera sits this far from z = 0. */
export const CAMERA = 5;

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

/** Keeps a point off the disc behind the portrait (radius 0.64, just below centre). */
function clear(x: number, y: number, z: number, spare: number) {
  const k = CAMERA / (CAMERA - z);
  const dx = x * 1.12 * k;
  const dy = (y + 0.03) * k;
  const push = Math.max(1, (0.7 + spare * 0.14) / Math.hypot(dx, dy));
  // Stay inside the canvas too, with room for the slow turn of the scene.
  const edge = (n: number) => {
    const over = Math.abs(n * k) - 0.72;
    return over > 0 ? (Math.sign(n) * (0.72 + 0.24 * Math.tanh(over / 0.4))) / k : n;
  };
  return { x: edge(x * push), y: edge((y + 0.03) * push - 0.03) };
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
    const hubZ = (rand() - 0.5) * 0.9;
    const hub = {
      ...clear(Math.cos(angle) * 0.9 * outer, 0.04 + Math.sin(angle) * 0.76 * outer, hubZ, rand()),
      z: hubZ,
    };
    const facts = project.facts.map((_, fact) => {
      const a = (fact / project.facts.length) * Math.PI * 2 + rand();
      const d = 0.13 + rand() * 0.2;
      const z = hub.z + (rand() - 0.5) * 0.7;
      const at = clear(hub.x + Math.cos(a) * d * 0.62, hub.y + Math.sin(a) * d, z, rand());
      return {
        x: round(at.x),
        y: round(at.y),
        z: round(z),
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

export const project2d = (pt: { x: number; y: number; z: number }) => {
  const k = CAMERA / (CAMERA - pt.z);
  return { x: round(pt.x * k), y: round(pt.y * k), k: round(k) };
};
