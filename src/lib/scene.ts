import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DynamicDrawUsage,
  Euler,
  LineSegments,
  Matrix3,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { beads, beadTone, orbits, ROLL, speed, TILT } from "./orbits";
import { random } from "./random";
import { shape, type ShapeName } from "./shapes";

/**
 * One cloud of dots for the whole page. Any element with `data-stage` is a
 * place where the dots gather: "orbits" circles the photo in the hero, and the
 * other names come from shapes.ts. Between two stages they drift apart.
 * World units are CSS pixels at z = 0, so shapes line up with the layout.
 */
const DISTANCE = 1500;
/** Length of a bead's tail, in radians. */
const TAIL = 0.5;

const vertex = /* glsl */ `
attribute vec3 aScatter;
attribute float aSize, aTone, aMove, aSeed, aLit, aFade;
uniform vec3 uCenter;
uniform mat3 uTurn;
uniform vec2 uView, uPointer;
uniform vec3 uBase, uAccent, uBright;
uniform float uScale, uForm, uOrbit, uTime, uScroll, uDpr, uSearch, uEdge, uFloor;
varying vec3 vColor;
varying float vAlpha, vSize;

void main() {
  float form = smoothstep(0.0, 1.0, clamp(uForm * 1.55 - aSeed * 0.55, 0.0, 1.0));

  vec3 s = position;
  if (uOrbit > 0.5) {
    float angle = position.y + uTime * 0.075 / position.x;
    s = vec3(cos(angle) * position.x, position.z, sin(angle) * position.x);
  } else {
    if (aMove > 0.5 && aMove < 1.5) s.y = -0.3 - fract(aSeed + uTime * 0.4) * 0.62;
    if (aMove > 1.5) {
      float t = fract(uTime * 0.11);
      float go = smoothstep(0.2, 0.45, t) - smoothstep(0.92, 1.0, t);
      s += vec3(0.72 * go, 0.0, sin(go * 3.1416) * 0.35);
    }
    s += 0.006 * sin(uTime * 1.1 + aSeed * 40.0 + vec3(0.0, 2.0, 4.0));
  }
  vec3 gathered = uCenter + uTurn * s * uScale;

  vec3 loose = aScatter * vec3(uView * 0.62, 420.0);
  float rise = uScroll * (0.25 + aSeed * 0.3) + sin(uTime * 0.2 + aSeed * 30.0) * 16.0;
  float span = uView.y * 1.24;
  loose.y = mod(loose.y + rise + span * 0.5, span) - span * 0.5;

  vec3 p = mix(loose, gathered, form);
  p.xy += sin(form * 3.1416) * 60.0 * vec2(sin(aSeed * 50.0), cos(aSeed * 70.0));

  // The pointer parts the cloud.
  vec2 away = p.xy - uPointer;
  float reach = 1.0 - smoothstep(0.0, 110.0, length(away));
  p.xy += normalize(away + 0.001) * reach * (uOrbit > 0.5 ? 10.0 : 26.0);
  p.z += reach * 40.0;

  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  float near = ${DISTANCE.toFixed(1)} / -view.z;

  float size = mix(1.5 + aSeed, aSize * (1.0 + aLit * 0.6), form);
  // Near beads swell, far ones shrink.
  vSize = min(24.0, size * mix(near, near * near * near, step(6.0, aSize) * uOrbit));

  if (uOrbit < 0.5) vSize *= mix(1.0, 1.35, form);
  gl_PointSize = vSize * uDpr;

  vec3 tone = aTone < 0.5 ? uBase : aTone < 1.5 ? uAccent : uBright;
  vColor = mix(uBase, mix(tone, uAccent, min(aLit, 1.0)), form);
  float depth = clamp(0.55 + (near - 1.0) * 2.4, 0.22, 1.0);
  if (uOrbit < 0.5) depth = clamp(0.8 + (near - 1.0) * 2.6, 0.35, 1.0);
  float shown = mix(depth, 1.0, step(4.5, aSize) * 0.65) * aFade;
  shown *= mix(1.0, mix(0.16, 1.0, aLit), uSearch * uOrbit);
  vAlpha = mix(0.3, shown, form) + reach * 0.25;
  // Keep the words beside the photo clear.
  vAlpha *= mix(1.0, smoothstep(uEdge - 130.0, uEdge + 130.0, p.x) * smoothstep(uFloor - 20.0, uFloor + 70.0, p.y), uOrbit);
}`;

