import { projects } from "@/content/projects";
import { random } from "./random";
import { TONE } from "./shapes";

/**
 * The hero: every project is an orbit, and every fact about it is a bead on
 * that orbit. The still SVG and the 3D scene read the same numbers.
 * One unit is the radius of the closest orbit.
 */
export const TILT = 0.44;
export const ROLL = -0.24;

export const orbits = projects.map((_, i) => 1 + i * 0.125);

export type Bead = { project: number; fact: number; angle: number };

const rand = random(923);
export const beads: Bead[] = projects.flatMap((p, project) => {
  const start = rand() * Math.PI * 2;
  return p.facts.map((_, fact) => ({
    project,
    fact,
    angle: start + ((fact + (rand() - 0.5) * 0.5) / p.facts.length) * Math.PI * 2,
  }));
});

/** Cream, caramel and maroon beads, in turn. */
export const beadTone = (i: number) => [TONE.bright, TONE.accent, TONE.base][i % 3];

/** Radians each second. Closer orbits move faster. */
export const speed = (radius: number) => 0.075 / radius;
