import { random } from "./random";

/** What the dots gather into beside each main project. A drawing, never a screenshot. */
export const shapeNames = ["timetable", "knowledge", "bag", "board", "clock", "weather", "plane"] as const;
export type ShapeName = (typeof shapeNames)[number];

export const TONE = { base: 0, accent: 1, bright: 2 } as const;
/** Still, falling like rain, or a card that changes column. */
export const MOVE = { still: 0, rain: 1, card: 2 } as const;

export type Dot = { x: number; y: number; z: number; size: number; tone: number; move: number };
type V = [number, number, number];
type R = () => number;
type Part = { weight: number; at: (r: R) => V; tone?: number; size?: number; move?: number };

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const line = (a: V, b: V) => (r: R): V => {
  const t = r();
  return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
};
const triangle = (a: V, b: V, c: V) => (r: R): V => {
  let u = r();
  let v = r();
  if (u + v > 1) [u, v] = [1 - u, 1 - v];
  return [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * u + (c[i] - a[i]) * v) as V;
};
const fill = (x: number, y: number, w: number, h: number, z: number) => (r: R): V => [
  x + (r() - 0.5) * w,
  y + (r() - 0.5) * h,
  z,
];
const frame = (x: number, y: number, w: number, h: number, z: number) => (r: R): V => {
  const t = r() * 2 * (w + h);
  if (t < w) return [x - w / 2 + t, y + h / 2, z];
  if (t < 2 * w) return [x - w / 2 + t - w, y - h / 2, z];
  if (t < 2 * w + h) return [x - w / 2, y - h / 2 + t - 2 * w, z];
  return [x + w / 2, y - h / 2 + t - 2 * w - h, z];
};
const ball = (x: number, y: number, z: number, radius: number, floor = -Infinity) => (r: R): V => {
  const u = r() * 2 - 1;
  const a = r() * Math.PI * 2;
  const s = Math.sqrt(1 - u * u) * radius;
  return [x + Math.cos(a) * s, Math.max(floor, y + u * radius), z + Math.sin(a) * s];
};
const ring = (radius: number, z: number, from = 0, to = Math.PI * 2) => (r: R): V => {
  const a = mix(from, to, r());
  return [Math.cos(a) * radius, Math.sin(a) * radius, z];
};

const { accent, bright } = TONE;

function timetable(): Part[] {
  const parts: Part[] = [];
  for (let c = 0; c < 5; c++) {
    for (let r = 0; r < 7; r++) {
      if (r === 3) continue; // the break
      const subject = (c * 3 + r * 2 + (r > 3 ? 1 : 0)) % 5;
      const x = (c - 2) * 0.4;
      const y = (3 - r) * 0.25;
      const z = (subject - 2) * 0.13;
      const tone = subject === 0 ? accent : subject === 3 ? bright : TONE.base;
      parts.push({ weight: 1, at: frame(x, y, 0.34, 0.19, z), tone, size: 2 });
      if (subject === 0 || subject === 3) parts.push({ weight: 1.5, at: fill(x, y, 0.31, 0.16, z), tone, size: 2.2 });
    }
  }
  parts.push({ weight: 2.5, at: line([-0.97, 0, 0], [0.97, 0, 0]), size: 1.8 });
  return parts;
}