const fragment = /* glsl */ `
varying vec3 vColor;
varying float vAlpha, vSize;
void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float d = length(c);
  float soft = 2.0 / max(vSize, 2.0);
  float a = 1.0 - smoothstep(1.0 - soft, 1.0, d);
  if (a * vAlpha < 0.01) discard;
  // Beads are lit from above left, dust is flat.
  float light = vSize > 5.0 ? 0.62 + 0.62 * max(0.0, dot(vec3(c, sqrt(max(0.0, 1.0 - d * d))), vec3(-0.4, -0.6, 0.69))) : 1.0;
  vec3 lit = vColor * light;
  if (vSize > 5.0) {
    // A small highlight and a warm rim make the beads look polished.
    vec3 n = vec3(c, sqrt(max(0.0, 1.0 - d * d)));
    lit += vec3(1.0, 0.93, 0.85) * pow(max(0.0, dot(n, normalize(vec3(-0.35, -0.5, 0.8)))), 26.0) * 0.9;
    lit += vColor * smoothstep(0.62, 1.0, d) * 0.3;
  }
  gl_FragColor = vec4(lit, a * vAlpha);
  #include <colorspace_fragment>
}`;

/** The orbits themselves, as thin lines. They share the dots' uniforms. */
const ringVertex = /* glsl */ `
attribute float aOrbit;
uniform vec3 uCenter;
uniform mat3 uTurn;
uniform float uScale, uForm, uOrbit, uEdge, uFloor, uLit[${orbits.length}];
varying float vAlpha, vLit;
void main() {
  vec3 p = uCenter + uTurn * position * uScale * mix(1.35, 1.0, uForm);
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  vLit = uLit[int(aOrbit)];
  float depth = clamp(0.5 + (${DISTANCE.toFixed(1)} / -view.z - 1.0) * 1.6, 0.18, 1.0);
  vAlpha = depth * mix(0.34, 0.9, vLit) * uForm * uForm * uOrbit * smoothstep(uEdge - 130.0, uEdge + 130.0, p.x) * smoothstep(uFloor - 20.0, uFloor + 70.0, p.y);
}`;

const ringFragment = /* glsl */ `
uniform vec3 uBase, uAccent;
varying float vAlpha, vLit;
void main() {
  gl_FragColor = vec4(mix(uBase, uAccent, vLit), vAlpha);
  #include <colorspace_fragment>
}`;

const ARC = 160;
function ringGeometry() {
  const position = new Float32Array(orbits.length * ARC * 6);
  const orbit = new Float32Array(orbits.length * ARC * 2);
  orbits.forEach((r, o) => {
    for (let i = 0; i < ARC * 2; i++) {
      const a = (Math.ceil(i / 2) / ARC) * Math.PI * 2;
      position.set([Math.cos(a) * r, 0, Math.sin(a) * r], (o * ARC * 2 + i) * 3);
      orbit[o * ARC * 2 + i] = o;
    }
  });
  return new BufferGeometry()
    .setAttribute("position", new BufferAttribute(position, 3))
    .setAttribute("aOrbit", new BufferAttribute(orbit, 1));
}

type Hover = (bead: number | null, x: number, y: number) => void;
type Stage = { el: HTMLElement; name: string };

const color = (name: string, el: Element = document.documentElement) =>
  new Color().setStyle(getComputedStyle(el).getPropertyValue(name).trim(), SRGBColorSpace);

export class DotScene {
  private onHover: Hover = () => {};

  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(40, 1, 100, 4000);
  private points: Points<BufferGeometry, ShaderMaterial>;
  private rings: LineSegments<BufferGeometry, ShaderMaterial>;
  private cutout: Mesh<PlaneGeometry, MeshBasicMaterial> | null = null;
  private portrait: HTMLImageElement | null = null;
  private count: number;
  private stages: Stage[] = [];
  private current: Stage | null = null;
  private frame = 0;
  private last = 0;
  private time = 0;
  private pace = 1;
  private pointer = new Vector2(-9999, -9999);
  private lean = new Vector2();
  private picking = false;
  private hovered: number | null = null;
  private wanted: Float32Array;
  private clear = true;
  private turn = new Matrix4();
  private angle = new Euler();
  private spot = new Vector3();
  private cleanup: (() => void)[] = [];

