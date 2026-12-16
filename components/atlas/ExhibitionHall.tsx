"use client";

/**
 * The Atlas Exhibition Hall — dark hall, Cyclorama mechanism.
 * Original implementation: on first scroll into Selected Work the camera
 * spirals down once from overhead to eye level; six exhibit plates stand
 * on a curved, multi-tier stone wall so neighbours stay visible at rest;
 * the active plate spring-lifts toward the visitor inside a champagne /
 * accent halo. Each plate carries the real Hero of its live demo.
 * Click active = open live modal, click neighbour = select it.
 * Reduced motion: camera starts settled, no descent, no parallax.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { PROJECTS } from "./data";

const RADIUS = 11.5;
const STEP = THREE.MathUtils.degToRad(36);
const DESCENT_MS = 2400;

function angleFor(i: number) {
  return (i - (PROJECTS.length - 1) / 2) * STEP;
}

function useTexture(src?: string) {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  useEffect(() => {
    if (!src || src.startsWith("data:image/gif")) return;
    let alive = true;
    const loader = new THREE.TextureLoader();
    loader.load(src, (t) => {
      if (!alive) return;
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      setTex(t);
    });
    return () => { alive = false; };
  }, [src]);
  return tex;
}

function makeHaloTexture() {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 10, 128, 128, 128);
  grad.addColorStop(0, "rgba(255,255,255,0.9)");
  grad.addColorStop(0.55, "rgba(255,255,255,0.35)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function Exhibit({ index, img, active, onSelect, onOpen, suppressClick, haloTex }: {
  index: number; img?: string; active: boolean;
  onSelect: (i: number) => void; onOpen: (i: number) => void;
  suppressClick: React.MutableRefObject<number>;
  haloTex: THREE.Texture;
}) {
  const p = PROJECTS[index];
  const tex = useTexture(img);
  const group = useRef<THREE.Group>(null);
  const glow = useRef<THREE.MeshStandardMaterial>(null);
  const halo = useRef<THREE.MeshBasicMaterial>(null);
  const haloAccent = useRef<THREE.MeshBasicMaterial>(null);
  const lift = useRef(0);
  const liftVel = useRef(0);
  const a = angleFor(index);
  const base: [number, number, number] = [Math.sin(a) * RADIUS, 0, -Math.cos(a) * RADIUS];

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const target = active ? 1 : 0;
    const force = (target - lift.current) * 72 - liftVel.current * 13.5;
    liftVel.current += force * dt;
    lift.current += liftVel.current * dt;
    const l = lift.current;
    if (group.current) {
      const inward = l * 0.95;
      group.current.position.set(base[0] - Math.sin(a) * inward, l * 0.22, base[2] + Math.cos(a) * inward);
      group.current.scale.setScalar(0.97 + l * 0.055);
    }
    if (glow.current) glow.current.emissiveIntensity = THREE.MathUtils.damp(glow.current.emissiveIntensity, active ? 0.85 : 0.16, 4, dt);
    if (halo.current) halo.current.opacity = THREE.MathUtils.damp(halo.current.opacity, active ? 0.5 : 0, 3.5, dt);
    if (haloAccent.current) haloAccent.current.opacity = THREE.MathUtils.damp(haloAccent.current.opacity, active ? 0.45 : 0, 3.5, dt);
  });

  const click = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (Date.now() - suppressClick.current < 350) return;
    if (active) onOpen(index); else onSelect(index);
  };

  return (
    <group ref={group} position={base} rotation={[0, -a, 0]}>
      <mesh position={[0, 2.85, -0.62]}>
        <planeGeometry args={[8.9, 6.1]} />
        <meshBasicMaterial ref={halo} map={haloTex} color="#d8b98a" transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, 2.85, -0.58]}>
        <planeGeometry args={[7.9, 5.2]} />
        <meshBasicMaterial ref={haloAccent} map={haloTex} color={p.accent} transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, 2.75, -0.35]} receiveShadow onClick={click}>
        <boxGeometry args={[7.7, 5.7, 0.5]} />
        <meshStandardMaterial color="#26262f" roughness={0.92} metalness={0.05} />
      </mesh>
      <mesh position={[0, 2.9, -0.08]}>
        <boxGeometry args={[7.06, 4.56, 0.06]} />
        <meshStandardMaterial ref={glow} color="#0c0c0f" emissive={p.accent} emissiveIntensity={0.2} roughness={0.6} />
      </mesh>
      <mesh position={[0, 2.9, -0.04]} onClick={click}>
        <planeGeometry args={[6.9, 4.3]} />
        {tex ? <meshBasicMaterial map={tex} toneMapped={false} /> : <meshStandardMaterial color="#101014" roughness={0.8} />}
      </mesh>
      {[{ y: 0.16, w: 7.5, d: 1.5 }, { y: 0.42, w: 7.1, d: 1.15 }, { y: 0.66, w: 6.8, d: 0.85 }].map((s, i) => (
        <mesh key={i} position={[0, s.y, 0.28 - i * 0.12]} receiveShadow>
          <boxGeometry args={[s.w, 0.32, s.d]} />
          <meshStandardMaterial color={i === 1 ? "#22222a" : "#1d1d23"} roughness={0.85} metalness={0.08} />
        </mesh>
      ))}
      <mesh position={[0, 0.84, 0.62]}>
        <boxGeometry args={[6.8, 0.035, 0.035]} />
        <meshStandardMaterial color="#0c0c0f" emissive={active ? "#d8b98a" : "#4a4234"} emissiveIntensity={active ? 1.8 : 0.5} />
      </mesh>
    </group>
  );
}

function TierWall() {
  const tiers = [
    { y: 1.05, h: 2.1, r: 13.4, color: "#1a1a20" },
    { y: 3.25, h: 2.3, r: 13.75, color: "#202028" },
    { y: 5.55, h: 2.3, r: 14.1, color: "#18181e" },
  ];
  const arc = STEP * PROJECTS.length + 0.55;
  return (
    <group>
      {tiers.map((t, i) => (
        <group key={i}>
          <mesh position={[0, t.y, 0]} rotation={[0, Math.PI, 0]}>
            <cylinderGeometry args={[t.r, t.r, t.h, 72, 1, true, -arc / 2, arc]} />
            <meshStandardMaterial color={t.color} roughness={0.95} metalness={0.04} side={THREE.BackSide} />
          </mesh>
          <mesh position={[0, t.y + t.h / 2, 0]} rotation={[0, Math.PI, 0]}>
            <cylinderGeometry args={[t.r - 0.02, t.r - 0.02, 0.035, 72, 1, true, -arc / 2, arc]} />
            <meshStandardMaterial color="#0c0c0f" emissive="#d8b98a" emissiveIntensity={0.55} side={THREE.BackSide} />
          </mesh>
        </group>
      ))}
      {PROJECTS.map((p, i) => {
        const a = angleFor(i) + STEP / 2;
        return (
          <mesh key={p.id} position={[Math.sin(a) * 13.15, 3.3, -Math.cos(a) * 13.15]} rotation={[0, a, 0]}>
            <boxGeometry args={[0.07, 6.2, 0.07]} />
            <meshStandardMaterial color="#0c0c0f" emissive="#d8b98a" emissiveIntensity={0.8} />
          </mesh>
        );
      })}
    </group>
  );
}

function CameraRig({ active, reduced, descent }: {
  active: number; reduced: boolean; descent: React.MutableRefObject<number>;
}) {
  const { camera, pointer, size } = useThree();
  const angle = useRef(angleFor(0) * 0.82);
  const lookVec = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    const p = reduced ? 1 : descent.current;
    const goal = angleFor(active) * (size.width < 640 ? 0.92 : 0.82);
    angle.current = reduced ? goal : THREE.MathUtils.damp(angle.current, goal, 2.7, dt);
    const view = angle.current + (1 - p) * 1.15;
    const aspect = size.width / Math.max(size.height, 1);
    const mobile = size.width < 640;
    const tablet = !mobile && size.width < 1024;
    const back = mobile ? 5.4 : tablet ? 4.2 : 2.5;
    const backNow = THREE.MathUtils.lerp(-1.5, back, p);
    const height = THREE.MathUtils.lerp(11.5, 2.85, p);
    const px = reduced ? 0 : pointer.x * 0.32 * p;
    const py = reduced ? 0 : pointer.y * 0.16 * p;
    camera.position.set(-Math.sin(view) * backNow + px * 0.5, height + py, Math.cos(view) * backNow);
    lookVec.set(Math.sin(view + px * 0.1) * RADIUS, THREE.MathUtils.lerp(0.9, 2.75, p) + py * 0.6, -Math.cos(view + px * 0.1) * RADIUS);
    camera.lookAt(lookVec);
    const persp = camera as THREE.PerspectiveCamera;
    const fov = mobile ? 70 : aspect < 1.15 ? 62 : 56;
    if (Math.abs(persp.fov - fov) > 0.1) { persp.fov = fov; persp.updateProjectionMatrix(); }
  });
  return null;
}

export default function ExhibitionHall({ active, images, onSelect, onOpen, label, rtl }: {
  active: number;
  images: Record<string, { img?: string; shot?: string }> | null;
  onSelect: (i: number) => void;
  onOpen: (i: number) => void;
  label?: string;
  rtl?: boolean;
}) {
  const [reduced, setReduced] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const descent = useRef(0);
  const descended = useRef(false);
  const suppressClick = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const fn = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || descended.current) return;
    if (reduced) {
      descent.current = 1; descended.current = true;
      el.dataset.phase = "settled"; el.style.setProperty("--cyc", "1");
      return;
    }
    el.dataset.phase = "waiting"; el.style.setProperty("--cyc", "0");
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting) || descended.current) return;
      descended.current = true; io.disconnect();
      el.dataset.phase = "descending";
      const t0 = performance.now();
      const tick = (now: number) => {
        const raw = Math.min((now - t0) / DESCENT_MS, 1);
        const eased = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
        descent.current = eased;
        el.style.setProperty("--cyc", eased.toFixed(3));
        if (raw < 1) raf = requestAnimationFrame(tick);
        else el.dataset.phase = "settled";
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.18 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [reduced]);

  const drag = useRef<{ x: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => { drag.current = { x: e.clientX }; };
  const onPointerUp = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    drag.current = null;
    if (Math.abs(dx) > 56) {
      suppressClick.current = Date.now();
      const dir = dx < 0 ? 1 : -1;
      onSelect((active + (rtl ? -dir : dir) + PROJECTS.length) % PROJECTS.length);
    }
  };

  const haloTex = useMemo(() => makeHaloTexture(), []);
  const dpr = useMemo<[number, number]>(() => [1, typeof window !== "undefined" && window.innerWidth < 820 ? 1.5 : 1.75], []);

  return (
    <div ref={wrapRef} className="dk-hall-canvas" onPointerDown={onPointerDown} onPointerUp={onPointerUp}
      role="img" aria-label={label ?? "3D exhibition hall with six website exhibits"}>
      <Canvas dpr={dpr} gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ fov: 56, near: 0.1, far: 90, position: [0, 11.5, -1.5] }}
        onCreated={({ gl }) => { gl.setClearColor("#08080a"); }}>
        <fog attach="fog" args={["#08080a", 20, 42]} />
        <ambientLight intensity={0.95} />
        <directionalLight position={[4, 9, 4]} intensity={1.1} color="#f3ede1" />
        <pointLight position={[0, 6.4, 0]} intensity={55} color="#d8b98a" distance={32} decay={1.8} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <circleGeometry args={[19, 64]} />
          <meshStandardMaterial color="#17171d" roughness={0.32} metalness={0.25} />
        </mesh>
        {[6.5, 10.5].map((r) => (
          <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
            <ringGeometry args={[r, r + 0.045, 96]} />
            <meshStandardMaterial color="#0c0c0f" emissive="#d8b98a" emissiveIntensity={0.35} />
          </mesh>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 7.4, 0]}>
          <torusGeometry args={[6.2, 0.035, 8, 96]} />
          <meshStandardMaterial color="#0c0c0f" emissive="#e8d5ae" emissiveIntensity={1.4} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 7.4, 0]}>
          <torusGeometry args={[11.5, 0.03, 8, 96]} />
          <meshStandardMaterial color="#0c0c0f" emissive="#d8b98a" emissiveIntensity={0.9} />
        </mesh>
        <mesh position={[0, 3.7, 0]}>
          <cylinderGeometry args={[17, 17, 7.4, 64, 1, true]} />
          <meshStandardMaterial color="#111116" roughness={0.95} side={THREE.BackSide} />
        </mesh>
        <TierWall />
        {PROJECTS.map((p, i) => (
          <Exhibit key={p.id} index={i} img={images?.[p.id]?.img ?? images?.[p.id]?.shot}
            active={i === active} onSelect={onSelect} onOpen={onOpen} suppressClick={suppressClick} haloTex={haloTex} />
        ))}
        <CameraRig active={active} reduced={reduced} descent={descent} />
      </Canvas>
    </div>
  );
}
