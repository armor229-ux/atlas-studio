// The Zina shop 3D viewer, ported exactly from the 3D preview:
// podium cylinder + gold trim + shadow disc, product holder at y=-0.15,
// wheel zoom (camera target clamped 3.4–7), zoom buttons ±0.7,
// auto-rotate toggle, bob sin(t*1.1)*0.05, candle flame flicker,
// DragRotator, DPR cap 1.5, IntersectionObserver pause.
// Colour changes recolour the flagged main materials; switching product
// rebuilds the model and resets rotation. Renders nothing when WebGL is off.
"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { DragRotator } from "./dragRotator";
import { buildProduct } from "./previewProduct";
import { prefersReducedMotion } from "./webgl";

export default function ZinaShop3D({
  productId,
  colourHex,
}: {
  productId: string;
  colourHex: number;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<{
    show: (id: string, hex: number) => void;
    setColour: (hex: number) => void;
    zoom: (dir: number) => void;
    setAuto: (on: boolean) => void;
  } | null>(null);
  const [spin, setSpin] = useState(true);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reduced = prefersReducedMotion();
    const canvas = document.createElement("canvas");
    host.appendChild(canvas);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.55, 5.4);
    const key = new THREE.DirectionalLight(0xfff2d8, 1.15);
    key.position.set(4, 6, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x9db8ff, 0.45);
    rim.position.set(-6, 3, -4);
    scene.add(rim);
    scene.add(new THREE.AmbientLight(0xfff6e6, 0.5));

    const std = (color: number, rough = 0.55, metal = 0.08) =>
      new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
    const podium = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.7, 0.22, 48), std(0x2b2519, 0.4, 0.4));
    podium.position.y = -1.28;
    scene.add(podium);
    const podiumTrim = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.025, 10, 60), std(0xc9a227, 0.25, 1));
    podiumTrim.rotation.x = Math.PI / 2;
    podiumTrim.position.y = -1.17;
    scene.add(podiumTrim);
    const floorShadow = new THREE.Mesh(
      new THREE.CircleGeometry(1.5, 48),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3 })
    );
    floorShadow.rotation.x = -Math.PI / 2;
    floorShadow.position.y = -1.14;
    scene.add(floorShadow);

    const holder = new THREE.Group();
    holder.position.y = -0.15;
    scene.add(holder);

    let current: THREE.Group | null = null;
    const rot = new DragRotator(canvas, holder, true);
    let camZ = 5.4;
    let camZT = 5.4;
    canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      camZT = Math.max(3.4, Math.min(7, camZT + e.deltaY * 0.004));
    }, { passive: false });

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();

    const clock = new THREE.Clock();
    let visible = true;
    const io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; }, { threshold: 0.02 });
    io.observe(canvas);
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      rot.tick(dt);
      if (!reduced && current) {
        current.position.y = Math.sin(t * 1.1) * 0.05;
        const fl = current.getObjectByName("flame") as THREE.Mesh | undefined;
        if (fl) {
          fl.scale.y = 1.5 + Math.sin(t * 11) * 0.14;
          fl.rotation.z = Math.sin(t * 7) * 0.08;
        }
      }
      camZ += (camZT - camZ) * 0.12;
      camera.position.z = camZ;
      renderer.render(scene, camera);
    };
    loop();
    window.addEventListener("resize", resize);

    apiRef.current = {
      show: (id: string, hex: number) => {
        if (current) holder.remove(current);
        holder.rotation.set(0, 0, 0);
        current = buildProduct(id, hex);
        holder.add(current);
      },
      setColour: (hex: number) => {
        if (!current) return;
        (current.userData.mains as THREE.Material[]).forEach((m) => {
          (m as THREE.MeshStandardMaterial).color.setHex(hex);
        });
      },
      zoom: (dir: number) => {
        camZT = Math.max(3.4, Math.min(7, camZT + dir * 0.7));
      },
      setAuto: (on: boolean) => {
        rot.auto = on && !reduced;
      },
    };
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      rot.dispose();
      renderer.dispose();
      canvas.remove();
      apiRef.current = null;
    };
    // init once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    apiRef.current?.show(productId, colourHex);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  useEffect(() => {
    apiRef.current?.setColour(colourHex);
  }, [colourHex]);

  return (
    <>
      <div ref={hostRef} className="pv-shop-canvas" aria-hidden="true" />
      <div className="viewer-tools">
        <button className="tool-btn" type="button" aria-label="Zoom in" onClick={() => apiRef.current?.zoom(-1)}>
          +
        </button>
        <button className="tool-btn" type="button" aria-label="Zoom out" onClick={() => apiRef.current?.zoom(1)}>
          −
        </button>
        <button
          className="tool-btn"
          type="button"
          aria-pressed={spin}
          aria-label="Toggle auto-rotate"
          onClick={() => {
            const next = !spin;
            setSpin(next);
            apiRef.current?.setAuto(next);
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 12a9 9 0 1 1-2.6-6.4" /><path d="M21 3v6h-6" /></svg>
        </button>
      </div>
    </>
  );
}
