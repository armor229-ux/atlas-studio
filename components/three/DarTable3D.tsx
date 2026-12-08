"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { DarDishModel } from "./DarDishModel";
import { hasWebGL, prefersReducedMotion } from "./webgl";
import type { DarDish } from "./DarHero3D";

/**
 * Dar's signature 3D interaction — a dark-luxury restaurant table.
 * All 10 real dishes sit on the round table; drag to turn it, tap a
 * dish (or a chip, or an arrow key) to see it up close, with its real
 * name and price beside the table. "Reserve your table" scrolls to the
 * existing booking form — dishes are not ordered one by one.
 */
export default function DarTable3D({
  dishes,
  dragHint,
  tapHint,
  resetLabel,
  reserveLabel,
  onReserve,
}: {
  dishes: DarDish[];
  dragHint: string;
  tapHint: string;
  resetLabel: string;
  reserveLabel: string;
  onReserve: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [rotated, setRotated] = useState(false);
  const [ok, setOk] = useState(false);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const reduced = typeof window !== "undefined" ? prefersReducedMotion() : false;
  const dish = dishes[index] ?? dishes[0];

  useEffect(() => setOk(hasWebGL()), []);
  if (!ok || !dish) return null;

  const reset = () => {
    controlsRef.current?.reset();
    setRotated(false);
    setIndex(0);
  };

  return (
    <div
      className="dar-table"
      tabIndex={0}
      role="region"
      aria-label={`${dish.name} — ${dragHint}`}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") { setIndex((i) => (i - 1 + dishes.length) % dishes.length); setRotated(true); }
        if (e.key === "ArrowRight") { setIndex((i) => (i + 1) % dishes.length); setRotated(true); }
        if (e.key === "Enter") onReserve();
      }}
    >
      <div className="dar-table-canvas">
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 4.6, 6.4], fov: 42 }}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[4, 6, 4]} intensity={1.6} />
          {/* Round dark table with a gold rim */}
          <mesh position={[0, -0.35, 0]}><cylinderGeometry args={[3.1, 3.1, 0.18, 48]} /><meshStandardMaterial color="#2a2118" roughness={0.4} /></mesh>
          <mesh position={[0, -0.25, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[2.95, 3.1, 48]} /><meshStandardMaterial color="#c9a227" roughness={0.3} metalness={0.6} /></mesh>
          <mesh position={[0, -0.55, 0]}><cylinderGeometry args={[0.5, 0.7, 0.5, 24]} /><meshStandardMaterial color="#1c1712" roughness={0.5} /></mesh>
          {/* Brass tagine centrepiece */}
          <group position={[0, -0.2, 0]} scale={1.15}><DarDishModel kind="tagine" /></group>
          {/* The 10 dishes around the table */}
          {dishes.map((d, i) => {
            const a = (i / dishes.length) * Math.PI * 2;
            const x = Math.cos(a) * 2.05;
            const z = Math.sin(a) * 2.05;
            const selected = i === index;
            return (
              <group
                key={d.name}
                position={[x, -0.2, z]}
                scale={selected ? 0.72 : 0.58}
                onClick={(e) => { e.stopPropagation(); setIndex(i); setRotated(true); }}
              >
                <DarDishModel kind={d.kind} />
                {selected ? (
                  <mesh position={[0, -0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[0.6, 0.72, 32]} />
                    <meshStandardMaterial color="#c9a227" roughness={0.3} metalness={0.6} />
                  </mesh>
                ) : null}
              </group>
            );
          })}
          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            minDistance={4}
            maxDistance={10}
            maxPolarAngle={1.15}
            autoRotate={!rotated && !reduced}
            autoRotateSpeed={0.9}
            onStart={() => setRotated(true)}
          />
        </Canvas>
      </div>
      <div className="dar-table-side">
        <p className="dar-table-label">{dish.section}</p>
        <h3>{dish.name}</h3>
        <p className="dar-table-price">{dish.price.toLocaleString()} MAD</p>
        <p className="dar-table-hint">{tapHint}</p>
        <div className="dar-dish-chips" role="tablist" aria-label={dish.section}>
          {dishes.map((d, i) => (
            <button
              key={d.name}
              type="button"
              role="tab"
              aria-selected={i === index}
              className={i === index ? "active" : ""}
              onClick={() => { setIndex(i); setRotated(true); }}
            >
              {d.name}
            </button>
          ))}
        </div>
        <div className="dar-table-actions">
          <button type="button" className="btn" onClick={onReserve}>{reserveLabel}</button>
          <button type="button" className="btn ghost" onClick={reset}>{resetLabel}</button>
        </div>
        <p className="dar-table-hint">{dragHint}</p>
      </div>
    </div>
  );
}
