"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { Group } from "three";
import { hasWebGL, prefersReducedMotion } from "./webgl";

/** Floating Atlas mark: a gold octahedron core with two orbit rings and
    dust particles. One directional + one ambient light, no shadows. */
function AtlasMark({ finish }: { finish: string }) {
  const core = useRef<Group>(null);
  const rings = useRef<Group>(null);
  const reduced = prefersReducedMotion();
  useFrame((_, delta) => {
    if (reduced) return;
    if (core.current) {
      core.current.rotation.y += delta * 0.3;
      core.current.position.y = Math.sin(Date.now() / 900) * 0.08;
    }
    if (rings.current) rings.current.rotation.z += delta * 0.15;
  });
  return (
    <group>
      <group ref={core}>
        <mesh>
          <octahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial color={finish} roughness={0.22} metalness={0.75} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <octahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial color="#ffffff" roughness={0.3} metalness={0.2} />
        </mesh>
      </group>
      <group ref={rings} rotation={[Math.PI / 3, 0.4, 0]}>
        <mesh>
          <torusGeometry args={[1.9, 0.035, 12, 80]} />
          <meshStandardMaterial color="#b88e2f" roughness={0.3} metalness={0.7} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.25, 0.02, 12, 80]} />
          <meshStandardMaterial color="#d9d9d9" roughness={0.4} metalness={0.5} />
        </mesh>
      </group>
      {Array.from({ length: 40 }).map((_, i) => {
        const a = (i / 40) * Math.PI * 2;
        const r = 2.6 + (i % 5) * 0.35;
        return (
          <mesh key={i} position={[Math.cos(a) * r, Math.sin(a * 2.3) * 1.1, Math.sin(a) * r]}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshStandardMaterial color="#b88e2f" roughness={0.4} />
          </mesh>
        );
      })}
    </group>
  );
}

const FINISHES: Record<string, string> = {
  gold: "#b88e2f",
  ivory: "#f5f2ec",
  midnight: "#23233a",
};

export default function AtlasHero3D({ finish = "gold" }: { finish?: string }) {
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(hasWebGL()), []);
  if (!ok) return null;
  return (
    <div className="atlas-3d-canvas" role="img" aria-label="Atlas Studio 3D mark — drag to rotate">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.6, 5.2], fov: 42 }} frameloop="always">
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 5, 4]} intensity={1.4} />
        <AtlasMark finish={FINISHES[finish] ?? FINISHES.gold} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!prefersReducedMotion()}
          autoRotateSpeed={0.8}
        />
      </Canvas>
    </div>
  );
}