function knowledge(): Part[] {
  const lengths = [0.62, 0.55, 0.6, 0.3, 0.62, 0.58, 0.44, 0.62, 0.5, 0.6, 0.36];
  const won = new Set([1, 5, 8]);
  const parts: Part[] = [{ weight: 5, at: frame(-0.72, 0, 0.82, 1.6, 0.1), size: 2 }];
  lengths.forEach((w, i) => {
    const y = 0.62 - i * 0.124;
    const hit = won.has(i);
    parts.push({ weight: 1.6, at: (r) => [-1.03 + r() * w, y + (r() - 0.5) * 0.03, 0.1], tone: hit ? accent : TONE.base, size: hit ? 2.8 : 2 });
  });
  const core: V = [0.62, 0.02, 0];
  parts.push({
    weight: 15,
    at: (r) => {
      const p = ball(0, 0, 0, 1)(r);
      const d = 0.58 * Math.cbrt(r());
      return [core[0] + p[0] * d, core[1] + p[1] * d, p[2] * d];
    },
    size: 2.2,
  });
  const near: V[] = [[0.4, 0.2, 0.22], [0.86, 0.16, 0.14], [0.58, -0.22, 0.24]];
  near.forEach((n, i) => {
    parts.push({ weight: 1.3, at: ball(...n, 0.05), tone: accent, size: 3.4 });
    parts.push({ weight: 0.9, at: line(core, n), tone: accent, size: 1.8 });
    // From the winning line on the page to its place among the vectors.
    const from: V = [-0.42, 0.62 - [1, 5, 8][i] * 0.124, 0.1];
    parts.push({
      weight: 1.4,
      at: (r) => {
        const t = r();
        const p = line(from, n)(() => t);
        return [p[0], p[1] + Math.sin(t * Math.PI) * 0.1, p[2] + Math.sin(t * Math.PI) * 0.25];
      },
      tone: accent,
      size: 1.7,
    });
  });
  parts.push({ weight: 1.8, at: ball(...core, 0.06), tone: bright, size: 3.6 });
  return parts;
}

function bag(): Part[] {
  const parts: Part[] = [];
  const top = 0.32;
  const low = -0.88;
  const corner = (sx: number, high: boolean, sz: number): V => [sx * (high ? 0.62 : 0.72), high ? top : low, sz * 0.32];
  for (const z of [1, -1]) {
    const a = corner(-1, true, z), b = corner(1, true, z), c = corner(1, false, z), d = corner(-1, false, z);
    const tone = z === 1 ? accent : TONE.base;
    for (const [p, q] of [[a, b], [b, c], [c, d], [d, a]] as const) parts.push({ weight: 2.2, at: line(p, q), tone, size: 2.4 });
    parts.push({ weight: 3.5, at: triangle(a, b, c), size: 1.8 }, { weight: 3.5, at: triangle(a, c, d), size: 1.8 });
    parts.push({
      weight: 3,
      at: (r) => {
        const t = r() * Math.PI;
        return [Math.cos(t) * 0.34, top - 0.12 + Math.sin(t) * 0.62, z * 0.32];
      },
      tone: bright,
      size: 2.6,
    });
  }
  for (const x of [-1, 1]) for (const high of [true, false]) parts.push({ weight: 0.9, at: line(corner(x, high, 1), corner(x, high, -1)), size: 2.2 });
  return parts;
}

function board(): Part[] {
  const parts: Part[] = [];
  const cards = [3, 2, 4];
  cards.forEach((count, c) => {
    const x = (c - 1) * 0.72;
    parts.push({ weight: 4, at: frame(x, 0, 0.62, 1.7, -0.12), size: 1.8 });
    parts.push({ weight: 0.8, at: line([x - 0.24, 0.72, -0.12], [x + 0.02, 0.72, -0.12]), tone: bright, size: 2.6 });
    for (let i = 0; i < count; i++) {
      // The top card of the first column is the one that moves.
      const move = c === 0 && i === 2 ? MOVE.card : MOVE.still;
      const y = 0.46 - i * 0.34;
      const tone = c === 2 ? accent : move ? bright : TONE.base;
      parts.push({ weight: 1.7, at: frame(x, y, 0.5, 0.26, 0.1), tone, size: 2.2, move });
      parts.push({ weight: 0.7, at: line([x - 0.18, y + 0.04, 0.1], [x + 0.1, y + 0.04, 0.1]), tone, size: 2, move });
      if (c === 2) parts.push({ weight: 1.3, at: fill(x, y, 0.46, 0.22, 0.1), tone, size: 1.8 });
    }
  });
  return parts;
}

