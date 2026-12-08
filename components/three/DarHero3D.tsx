"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { Group } from "three";
import { DarDishModel } from "./DarDishModel";
import { hasWebGL, prefersReducedMotion } from "./webgl";

export interface DarDish {
  name: string;
  price: number;
  section: string;
  kind: string;
}

/** Floating brass tagine — Dar's hero object. Slow auto-rotate, drag to
    turn, gentle bob. HTML headline stays over the Canvas, never in it. */
export default function DarHero3D({ dragHint }: { dragHint: string }) {
  const [ok, setOk] = useState(false);
  const groupRef = useRef<Group>(null);
  const reduced = typeof window !== "undefined" ? prefersReducedMotion() : false;
  useEffect(() => setOk(hasWebGL()), []);
  if (!ok) return null;
  return (
    <div className="dar-hero-3d" role="region" aria-label={dragHint}>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.6, 5.2], fov: 40 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 5, 4]} intensity={1.6} />
        <group ref={groupRef} position={[0, -0.3, 0]}>
          <DarDishModel kind="tagine" />
          <mesh position={[0, -0.85, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.1, 48]} />
            <meshStandardMaterial color="#000000" transparent opacity={0.35} />
          </mesh>
        </group>
        <OrbitControls enablePan={false} minDistance={3.4} maxDistance={7.5} autoRotate={!reduced} autoRotateSpeed={1.1} />
        <Bobber groupRef={groupRef} reduced={reduced} />
      </Canvas>
    </div>
  );
}

function Bobber({ groupRef, reduced }: { groupRef: React.RefObject<Group | null>; reduced: boolean }) {
  useFrame(({ clock }) => {
    if (!reduced && groupRef.current) {
      groupRef.current.position.y = -0.3 + Math.sin(clock.elapsedTime * 0.9) * 0.12;
    }
  });
  return null;
}
