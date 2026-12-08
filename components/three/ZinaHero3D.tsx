"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { ProductModel } from "./ProductModel";
import { hasWebGL, prefersReducedMotion } from "./webgl";

/** Zina 3D hero: one floating handbag, slow auto-rotate, drag to turn. */
export default function ZinaHero3D({ dragHint }: { dragHint: string }) {
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(hasWebGL()), []);
  if (!ok) return null;
  return (
    <div className="zina-hero-3d" role="img" aria-label={`Zina 3D hero — ${dragHint}`}>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.7, 4.6], fov: 42 }}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 5, 4]} intensity={1.5} />
        <ProductModel kind="bag" color="#b88e2f" autoRotate={!prefersReducedMotion()} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={!prefersReducedMotion()} autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  );
}