  constructor(canvas: HTMLCanvasElement) {
    this.count = innerWidth < 700 ? 2000   : 5600;
    this.wanted = new Float32Array(this.count);
    this.renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "low-power" });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));

    const rand = random(7);
    const n = this.count;
    const geometry = new BufferGeometry();
    const add = (name: string, size: number, value?: () => number) => {
      const array = new Float32Array(n * size);
      if (value) for (let i = 0; i < array.length; i++) array[i] = value();
      const attribute = new BufferAttribute(array, size);
      if (!value) attribute.setUsage(DynamicDrawUsage);
      geometry.setAttribute(name, attribute);
    };
    add("position", 3);
    add("aScatter", 3, () => rand() * 2 - 1);
    add("aSeed", 1, rand);
    for (const name of ["aSize", "aTone", "aMove", "aFade", "aLit"]) add(name, 1);

    const material = new ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uCenter: { value: new Vector3() },
        uTurn: { value: new Matrix3() },
        uView: { value: new Vector2(1, 1) },
        uPointer: { value: new Vector2(-9999, -9999) },
        uBase: { value: color("--dot") },
        uAccent: { value: color("--accent") },
        uBright: { value: color("--text") },
        uScale: { value: 1 },
        uForm: { value: 0 },
        uOrbit: { value: 0 },
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uDpr: { value: this.renderer.getPixelRatio() },
        uSearch: { value: 0 },
        uEdge: { value: -9999 },
        uFloor: { value: -9999 },
        uLit: { value: orbits.map(() => 0) },
      },
    });
    this.points = new Points(geometry, material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 1;
    this.rings = new LineSegments(
      ringGeometry(),
      new ShaderMaterial({ vertexShader: ringVertex, fragmentShader: ringFragment, transparent: true, depthWrite: false, uniforms: material.uniforms }),
    );
    this.rings.frustumCulled = false;
    this.rings.renderOrder = 1;
    this.scene.add(this.rings, this.points);

    this.stages = [...document.querySelectorAll<HTMLElement>("[data-stage]")].map((el) => ({ el, name: el.dataset.stage! }));
    this.addCutout();
    this.resize();

    const listen = <K extends keyof WindowEventMap>(type: K, fn: (e: WindowEventMap[K]) => void) => {
      addEventListener(type, fn, { passive: true });
      this.cleanup.push(() => removeEventListener(type, fn));
    };
    listen("resize", this.resize);
    listen("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      this.pointer.set(e.clientX, e.clientY);
      this.picking = e.target instanceof Element && Boolean(e.target.closest("[data-pick]")) && !e.target.closest("a, button, input");
    });
    const leave = () => {
      this.pointer.set(-9999, -9999);
      this.picking = false;
    };
    document.documentElement.addEventListener("pointerleave", leave);
    this.cleanup.push(() => document.documentElement.removeEventListener("pointerleave", leave));

    this.frame = requestAnimationFrame(this.tick);
  }

  watchHover(fn: Hover) {
    this.onHover = fn;
  }

  /** Beads and orbits to bring out, or null for none. */
  light(match: ((project: number, fact: number) => boolean) | null) {
    const { wanted } = this;
    beads.forEach((b, i) => (wanted[i] = match?.(b.project, b.fact) ? 1 : 0));
        for (let i = beads.length; i < this.count; i++) wanted[i] = wanted[i % beads.length];
    this.searching = match ? 1 : 0;
  }
  private searching = 0;

  dispose() {
    cancelAnimationFrame(this.frame);
    this.cleanup.forEach((fn) => fn());
    this.points.geometry.dispose();
    this.points.material.dispose();
    this.rings.geometry.dispose();
    this.rings.material.dispose();
    this.cutout?.geometry.dispose();
    this.cutout?.material.map?.dispose();
    this.cutout?.material.dispose();
    this.renderer.dispose();
  }

  /** An invisible copy of the photo that hides the dots passing behind it. */
  private addCutout() {
    const img = document.querySelector<HTMLImageElement>("[data-portrait]");
    if (!img) return;
    this.portrait = img;
    const make = () => {
      const small = document.createElement("canvas");
      small.width = 512;
      small.height = Math.round((512 * img.naturalHeight) / img.naturalWidth);
      small.getContext("2d")?.drawImage(img, 0, 0, small.width, small.height);
      const texture = new CanvasTexture(small);
      const material = new MeshBasicMaterial({ map: texture, alphaTest: 0.5, colorWrite: false });
      this.cutout = new Mesh(new PlaneGeometry(1, 1), material);
      this.scene.add(this.cutout);
    };
    if (img.complete && img.naturalWidth) make();
    else img.addEventListener("load", make, { once: true });
  }

  private resize = () => {
    // clientWidth leaves out the scrollbar, as the fixed canvas does.
    const w = document.documentElement.clientWidth;
    const h = innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = (Math.atan(h / 2 / DISTANCE) * 360) / Math.PI;
    this.camera.position.z = DISTANCE;
    this.camera.updateProjectionMatrix();
    this.points.material.uniforms.uView.value.set(w, h);
  };

  private load(stage: Stage) {
    this.current = stage;
    const { attributes } = this.points.geometry;
    const [position, size, tone, move, fade] = ["position", "aSize", "aTone", "aMove", "aFade"].map((n) => attributes[n] as BufferAttribute);
    const orbiting = stage.name === "orbits";
    if (orbiting) {
      const rand = random(11);
      for (let i = 0; i < this.count; i++) {
        const bead = beads[i];
        const head = beads[i % beads.length];
        const r = orbits[head.project];
        // Every bead pulls a tail that widens and fades behind it.
        const back = bead ? 0 : rand() ** 1.6;
        const loose = (rand() + rand() - 1) * 0.05 * back;
        position.setXYZ(i, r + loose, head.angle - back * TAIL, loose * 0.7);
        size.setX(i, bead ? 9.5 : 3.4 - back * 2.1);
        tone.setX(i, beadTone(i % beads.length));
        fade.setX(i, bead ? 1 : 0.75 * (1 - back) ** 1.3 + 0.08);
        move.setX(i, 0);
      }
    } else {
      shape(stage.name as ShapeName, this.count).forEach((d, i) => {
        position.setXYZ(i, d.x, d.y, d.z);
        size.setX(i, d.size);
        fade.setX(i, 1);
        tone.setX(i, d.tone);
        move.setX(i, d.move);
      });
    }
    for (const a of [position, size, tone, move, fade]) a.needsUpdate = true;
    const { uniforms } = this.points.material;
    uniforms.uOrbit.value = orbiting ? 1 : 0;
    uniforms.uAccent.value = color("--accent", stage.el);
  }

  private tick = (now: number) => {
    this.frame = requestAnimationFrame(this.tick);
    const delta = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;

    const w = document.documentElement.clientWidth;
    const h = innerHeight;
    let best: { stage: Stage; box: DOMRect; far: number } | null = null;
    for (const stage of this.stages) {
      const box = stage.el.getBoundingClientRect();
      const far = Math.abs(box.top + box.height / 2 - h / 2) / h;
      if (box.bottom > -h * 0.2 && box.top < h * 1.2 && (!best || far < best.far)) best = { stage, box, far };
    }
    if (!best) {
      // Nothing to draw behind the text panels.
      if (!this.clear) this.renderer.clear();
      this.clear = true;
      return;
    }
    this.clear = false;

    const { uniforms } = this.points.material;
    if (best.stage !== this.current) {
      this.load(best.stage);
      uniforms.uForm.value = 0;
    }
    const orbiting = best.stage.name === "orbits";
    this.rings.visible = orbiting;
    const ease = 1 - Math.exp(-delta * 4);
    const { box } = best;

    // Gathered while the stage is near the middle of the screen, loose far from it.
    const reach = Math.min(1, Math.max(0, (0.78 - best.far) / 0.42));
    uniforms.uForm.value += (reach - uniforms.uForm.value) * (1 - Math.exp(-delta * 3.2));

    this.pace += ((this.hovered === null ? 1 : 0.08) - this.pace) * ease;
    this.time += delta * (orbiting ? this.pace : 1);
    uniforms.uTime.value = this.time;
    uniforms.uScroll.value = scrollY;

    const seen = this.pointer.x > -999;
    this.lean.x += ((seen ? (this.pointer.x / w) * 2 - 1 : 0) - this.lean.x) * ease;
    this.lean.y += ((seen ? (this.pointer.y / h) * 2 - 1 : 0) - this.lean.y) * ease;
    uniforms.uPointer.value.set(this.pointer.x - w / 2, h / 2 - this.pointer.y);

    uniforms.uCenter.value.set(box.left + box.width / 2 - w / 2, h / 2 - box.top - box.height / 2, 0);
    if (orbiting) {
      uniforms.uScale.value = Number(best.stage.el.dataset.radius) * box.width;
      this.angle.set(TILT + this.lean.y * 0.07, 0, ROLL + this.lean.x * 0.05, "ZXY");
      // The words sit beside the photo on wide screens and below it on narrow ones.
      const words = document.querySelector("[data-words]")?.getBoundingClientRect();
      const beside = words && words.right < w * 0.75;
      uniforms.uEdge.value = beside ? words.right - w / 2 : -9999;
      uniforms.uFloor.value = words && !beside ? h / 2 - words.top : -9999;
    } else {
      uniforms.uScale.value = Math.min(box.width / 2.3, box.height / 2.05);
      this.angle.set(0.16 + this.lean.y * 0.25, -0.38 + Math.sin(this.time * 0.35) * 0.2 + this.lean.x * 0.35, 0);
    }
    this.turn.makeRotationFromEuler(this.angle);
    uniforms.uTurn.value.setFromMatrix4(this.turn);

    this.fade(uniforms, ease, orbiting);
    if (this.cutout && this.portrait) {
      const p = this.portrait.getBoundingClientRect();
      this.cutout.visible = p.bottom > 0;
      this.cutout.position.set(p.left + p.width / 2 - w / 2, h / 2 - p.top - p.height / 2, 0);
      this.cutout.scale.set(p.width, p.height, 1);
    }
    this.pick(orbiting, w, h);
    this.renderer.render(this.scene, this.camera);
  };

  private fade(uniforms: ShaderMaterial["uniforms"], ease: number, orbiting: boolean) {
    uniforms.uSearch.value += (this.searching - uniforms.uSearch.value) * ease;
    const lit = this.points.geometry.attributes.aLit as BufferAttribute;
    const rings: number[] = uniforms.uLit.value;
    const on = new Set(beads.filter((_, i) => this.wanted[i] || i === this.hovered).map((b) => b.project));
    rings.forEach((v, i) => (rings[i] = v + ((on.has(i) ? 1 : 0) - v) * ease));
    let changed = false;
    for (let i = 0; i < this.count; i++) {
      const goal = orbiting ? (i % beads.length === this.hovered ? 1.2 : this.wanted[i]) : 0;
      const value = lit.getX(i);
      if (Math.abs(goal - value) < 0.004) continue;
      lit.setX(i, value + (goal - value) * ease);
      changed = true;
    }
    if (changed) lit.needsUpdate = true;
  }

  /** The bead nearest to the pointer, measured on screen. */
  private pick(orbiting: boolean, w: number, h: number) {
    let found: number | null = null;
    let fx = 0;
    let fy = 0;
    if (orbiting && this.picking) {
      const { uCenter, uScale, uEdge } = this.points.material.uniforms;
      const body = this.portrait?.getBoundingClientRect();
      let near = 22;
      beads.forEach((b, i) => {
        const r = orbits[b.project];
        const a = b.angle + this.time * speed(r);
        this.spot.set(Math.cos(a) * r, 0, Math.sin(a) * r).applyMatrix4(this.turn).multiplyScalar(uScale.value).add(uCenter.value);
        const k = DISTANCE / (DISTANCE - this.spot.z);
        const x = this.spot.x * k + w / 2;
        const y = h / 2 - this.spot.y * k;
        const d = Math.hypot(x - this.pointer.x, y - this.pointer.y);
        const hidden = this.spot.z < 0 && body && x > body.left + body.width * 0.2 && x < body.right - body.width * 0.12 && y > body.top;
        if (d < near && !hidden && x - w / 2 > uEdge.value) {
          near = d;
          found = i;
          fx = x;
          fy = y;
        }
      });
    }
    if (found !== this.hovered) {
      this.hovered = found;
      this.onHover(found, fx, fy);
    }
  }
}
