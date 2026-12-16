"use client";

/**
 * The Atlas Exhibition Hall — original flagship showroom concept.
 * Six stone exhibit walls stand in a circular hall around the visitor.
 * Each wall carries the real Hero of its live demo as the exhibit screen.
 * Selecting a project pans the camera around the hall to face that exhibit;
 * neighbours stay visible at the edges so the visitor always knows where
 * they are. Architectural, calm, no floating cards, no particles.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { PROJECTS } from "./data";

const RADIUS = 9.5;
const STEP = (Math.PI * 2) / PROJECTS.length; // exhibits around the hall

function angleFor(i: number) {
  return i * STEP;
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
    return () => {
      alive = false;
    };
  }, [src]);
  return tex;
}

function Exhibit({
  index,
  img,
  active,
  onSelect,
  onOpen,
}: {
  index: number;
  img?: string;
  active: boolean;
  onSelect: (i: number) => void;
  onOpen: (i: number) => void;
}) {
  const p = PROJECTS[index];
  const tex = useTexture(img);
  const group = useRef<THREE.Group>(null);
  const glow = useRef<THREE.MeshStandardMaterial>(null);
  const a = angleFor(index);
  const pos: [number, number, number] = [Math.sin(a) * RADIUS, 0, -Math.cos(a) * RADIUS];

  useFrame((_, dt) => {
    const target = active ? 0.55 : 0.18;
    if (glow.current) {
      glow.current.emissiveIntensity = THREE.MathUtils.damp(
        glow.current.emissiveIntensity,
        target,
        4,
        dt
      );
    }
    if (group.current) {
      const s = THREE.MathUtils.damp(group.current.scale.x, active ? 1.04 : 0.96, 4, dt);
      group.current.scale.setScalar(s);
    }
  });

  const click = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (active) onOpen(index);
    else onSelect(index);
  };

  return (
    <group ref={group} position={pos} rotation={[0, a, 0]}>
      {/* stone monolith wall */}
      <mesh position={[0, 2.6, -0.35]} receiveShadow onClick={click}>
        <boxGeometry args={[7.8, 6.0, 0.5]} />
        <meshStandardMaterial color="#26262f" roughness={0.92} metalness={0.05} />
      </mesh>
      {/* champagne hairline frame */}
      <mesh position={[0, 2.75, -0.08]}>
        <boxGeometry args={[6.56, 4.26, 0.06]} />
        <meshStandardMaterial
          ref={glow}
          color="#0c0c0f"
          emissive={p.accent}
          emissiveIntensity={0.25}
          roughness={0.6}
        />
      </mesh>
      {/* the exhibit screen — real demo Hero */}
      <mesh position={[0, 2.75, -0.04]} onClick={click}>
        <planeGeometry args={[6.4, 4.0]} />
        {tex ? (
          <meshBasicMaterial map={tex} toneMapped={false} />
        ) : (
          <meshStandardMaterial color="#101014" roughness={0.8} />
        )}
      </mesh>
      {/* plinth */}
      <mesh position={[0, 0.35, 0.15]} receiveShadow>
        <boxGeometry args={[6.8, 0.7, 1.1]} />
        <meshStandardMaterial color="#1d1d23" roughness={0.85} metalness={0.08} />
      </mesh>
      {/* exhibit number plinth light strip */}
      <mesh position={[0, 0.72, 0.72]}>
        <boxGeometry args={[6.8, 0.035, 0.035]} />
        <meshStandardMaterial
          color="#0c0c0f"
          emissive={active ? "#d8b98a" : "#4a4234"}
          emissiveIntensity={active ? 1.6 : 0.5}
        />
      </mesh>
      {/* columns flanking the exhibit */}
      {[-4.6, 4.6].map((x) => (
        <mesh key={x} position={[x, 3.1, -0.5]} castShadow>
          <boxGeometry args={[0.55, 6.2, 0.55]} />
          <meshStandardMaterial color="#2e2e38" roughness={0.9} metalness={0.05} />
        </mesh>
      ))}
    </group>
  );
}

