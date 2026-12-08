// The Atlas hero sculpture, ported exactly from the 3D preview:
// flat-shaded gold IcosahedronGeometry(1.25,0) core, wireframe
// Icosahedron(1.85,1) at 0.35 opacity, two gold torus rings (2.25 / 2.6),
// 5 orbiting gems, 160 gold dust points, shadow disc, group offset x=1.15,
// camera 38° at z=7.2, drag with inertia + auto-rotate after 1.6s idle.
// Finishes: Gold / Ivory / Midnight recolour core, wire and rings.
// Plain three (no R3F) so the preview's render loop, DPR cap (1.5) and
// IntersectionObserver pause port 1:1. Renders nothing when WebGL is off.
"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { DragRotator } from "./dragRotator";
import { prefersReducedMotion } from "./webgl";

export type HeroFinish = "gold" | "ivory" | "midnight";

const FINISHES: Record<HeroFinish, { core: number; metalness: number; roughness: number; wire: number; ring: number }> = {
  gold: { core: 0xc9a227, metalness: 0.9, roughness: 0.28, wire: 0xc9a227, ring: 0xe8cf7a },
  ivory: { core: 0xefe9db, metalness: 0.15, roughness: 0.35, wire: 0xefe9db, ring: 0xd8d0ba },
  midnight: { core: 0x2b3350, metalness: 0.85, roughness: 0.3, wire: 0x8fa3d9, ring: 0x6f83b8 },
};

export default function PreviewHero3D({ finish, autoSpin }: { finish: HeroFinish; autoSpin: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const matsRef = useRef<{
    core: THREE.MeshStandardMaterial;
    wire: THREE.MeshBasicMaterial;
    ring: THREE.MeshStandardMaterial;
    rot: DragRotator;
  } | null>(null);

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
    camera.position.set(0, 0.4, 7.2);
    const key = new THREE.DirectionalLight(0xfff2d8, 1.15);
    key.position.set(4, 6, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x9db8ff, 0.45);
    rim.position.set(-6, 3, -4);
    scene.add(rim);
    scene.add(new THREE.AmbientLight(0xfff6e6, 0.5));

    const group = new THREE.Group();
    const coreMat = new THREE.MeshStandardMaterial({ color: 0xc9a227, metalness: 0.9, roughness: 0.28, flatShading: true });
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, 0), coreMat);
    group.add(core);
    const wireMat = new THREE.MeshBasicMaterial({ color: 0xc9a227, wireframe: true, transparent: true, opacity: 0.35 });
    const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.85, 1), wireMat);
    group.add(wire);
    const ringMat = new THREE.MeshStandardMaterial({ color: 0xe8cf7a, metalness: 1, roughness: 0.2 });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.035, 12, 90), ringMat);
    ring1.rotation.x = Math.PI / 2.4;
    group.add(ring1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.025, 12, 90), ringMat);
    ring2.rotation.x = Math.PI / 1.7;
    ring2.rotation.y = 0.5;
    group.add(ring2);

    const gemGeo = new THREE.SphereGeometry(0.09, 12, 12);
    const gemMat = new THREE.MeshStandardMaterial({ color: 0xffe9a8, metalness: 1, roughness: 0.15, emissive: 0x443300 });
    const gems: { mesh: THREE.Mesh; a: number; r: number; tilt: number }[] = [];
    for (let i = 0; i < 5; i++) {
      const gm = new THREE.Mesh(gemGeo, gemMat);
      const entry = { mesh: gm, a: (i / 5) * Math.PI * 2, r: i % 2 ? 2.6 : 2.25, tilt: i % 2 ? Math.PI / 1.7 : Math.PI / 2.4 };
      group.add(gm);
      gems.push(entry);
    }

    const pGeo = new THREE.BufferGeometry();
    const pts: number[] = [];
    for (let j = 0; j < 160; j++) {
      pts.push((Math.random() - 0.5) * 11, (Math.random() - 0.5) * 6.5, (Math.random() - 0.5) * 5 - 1);
    }
    pGeo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    const dust = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xc9a227, size: 0.045, transparent: true, opacity: 0.65 }));
    scene.add(dust);

    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(2.1, 48),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35 })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -2.35;
    scene.add(shadow);

    group.position.x = 1.15;
    scene.add(group);

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();

    const rot = new DragRotator(canvas, group, true);
    matsRef.current = { core: coreMat, wire: wireMat, ring: ringMat, rot };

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
      if (!reduced) {
        group.position.y = Math.sin(t * 0.9) * 0.16;
        wire.rotation.y -= dt * 0.18;
        wire.rotation.x += dt * 0.07;
        ring1.rotation.z += dt * 0.25;
        ring2.rotation.z -= dt * 0.18;
        dust.rotation.y += dt * 0.02;
        gems.forEach((gm) => {
          gm.a += dt * 0.5;
          gm.mesh.position.set(
            Math.cos(gm.a) * gm.r,
            Math.sin(gm.a) * gm.r * Math.cos(gm.tilt),
            Math.sin(gm.a) * gm.r * Math.sin(gm.tilt)
          );
        });
        shadow.scale.setScalar(1 - Math.sin(t * 0.9) * 0.06);
      }
      renderer.render(scene, camera);
    };
    loop();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      rot.dispose();
      renderer.dispose();
      canvas.remove();
      matsRef.current = null;
    };
    // init once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const m = matsRef.current;
    if (!m) return;
    const f = FINISHES[finish];
    m.core.color.setHex(f.core);
    m.core.metalness = f.metalness;
    m.core.roughness = f.roughness;
    m.wire.color.setHex(f.wire);
    m.ring.color.setHex(f.ring);
    m.core.needsUpdate = true;
  }, [finish]);

  useEffect(() => {
    const m = matsRef.current;
    if (m) m.rot.auto = autoSpin && !prefersReducedMotion();
  }, [autoSpin]);

  return <div ref={hostRef} className="pv-hero-canvas" aria-hidden="true" />;
}