function clock(): Part[] {
  const parts: Part[] = [{ weight: 5, at: ring(0.66, 0), size: 1.8 }, { weight: 5, at: ring(0.97, 0), size: 1.8 }];
  const booked = new Set([2, 3, 7, 11, 12, 16, 19]);
  for (let i = 0; i < 24; i++) {
    const from = (i / 24) * Math.PI * 2 + 0.03;
    const to = from + (Math.PI * 2) / 24 - 0.06;
    const on = booked.has(i);
    parts.push({
      weight: on ? 2.2 : 0.8,
      at: (r) => ring(on ? 0.72 + r() * 0.19 : 0.72, on ? 0.12 : 0, from, to)(r),
      tone: on ? accent : TONE.base,
      size: on ? 2.4 : 2,
    });
  }
  parts.push({ weight: 1.8, at: line([0, 0, 0.1], [0.02, 0.52, 0.1]), tone: bright, size: 2.8 });
  parts.push({ weight: 1.4, at: line([0, 0, 0.1], [0.34, -0.12, 0.1]), tone: bright, size: 2.8 });
  parts.push({ weight: 0.8, at: ball(0, 0, 0.1, 0.05), tone: bright, size: 3 });
  return parts;
}

function weather(): Part[] {
  const parts: Part[] = [{ weight: 11, at: ball(0.38, 0.42, -0.3, 0.36), tone: accent, size: 2.4 }];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const at = (d: number): V => [0.38 + Math.cos(a) * d, 0.42 + Math.sin(a) * d, -0.3];
    parts.push({ weight: 0.6, at: line(at(0.46), at(0.58)), tone: accent, size: 2.2 });
  }
  for (const [x, y, radius] of [[-0.28, 0.06, 0.32], [0.1, 0.12, 0.38], [0.46, -0.02, 0.28], [-0.62, -0.06, 0.22]]) {
    parts.push({ weight: radius * 26, at: ball(x, y, 0.1, radius, -0.24), tone: bright, size: 2 });
  }
  parts.push({ weight: 9, at: (r) => [-0.62 + r() * 1.24, -0.32 - r() * 0.6, (r() - 0.3) * 0.5], size: 2.6, move: MOVE.rain });
  return parts;
}

function plane(): Part[] {
  const nose: V = [0.95, 0.34, 0];
  const left: V = [-0.75, 0.5, 0.62];
  const right: V = [-0.75, 0.5, -0.62];
  const fold: V = [-0.5, 0.1, 0];
  const keel: V = [-0.34, -0.3, 0];
  return [
    { weight: 8, at: triangle(nose, left, fold), tone: accent, size: 2.2 },
    { weight: 8, at: triangle(nose, right, fold), tone: bright, size: 2 },
    { weight: 5, at: triangle(nose, keel, fold), size: 2 },
    ...[[nose, left], [left, fold], [nose, right], [right, fold], [nose, keel], [keel, fold], [nose, fold]].map(
      ([a, b]): Part => ({ weight: 1.6, at: line(a, b), tone: accent, size: 2.5 }),
    ),
    {
      weight: 3,
      at: (r) => {
        const t = Math.floor(r() * 26) / 26;
        return [-0.6 - t * 0.6, -0.2 - Math.sin(t * 5) * 0.16 - t * 0.35, 0];
      },
      tone: bright,
      size: 2.4,
    },
  ];
}

const makers: Record<ShapeName, () => Part[]> = { timetable, knowledge, bag, board, clock, weather, plane };

export function shape(name: ShapeName, count: number): Dot[] {
  const rand = random(41);
  const parts = makers[name]();
  const total = parts.reduce((n, p) => n + p.weight, 0);
  const dots: Dot[] = [];
  let sum = 0;
  for (const p of parts) {
    sum += p.weight;
    const until = Math.round((sum / total) * count);
    while (dots.length < until) {
      const [x, y, z] = p.at(rand);
      dots.push({ x, y, z, size: p.size ?? 2, tone: p.tone ?? TONE.base, move: p.move ?? MOVE.still });
    }
  }
  return dots;
}