function CameraRig({ active, reduced }: { active: number; reduced: boolean }) {
  const { camera, pointer, size } = useThree();
  const yaw = useRef(0);
  const targetYaw = useRef(0);
  // shortest-path yaw toward the active exhibit
  useEffect(() => {
    const goal = -angleFor(active);
    let diff = goal - targetYaw.current;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    targetYaw.current += diff;
    if (reduced) yaw.current = targetYaw.current;
  }, [active, reduced]);

  useFrame((state, dt) => {
    yaw.current = reduced
      ? targetYaw.current
      : THREE.MathUtils.damp(yaw.current, targetYaw.current, 2.6, dt);
    const px = reduced ? 0 : pointer.x * 0.35;
    const py = reduced ? 0 : pointer.y * 0.18;
    const mobile = size.width < 640;
    camera.position.set(px * 0.6, 2.7 + py, mobile ? 3.4 : 1.6);
    const look = new THREE.Vector3(
      Math.sin(-yaw.current + px * 0.12) * 10,
      2.55 + py * 0.7,
      -Math.cos(-yaw.current + px * 0.12) * 10
    );
    camera.lookAt(look);
    void state;
  });
  return null;
}

export default function ExhibitionHall({
  active,
  images,
  onSelect,
  onOpen,
}: {
  active: number;
  images: Record<string, { img?: string; shot?: string }> | null;
  onSelect: (i: number) => void;
  onOpen: (i: number) => void;
}) {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const fn = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);

  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, moved: false };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    drag.current = null;
    if (Math.abs(dx) > 56) {
      onSelect((active + (dx < 0 ? 1 : -1) + PROJECTS.length) % PROJECTS.length);
    }
  };

  const dpr = useMemo<[number, number]>(() => [1, 1.75], []);

  return (
    <div
      className="dk-hall-canvas"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      role="img"
      aria-label="3D exhibition hall with six website exhibits"
    >
      <Canvas
        dpr={dpr}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ fov: 54, near: 0.1, far: 80, position: [0, 2.7, 1.2] }}
        onCreated={({ gl }) => {
          gl.setClearColor("#08080a");
        }}
      >
        <fog attach="fog" args={["#08080a", 16, 34]} />
        <ambientLight intensity={0.95} />
        <directionalLight position={[4, 9, 4]} intensity={1.1} color="#f3ede1" />
        <pointLight position={[0, 6.4, 0]} intensity={55} color="#d8b98a" distance={30} decay={1.8} />
        {/* hall floor — dark polished stone */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <circleGeometry args={[17, 64]} />
          <meshStandardMaterial color="#17171d" roughness={0.32} metalness={0.25} />
        </mesh>
        {/* floor inlay rings */}
        {[6.5, 10.5].map((r) => (
          <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
            <ringGeometry args={[r, r + 0.045, 96]} />
            <meshStandardMaterial color="#0c0c0f" emissive="#d8b98a" emissiveIntensity={0.35} />
          </mesh>
        ))}
        {/* ceiling light ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 6.6, 0]}>
          <torusGeometry args={[6.2, 0.035, 8, 96]} />
          <meshStandardMaterial color="#0c0c0f" emissive="#e8d5ae" emissiveIntensity={1.4} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 6.6, 0]}>
          <torusGeometry args={[11.5, 0.03, 8, 96]} />
          <meshStandardMaterial color="#0c0c0f" emissive="#d8b98a" emissiveIntensity={0.9} />
        </mesh>
        {/* hall shell — interior wall so the space reads enclosed */}
        <mesh position={[0, 3.3, 0]}>
          <cylinderGeometry args={[15.5, 15.5, 6.6, 64, 1, true]} />
          <meshStandardMaterial color="#141419" roughness={0.95} side={THREE.BackSide} />
        </mesh>
        {/* vertical light strips between exhibits */}
        {PROJECTS.map((p, i) => {
          const a = angleFor(i) + STEP / 2;
          return (
            <mesh
              key={p.id}
              position={[Math.sin(a) * 12.6, 3.1, -Math.cos(a) * 12.6]}
              rotation={[0, a, 0]}
            >
              <boxGeometry args={[0.07, 5.4, 0.07]} />
              <meshStandardMaterial color="#0c0c0f" emissive="#d8b98a" emissiveIntensity={0.85} />
            </mesh>
          );
        })}
        {PROJECTS.map((p, i) => (
          <Exhibit
            key={p.id}
            index={i}
            img={images?.[p.id]?.img ?? images?.[p.id]?.shot}
            active={i === active}
            onSelect={onSelect}
            onOpen={onOpen}
          />
        ))}
        <CameraRig active={active} reduced={reduced} />
      </Canvas>
    </div>
  );
}
