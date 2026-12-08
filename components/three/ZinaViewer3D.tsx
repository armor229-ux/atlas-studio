"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { ProductModel } from "./ProductModel";
import { SWATCHES, hasWebGL, prefersReducedMotion } from "./webgl";

export interface ViewerProduct {
  key: string;
  label: string;
  price: number;
}

/**
 * Zina's 3D product viewer: orbit + zoom, auto-rotate until the first drag,
 * colour swatches that recolour the 3D model and the HTML price together
 * (price never changes with colour — it comes from the demo data), reset
 * view, keyboard rotate with arrow keys, and Add to cart wired to the same
 * atlas:add-to-order event the 2D grid uses.
 */
export default function ZinaViewer3D({
  products,
  onAdd,
  dragHint,
  resetLabel,
  colourLabel,
  addLabel,
}: {
  products: ViewerProduct[];
  onAdd: (itemKey: string) => void;
  dragHint: string;
  resetLabel: string;
  colourLabel: string;
  addLabel: string;
}) {
  const [index, setIndex] = useState(0);
  const [swatch, setSwatch] = useState<string>(SWATCHES[0].hex);
  const [swatchKey, setSwatchKey] = useState<string>(SWATCHES[0].key);
  const [rotated, setRotated] = useState(false);
  const [rotationY, setRotationY] = useState(0);
  const [ok, setOk] = useState(false);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const product = products[index] ?? products[0];
  const reduced = typeof window !== "undefined" ? prefersReducedMotion() : false;

  useEffect(() => setOk(hasWebGL()), []);
  if (!ok || !product) return null;

  const reset = () => {
    controlsRef.current?.reset();
    setRotationY(0);
    setRotated(false);
  };

  return (
    <div
      className="zina-viewer"
      tabIndex={0}
      role="region"
      aria-label={`${product.label} — ${dragHint}`}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") { setRotationY((r) => r - 0.3); setRotated(true); }
        if (e.key === "ArrowRight") { setRotationY((r) => r + 0.3); setRotated(true); }
        if (e.key === "Enter") onAdd(product.key);
      }}
    >
      <div className="zina-viewer-canvas">
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.7, 4.6], fov: 42 }}>
          <ambientLight intensity={0.75} />
          <directionalLight position={[4, 5, 4]} intensity={1.5} />
          <ProductModel kind={product.key} color={swatch} autoRotate={!rotated && !reduced} rotationY={rotationY} />
          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            minDistance={2.8}
            maxDistance={7}
            autoRotate={!rotated && !reduced}
            autoRotateSpeed={1}
            onStart={() => setRotated(true)}
          />
        </Canvas>
      </div>
      <div className="zina-viewer-side">
        <div className="zina-viewer-tabs" role="tablist" aria-label={product.label}>
          {products.map((p, i) => (
            <button
              key={p.key}
              type="button"
              role="tab"
              aria-selected={i === index}
              className={i === index ? "active" : ""}
              onClick={() => { setIndex(i); setRotated(false); }}
            >
              {p.label}
            </button>
          ))}
        </div>
        <h3>{product.label}</h3>
        <p className="zina-viewer-price">{product.price.toLocaleString()} MAD</p>
        <p className="zina-viewer-hint">{dragHint}</p>
        <p className="zina-viewer-label">{colourLabel}</p>
        <div className="zina-swatches">
          {SWATCHES.map((s) => (
            <button
              key={s.key}
              type="button"
              className={`zina-swatch${swatchKey === s.key ? " active" : ""}`}
              style={{ background: s.hex }}
              aria-label={s.label}
              aria-pressed={swatchKey === s.key}
              onClick={() => { setSwatch(s.hex); setSwatchKey(s.key); }}
            />
          ))}
        </div>
        <div className="zina-viewer-actions">
          <button type="button" className="btn fur-btn" onClick={() => onAdd(product.key)}>
            {addLabel}
          </button>
          <button type="button" className="btn ghost" onClick={reset}>
            {resetLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
