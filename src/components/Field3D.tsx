"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { CAMERA, field, hubs } from "@/lib/field";

const HAZE = new THREE.Color("#aebbd0");
const HUB = new THREE.Color("#7f8ea8");
const COBALT = new THREE.Color("#2b3ff2");
const THREAD = new THREE.Color("#c3ccda");
const LINK = new THREE.Color("#7c89f7");
const MIST = new THREE.Color("#e8ecef");

export type Pointer = { x: number; y: number; inside: boolean };

type SceneProps = {
  lit: Set<number>;
  pointer: RefObject<Pointer>;
  onHover: (index: number | null, x: number, y: number) => void;
  onReady: () => void;
};

/** Values that change every frame, kept out of React state. */
const createSimulation = () => ({
  position: field.map((p) => new THREE.Vector3(p.x, p.y, p.z)),
  scale: field.map((p) => p.r),
  matrix: new THREE.Matrix4(),
  vector: new THREE.Vector3(),
  time: 0,
  started: false,
});
type Simulation = ReturnType<typeof createSimulation>;

function Scene({ lit, pointer, onHover, onReady }: SceneProps) {
  const { size, camera } = useThree();
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.InstancedMesh>(null);
  const ready = useRef(false);
  const hovered = useRef<number | null>(null);
  const aspect = size.width / size.height;

  const sim = useRef<Simulation | null>(null);

  // Matching facts leave for an arc around the head, still tied to their project.
  const targets = useMemo(() => {
    // Left to right by project, so threads do not cross the face.
    const ordered = [...lit]
      .filter((i) => field[i].fact >= 0)
      .sort((a, b) => field[hubs[field[a].project]].x - field[hubs[field[b].project]].x);
    const place = new Map(ordered.map((index, n) => [index, n]));
    return field.map((p, i) => {
      const n = place.get(i);
      if (n === undefined) return new THREE.Vector3(p.x * aspect, p.y, p.z);
      const ring = n % 2;
      const t = ordered.length === 1 ? 0.2 : n / (ordered.length - 1);
      const angle = Math.PI * (1.12 - 1.24 * t);
      const radius = 0.5 + ring * 0.13;
      return new THREE.Vector3(Math.cos(angle) * radius, 0.3 + Math.sin(angle) * radius * 0.92, 0.35);
    });
  }, [lit, aspect]);

  const lines = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const facts = field.flatMap((p, i) => (p.fact >= 0 ? [i] : []));
    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(facts.length * 6), 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(new Float32Array(facts.length * 6), 3));
    return { geometry, facts };
  }, []);

  useEffect(() => () => lines.geometry.dispose(), [lines]);

  useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;
    field.forEach((p, i) => m.setColorAt(i, lit.has(i) ? COBALT : p.fact < 0 ? HUB : HAZE));
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    const color = lines.geometry.getAttribute("color") as THREE.BufferAttribute;
    lines.facts.forEach((i, n) => {
      const c = lit.has(i) ? LINK : lit.size ? MIST : THREAD;
      color.setXYZ(n * 2, c.r, c.g, c.b);
      color.setXYZ(n * 2 + 1, c.r, c.g, c.b);
    });
    color.needsUpdate = true;
  }, [lit, lines]);

  useFrame((_, rawDelta) => {
    const m = mesh.current;
    const g = group.current;
    if (!m || !g) return;
    const s = (sim.current ??= createSimulation());
    const delta = Math.min(rawDelta, 0.05);
    s.time += delta;
    const ease = 1 - Math.exp(-delta * 5);

    const { x, y, inside } = pointer.current;
    const yaw = (inside ? x * 0.12 : 0) + Math.sin(s.time * 0.16) * 0.05;
    const pitch = (inside ? -y * 0.06 : 0) + Math.sin(s.time * 0.11) * 0.02;
    g.rotation.y += (yaw - g.rotation.y) * ease * 0.6;
    g.rotation.x += (pitch - g.rotation.x) * ease * 0.6;

    field.forEach((p, i) => {
      const pos = s.position[i];
      if (!s.started) pos.copy(targets[i]);
      else pos.lerp(targets[i], ease);
      const wanted = p.r * (lit.has(i) ? (p.fact < 0 ? 1.15 : 1.7) : lit.size ? 0.8 : 1) * (hovered.current === i ? 1.8 : 1);
      s.scale[i] += (wanted - s.scale[i]) * ease;
      s.matrix.makeScale(s.scale[i], s.scale[i], s.scale[i]).setPosition(pos);
      m.setMatrixAt(i, s.matrix);
    });
    s.started = true;
    m.instanceMatrix.needsUpdate = true;

    const ends = lines.geometry.getAttribute("position") as THREE.BufferAttribute;
    lines.facts.forEach((i, n) => {
      const a = s.position[hubs[field[i].project]];
      const b = s.position[i];
      ends.setXYZ(n * 2, a.x, a.y, a.z);
      ends.setXYZ(n * 2 + 1, b.x, b.y, b.z);
    });
    ends.needsUpdate = true;

    // Nearest dot to the pointer, measured on screen.
    let best: number | null = null;
    let bestX = 0;
    let bestY = 0;
    if (inside) {
      let near = 20;
      g.updateMatrixWorld();
      field.forEach((_, i) => {
        s.vector.copy(s.position[i]).applyMatrix4(g.matrixWorld).project(camera);
        const dx = ((s.vector.x - x) * size.width) / 2;
        const dy = ((s.vector.y - y) * size.height) / 2;
        const d = Math.hypot(dx, dy);
        if (d < near) {
          near = d;
          best = i;
          bestX = ((s.vector.x + 1) * size.width) / 2;
          bestY = ((1 - s.vector.y) * size.height) / 2;
        }
      });
    }
    if (best !== hovered.current) {
      hovered.current = best;
      onHover(best, bestX, bestY);
    }

    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });

  return (
    <group ref={group}>
      <lineSegments geometry={lines.geometry} frustumCulled={false} renderOrder={-1}>
        <lineBasicMaterial vertexColors depthWrite={false} />
      </lineSegments>
      <instancedMesh ref={mesh} args={[undefined, undefined, field.length]} frustumCulled={false}>
        <sphereGeometry args={[1, 20, 14]} />
        <meshStandardMaterial roughness={0.55} />
      </instancedMesh>
    </group>
  );
}

export default function Field3D({ active, ...scene }: SceneProps & { active: boolean }) {
  return (
    <Canvas
      aria-hidden="true"
      flat
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{
        position: [0, 0, CAMERA],
        fov: (Math.atan(1 / CAMERA) * 360) / Math.PI,
      }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={2.1} />
      <directionalLight position={[-2, 4, 5]} intensity={1.9} />
      <Scene {...scene} />
    </Canvas>
  );
}
