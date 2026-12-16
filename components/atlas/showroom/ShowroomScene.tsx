"use client";

/**
 * SIX ROOMS, ONE PROCESSION — flagship 3D exhibition for Atlas Studio.
 *
 * Concept: the visitor walks a night procession through six distinct
 * architectural rooms in one hall. Each project owns its bay: Maison
 * Table gets a dining arch, Amara a café canopy, Forma a stepped
 * façade, Azur a sea horizon, Bun Club stacked sign slabs, Fresh
 * Press a sun-ray screen — each with a small procedural object of the
 * business itself (cloche, cup, house, wave, burger, orange) on a
 * plinth. Real screenshots only; nothing invented. Cheap geometry,
 * one reflector floor (desktop tier), three lights, one tiny sheen
 * shader, restrained dust. Lazy, DPR-capped, pauses off-screen;
 * parent keeps the full 2D fallback.
 */

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshReflectorMaterial } from "@react-three/drei";
import * as THREE from "three";
import { PROJECTS } from "../data";
import type { ProjectImages } from "../lazyImages";

export const SPACING = 8.2;
const SCREEN_W = 5.4;
const SCREEN_H = SCREEN_W * (10 / 16);
const CENTER_Y = 3.0;

/* Per-room camera framing: distance/height offsets so each room is
   composed, not stamped from one template. */
const FRAMING = [
  { d: 0, h: 0.95 },
  { d: -0.5, h: 1.2 },
  { d: 0.4, h: 1.35 },
  { d: -0.3, h: 0.8 },
  { d: -0.6, h: 1.1 },
  { d: 0.2, h: 1.0 },
];

type SceneProps = {
  active: number;
  images: ProjectImages | null;
  entered: boolean;
  quality: "high" | "low";
  dragRef: React.MutableRefObject<number>;
  rtl: boolean;
  onSelect: (i: number) => void;
  onOpen: (i: number) => void;
};

const STONE = "#2b2836";
const STONE_DARK = "#191722";
const BRASS = "#c9a45c";

/* ------------------------------------------------------------------ */
/* Distinct architectural backdrop per room                            */
/* ------------------------------------------------------------------ */
function BayArchitecture({ index, accent, active }: { index: number; accent: string; active: boolean }) {
  const group = useRef<THREE.Group>(null);
  const mats = useRef<(THREE.MeshBasicMaterial | THREE.MeshStandardMaterial)[]>([]);
  useFrame((_, delta) => {
    if (group.current) {
      const s = THREE.MathUtils.damp(group.current.scale.x, active ? 1.14 : 0.96, 2.4, delta);
      group.current.scale.set(s, s, 1);
      group.current.position.z = THREE.MathUtils.damp(group.current.position.z, active ? -0.55 : -1.35, 2.4, delta);
    }
  });
  const glow = (o: number) => (
    <meshBasicMaterial color={accent} transparent opacity={active ? o : o * 0.35} toneMapped={false} depthWrite={false} blending={THREE.AdditiveBlending} />
  );
  const stone = <meshStandardMaterial color={STONE} roughness={0.78} metalness={0.22} />;
  const brass = <meshBasicMaterial color={BRASS} transparent opacity={active ? 0.95 : 0.4} toneMapped={false} />;

  return (
    <group ref={group} position={[0, 0, -1.7]}>
      {/* accent wash on the back wall — the room's own light */}
      <mesh position={[0, 3.6, -1.55]}>
        <planeGeometry args={[7.6, 7.4]} />
        {glow(0.16)}
      </mesh>
      {index === 0 && (
        <>
          {/* Maison Table — dining arch */}
          <mesh position={[0, 3.1, 0]}>
            <torusGeometry args={[3.55, 0.17, 12, 48, Math.PI]} />
            {stone}
          </mesh>
          {[-3.55, 3.55].map((x) => (
            <mesh key={x} position={[x, 1.55, 0]}>
              <boxGeometry args={[0.34, 3.1, 0.34]} />
              {stone}
            </mesh>
          ))}
          <mesh position={[0, 6.72, 0.05]}>
            <boxGeometry args={[0.09, 0.5, 0.09]} />
            {brass}
          </mesh>
          <mesh position={[0, 6.35, 0.05]}>
            <sphereGeometry args={[0.17, 20, 16]} />
            <meshBasicMaterial color="#f3d9a4" toneMapped={false} />
          </mesh>
        </>
      )}
      {index === 1 && (
        <>
          {/* Amara Café — angled canopy slats */}
          {[-2.7, -1.8, -0.9, 0, 0.9, 1.8, 2.7].map((x, i) => (
            <mesh key={x} position={[x, 6.15 - Math.abs(i - 3) * 0.12, 0.35]} rotation={[0.5, 0, 0]}>
              <boxGeometry args={[0.62, 0.07, 2.5]} />
              <meshStandardMaterial color={i % 2 ? "#4a3826" : "#5d4630"} roughness={0.8} metalness={0.1} />
            </mesh>
          ))}
          {[-3.3, 3.3].map((x) => (
            <mesh key={x} position={[x, 3, -0.2]}>
              <cylinderGeometry args={[0.09, 0.09, 6, 12]} />
              {stone}
            </mesh>
          ))}
          <mesh position={[0, 5.55, 0.9]}>
            <boxGeometry args={[6.4, 0.045, 0.045]} />
            {brass}
          </mesh>
        </>
      )}
      {index === 2 && (
        <>
          {/* Forma Estates — stepped façade frames */}
          {[0, 1, 2].map((i) => (
            <group key={i} position={[(i - 1) * 0.55, 3.35 + i * 0.28, -i * 0.42]}>
              {[
                [0, 2.55, 6.9 - i * 0.7, 0.14],
                [0, -2.55, 6.9 - i * 0.7, 0.14],
                [-(6.9 - i * 0.7) / 2, 0, 0.14, 5.2],
                [(6.9 - i * 0.7) / 2, 0, 0.14, 5.2],
              ].map(([x, y, w, h], j) => (
                <mesh key={j} position={[x, y, 0]}>
                  <boxGeometry args={[w, h, 0.16]} />
                  <meshStandardMaterial color={i === 0 ? "#3d4658" : STONE} roughness={0.65} metalness={0.35} />
                </mesh>
              ))}
            </group>
          ))}
        </>
      )}
      {index === 3 && (
        <>
          {/* Azur Hotel — sea horizon + sun disc */}
          <mesh position={[2.35, 5.35, -0.7]}>
            <circleGeometry args={[1.05, 40]} />
            {glow(0.5)}
          </mesh>
          <mesh position={[2.35, 5.35, -0.65]}>
            <ringGeometry args={[1.12, 1.2, 40]} />
            {brass}
          </mesh>
          {[0, 1, 2, 3].map((i) => (
            <mesh key={i} position={[0, 0.95 + i * 0.34, -0.5 + i * 0.12]}>
              <boxGeometry args={[7.3 - i * 0.7, 0.05, 0.05]} />
              <meshBasicMaterial color="#7fc4d8" transparent opacity={active ? 0.75 - i * 0.14 : 0.25} toneMapped={false} />
            </mesh>
          ))}
          {[-3.45, 3.45].map((x) => (
            <mesh key={x} position={[x, 3.2, 0]}>
              <boxGeometry args={[0.26, 6.4, 0.26]} />
              {stone}
            </mesh>
          ))}
        </>
      )}
      {index === 4 && (
        <>
          {/* Bun Club — stacked sign slabs, bold diagonal */}
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[(i - 1) * 0.5, 5.9 - i * 0.62, -0.3 - i * 0.25]} rotation={[0, 0, -0.045 * (i + 1)]}>
              <boxGeometry args={[7.1 - i * 0.8, 0.42, 0.22]} />
              <meshStandardMaterial color={i === 1 ? "#8a3a14" : STONE} roughness={0.6} metalness={0.3} />
            </mesh>
          ))}
          {[-3.2, 3.2].map((x) => (
            <mesh key={x} position={[x, 2.6, -0.2]} rotation={[0, 0, x < 0 ? 0.05 : -0.05]}>
              <boxGeometry args={[0.4, 5.2, 0.4]} />
              {stone}
            </mesh>
          ))}
          <mesh position={[0, 4.55, 0.15]}>
            <boxGeometry args={[6.2, 0.05, 0.05]} />
            {brass}
          </mesh>
        </>
      )}
      {index === 5 && (
        <>
          {/* Fresh Press — sun-ray screen */}
          {Array.from({ length: 13 }, (_, i) => {
            const a = (i / 12) * Math.PI;
            return (
              <mesh
                key={i}
                position={[Math.cos(a) * 3.35, 2.5 + Math.sin(a) * 3.35, -0.55]}
                rotation={[0, 0, a - Math.PI / 2]}
              >
                <boxGeometry args={[0.09, 1.15, 0.09]} />
                <meshBasicMaterial color="#e8a100" transparent opacity={active ? 0.85 : 0.3} toneMapped={false} />
              </mesh>
            );
          })}
          <mesh position={[0, 2.5, -0.7]}>
            <circleGeometry args={[2.85, 40]} />
            {glow(0.13)}
          </mesh>
        </>
      )}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* The business object on its plinth — procedural, distinct per room  */
/* ------------------------------------------------------------------ */
function Prop({ index, accent, active, hovered }: { index: number; accent: string; active: boolean; hovered: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, active ? Math.sin(t * 0.45) * 0.55 : 0.3, 2, delta);
    g.position.y = 1.3 + Math.sin(t * 1.1 + index * 2) * (active ? 0.045 : 0.015);
    const s = THREE.MathUtils.damp(g.scale.x, hovered ? 1.3 : active ? 1.22 : 1.02, 4, delta);
    g.scale.setScalar(s);
  });
  const ivory = <meshStandardMaterial color="#efe6d4" roughness={0.35} metalness={0.08} />;
  const acc = <meshStandardMaterial color={accent} roughness={0.45} metalness={0.25} />;
  const brassM = <meshStandardMaterial color={BRASS} roughness={0.3} metalness={0.9} />;

  return (
    <group position={[-2.9, 0, 1.45]}>
      {/* plinth */}
      <mesh position={[0, 0.58, 0]}>
        <cylinderGeometry args={[0.52, 0.64, 1.16, 24]} />
        <meshStandardMaterial color={STONE_DARK} roughness={0.6} metalness={0.35} />
      </mesh>
      <mesh position={[0, 1.18, 0]}>
        <cylinderGeometry args={[0.56, 0.56, 0.05, 24]} />
        {brassM}
      </mesh>
      <group ref={group} position={[0, 1.3, 0]}>
        {index === 0 && (
          <>
            {/* cloche */}
            <mesh position={[0, 0.06, 0]}><cylinderGeometry args={[0.46, 0.5, 0.07, 28]} />{brassM}</mesh>
            <mesh position={[0, 0.1, 0]}><sphereGeometry args={[0.4, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#d9b878" roughness={0.22} metalness={0.95} /></mesh>
            <mesh position={[0, 0.54, 0]}><sphereGeometry args={[0.07, 16, 12]} />{acc}</mesh>
          </>
        )}
        {index === 1 && (
          <>
            {/* coffee cup */}
            <mesh position={[0, 0.22, 0]}><cylinderGeometry args={[0.34, 0.26, 0.44, 28]} />{ivory}</mesh>
            <mesh position={[0, 0.45, 0]}><cylinderGeometry args={[0.31, 0.31, 0.03, 28]} /><meshStandardMaterial color="#3a2415" roughness={0.25} /></mesh>
            <mesh position={[0.4, 0.24, 0]} rotation={[0, 0, -0.4]}><torusGeometry args={[0.16, 0.045, 10, 24, Math.PI]} />{ivory}</mesh>
            <mesh position={[0, 0.02, 0]}><cylinderGeometry args={[0.48, 0.4, 0.04, 28]} />{acc}</mesh>
          </>
        )}
        {index === 2 && (
          <>
            {/* house */}
            <mesh position={[0, 0.26, 0]}><boxGeometry args={[0.68, 0.52, 0.58]} />{ivory}</mesh>
            <mesh position={[0, 0.68, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.56, 0.36, 4]} />{acc}</mesh>
            <mesh position={[0, 0.2, 0.3]}><boxGeometry args={[0.16, 0.34, 0.03]} /><meshStandardMaterial color="#2f5d8a" roughness={0.4} /></mesh>
            <mesh position={[0.2, 0.36, 0.3]}><boxGeometry args={[0.14, 0.14, 0.03]} /><meshBasicMaterial color="#f3d9a4" toneMapped={false} /></mesh>
          </>
        )}
        {index === 3 && (
          <>
            {/* wave */}
            {[0, 1, 2].map((i) => (
              <mesh key={i} position={[0, 0.14 + i * 0.2, -i * 0.1]} rotation={[Math.PI / 2.4, 0, 0]}>
                <torusGeometry args={[0.42 - i * 0.07, 0.075, 12, 32, Math.PI * 1.25]} />
                <meshStandardMaterial color={i === 1 ? "#7fc4d8" : accent} roughness={0.3} metalness={0.2} />
              </mesh>
            ))}
            <mesh position={[0.34, 0.72, -0.15]}><sphereGeometry args={[0.13, 18, 14]} /><meshBasicMaterial color="#f3d9a4" toneMapped={false} /></mesh>
          </>
        )}
        {index === 4 && (
          <>
            {/* burger */}
            <mesh position={[0, 0.08, 0]}><cylinderGeometry args={[0.44, 0.4, 0.14, 28]} /><meshStandardMaterial color="#d99a4e" roughness={0.7} /></mesh>
            <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.46, 0.46, 0.09, 28]} /><meshStandardMaterial color="#5a3420" roughness={0.85} /></mesh>
            <mesh position={[0, 0.28, 0]} rotation={[0, 0.4, 0]}><boxGeometry args={[0.78, 0.035, 0.78]} /><meshStandardMaterial color="#e8a100" roughness={0.5} /></mesh>
            <mesh position={[0, 0.36, 0]}><sphereGeometry args={[0.44, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#e2a558" roughness={0.65} /></mesh>
          </>
        )}
        {index === 5 && (
          <>
            {/* orange */}
            <mesh position={[0, 0.36, 0]}><sphereGeometry args={[0.38, 28, 22]} /><meshStandardMaterial color="#f08c00" roughness={0.55} /></mesh>
            <mesh position={[0, 0.76, 0]} rotation={[0, 0, 0.5]}><cylinderGeometry args={[0.03, 0.045, 0.18, 10]} /><meshStandardMaterial color="#4a6b2a" roughness={0.8} /></mesh>
            <mesh position={[0.16, 0.8, 0]} rotation={[0, 0, -0.7]}><sphereGeometry args={[0.16, 16, 10]} /><meshStandardMaterial color="#5d8a35" roughness={0.7} /></mesh>
            <mesh position={[0, 0.03, 0]}><cylinderGeometry args={[0.5, 0.42, 0.05, 28]} />{ivory}</mesh>
          </>
        )}
      </group>
    </group>
  );
}

/* Glass sheen sweeping the active screen — one tiny shader */
function Sheen({ active }: { active: boolean }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uStrength: { value: 0 } }),
    []
  );
  useFrame((state, delta) => {
    if (!mat.current) return;
    mat.current.uniforms.uTime.value = state.clock.elapsedTime;
    mat.current.uniforms.uStrength.value = THREE.MathUtils.damp(
      mat.current.uniforms.uStrength.value,
      active ? 1 : 0,
      2.5,
      delta
    );
  });
  return (
    <mesh position={[0, CENTER_Y, 0.065]}>
      <planeGeometry args={[SCREEN_W, SCREEN_H]} />
      <shaderMaterial
        ref={mat}
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`}
        fragmentShader={`
          varying vec2 vUv; uniform float uTime; uniform float uStrength;
          void main(){
            float band = smoothstep(0.28, 0.0, abs(vUv.x + vUv.y * 0.35 - fract(uTime * 0.07) * 1.7 + 0.15));
            float edge = smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
            gl_FragColor = vec4(vec3(1.0, 0.94, 0.82), band * edge * 0.13 * uStrength);
          }`}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* One exhibit room                                                    */
/* ------------------------------------------------------------------ */
function Exhibit({
  index, active, activeIndex, hovered, setHovered, texture, accent, onSelect, onOpen,
}: {
  index: number;
  active: boolean;
  activeIndex: number;
  hovered: boolean;
  setHovered: (i: number | null) => void;
  texture: THREE.Texture | null;
  accent: string;
  onSelect: (i: number) => void;
  onOpen: (i: number) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const screenMat = useRef<THREE.MeshBasicMaterial>(null);
  const glowMat = useRef<THREE.MeshBasicMaterial>(null);
  const trimMat = useRef<THREE.MeshStandardMaterial>(null);
  const x = index * SPACING;
  const accentColor = useMemo(() => new THREE.Color(accent), [accent]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const g = group.current;
    if (g) {
      const targetZ = active ? 0.7 : 0;
      g.position.z = THREE.MathUtils.damp(g.position.z, targetZ, 2.2, delta);
      g.position.y = THREE.MathUtils.damp(g.position.y, Math.sin(t * 0.5 + index * 1.7) * 0.02, 2, delta);
      // Neighbours angle toward the procession path — spatial, not flat.
      const targetRot = THREE.MathUtils.clamp((activeIndex - index) * 0.16, -0.34, 0.34);
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, active ? state.pointer.x * 0.045 : targetRot, 2.4, delta);
    }
    if (screenMat.current) {
      const b = active ? 1 : hovered ? 0.85 : 0.52;
      const v = THREE.MathUtils.damp(screenMat.current.color.r, b, 3.2, delta);
      screenMat.current.color.setRGB(v, v, v);
    }
    if (glowMat.current) {
      glowMat.current.opacity = THREE.MathUtils.damp(glowMat.current.opacity, active ? 0.16 : hovered ? 0.09 : 0.025, 3, delta);
    }
    if (trimMat.current) {
      trimMat.current.emissiveIntensity = THREE.MathUtils.damp(trimMat.current.emissiveIntensity, active ? 1.5 : hovered ? 0.85 : 0.4, 3, delta);
    }
  });

  return (
    <group ref={group} position={[x, 0, 0]}>
      <BayArchitecture index={index} accent={accent} active={active} />
      <mesh position={[0, CENTER_Y, -0.95]}>
        <planeGeometry args={[SCREEN_W * 2.0, SCREEN_H * 2.5]} />
        <meshBasicMaterial ref={glowMat} color={accentColor} transparent opacity={0.05} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
      {/* stone monolith — lighter stone so the architecture reads */}
      <mesh position={[0, CENTER_Y, -0.34]}>
        <boxGeometry args={[SCREEN_W + 0.72, SCREEN_H + 1.18, 0.55]} />
        <meshStandardMaterial color={STONE} roughness={0.74} metalness={0.24} />
      </mesh>
      <mesh position={[0, CENTER_Y, -0.02]}>
        <boxGeometry args={[SCREEN_W + 0.32, SCREEN_H + 0.32, 0.1]} />
        <meshStandardMaterial color="#100e16" roughness={0.55} metalness={0.35} />
      </mesh>
      {/* angled side fins */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (SCREEN_W / 2 + 0.72), CENTER_Y, -0.25]} rotation={[0, s * -0.5, 0]}>
          <boxGeometry args={[0.14, SCREEN_H + 1.7, 1.15]} />
          <meshStandardMaterial color="#37334a" roughness={0.65} metalness={0.4} />
        </mesh>
      ))}
      <mesh
        position={[0, CENTER_Y, 0.045]}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(index); document.body.style.cursor = "pointer"; }}
        onPointerOut={() => { setHovered(null); document.body.style.cursor = ""; }}
        onClick={(e) => { e.stopPropagation(); if (active) onOpen(index); else onSelect(index); }}
      >
        <planeGeometry args={[SCREEN_W, SCREEN_H]} />
        {texture ? (
          <meshBasicMaterial key={texture.uuid} ref={screenMat} map={texture} toneMapped={false} />
        ) : (
          <meshBasicMaterial ref={screenMat} color="#1e1c28" toneMapped={false} />
        )}
      </mesh>
      <Sheen active={active} />
      {(
        [
          [0, CENTER_Y + SCREEN_H / 2 + 0.1, SCREEN_W + 0.22, 0.04],
          [0, CENTER_Y - SCREEN_H / 2 - 0.1, SCREEN_W + 0.22, 0.04],
          [-SCREEN_W / 2 - 0.1, CENTER_Y, 0.04, SCREEN_H + 0.22],
          [SCREEN_W / 2 + 0.1, CENTER_Y, 0.04, SCREEN_H + 0.22],
        ] as const
      ).map(([px, py, w, h], i) => (
        <mesh key={i} position={[px, py, 0.06]}>
          <boxGeometry args={[w, h, 0.03]} />
          <meshStandardMaterial ref={i === 0 ? trimMat : undefined} color="#9a7c4a" emissive="#d8b98a" emissiveIntensity={0.4} roughness={0.32} metalness={0.88} />
        </mesh>
      ))}
      {/* plinth, step, light slot, accent floor pool */}
      <mesh position={[0, 0.34, -0.05]}>
        <boxGeometry args={[SCREEN_W + 1.7, 0.68, 1.9]} />
        <meshStandardMaterial color="#1a1824" roughness={0.62} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.05, 0.75]}>
        <boxGeometry args={[SCREEN_W + 2.6, 0.1, 2.9]} />
        <meshStandardMaterial color="#14121c" roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.7, 0.92]}>
        <boxGeometry args={[SCREEN_W + 1.2, 0.03, 0.03]} />
        <meshBasicMaterial color="#e8cf9f" toneMapped={false} transparent opacity={active ? 1 : 0.45} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 2.5]}>
        <circleGeometry args={[3.1, 36]} />
        <meshBasicMaterial color={accentColor} transparent opacity={active ? 0.13 : 0.03} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
      <Prop index={index} accent={accent} active={active} hovered={hovered} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Hall shell + restrained dust                                        */
/* ------------------------------------------------------------------ */
function Hall({ quality }: { quality: "high" | "low" }) {
  const width = SPACING * (PROJECTS.length - 1);
  const midX = width / 2;
  const piers = useMemo(() => Array.from({ length: PROJECTS.length + 1 }, (_, i) => i * SPACING - SPACING / 2), []);
  const dust = useRef<THREE.Points>(null);
  const dustGeo = useMemo(() => {
    const n = quality === "high" ? 240 : 90;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = -6 + Math.random() * (width + 12);
      pos[i * 3 + 1] = 0.4 + Math.random() * 6.2;
      pos[i * 3 + 2] = -2.5 + Math.random() * 6;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, [quality, width]);
  useEffect(() => () => dustGeo.dispose(), [dustGeo]);
  useFrame((state) => {
    if (dust.current) dust.current.position.y = Math.sin(state.clock.elapsedTime * 0.12) * 0.18;
  });

  return (
    <group>
      <mesh position={[midX, 4.6, -4.6]}>
        <planeGeometry args={[width + 38, 12]} />
        <meshStandardMaterial color="#16131f" roughness={0.92} metalness={0.08} />
      </mesh>
      {piers.map((x, i) => (
        <mesh key={`seam-${i}`} position={[x, 4.6, -4.55]}>
          <planeGeometry args={[0.05, 12]} />
          <meshBasicMaterial color="#d8b98a" transparent opacity={0.16} toneMapped={false} />
        </mesh>
      ))}
      {piers.map((x, i) => (
        <group key={`pier-${i}`} position={[x, 0, i % 2 === 0 ? -2.5 : -3.05]}>
          <mesh position={[0, 3.9, 0]}>
            <boxGeometry args={[0.68, 7.8, 0.68]} />
            <meshStandardMaterial color="#353145" roughness={0.72} metalness={0.28} />
          </mesh>
          <mesh position={[0.36, 3.9, 0]}>
            <boxGeometry args={[0.035, 7.8, 0.035]} />
            <meshBasicMaterial color="#e8cf9f" transparent opacity={0.7} toneMapped={false} />
          </mesh>
          <mesh position={[0, 7.9, 0]}>
            <boxGeometry args={[1.35, 0.26, 1.35]} />
            <meshStandardMaterial color="#201d2c" roughness={0.7} metalness={0.3} />
          </mesh>
        </group>
      ))}
      {PROJECTS.map((_, i) => (
        <group key={`beam-${i}`} position={[i * SPACING, 7.25, -0.7]}>
          <mesh>
            <boxGeometry args={[SPACING, 0.36, 0.55]} />
            <meshStandardMaterial color="#1b1826" roughness={0.8} metalness={0.2} />
          </mesh>
          <mesh position={[0, -0.2, 0]}>
            <boxGeometry args={[SCREEN_W + 0.7, 0.04, 0.1]} />
            <meshBasicMaterial color="#f0d9ac" toneMapped={false} />
          </mesh>
          <mesh position={[0, -2.2, 0.1]} rotation={[0.06, 0, 0]}>
            <coneGeometry args={[2.7, 4.6, 32, 1, true]} />
            <meshBasicMaterial color="#d8b98a" transparent opacity={0.03} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} toneMapped={false} />
          </mesh>
        </group>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[midX, 0, 2.4]}>
        <planeGeometry args={[width + 44, 28]} />
        {quality === "high" ? (
          <MeshReflectorMaterial blur={[220, 60]} resolution={512} mixBlur={0.85} mixStrength={11} roughness={0.9} depthScale={1.1} minDepthThreshold={0.4} maxDepthThreshold={1.4} color="#0d0c12" metalness={0.62} mirror={0.75} />
        ) : (
          <meshStandardMaterial color="#100e16" roughness={0.38} metalness={0.6} />
        )}
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[midX, 0.012, 3.6]}>
        <planeGeometry args={[width + 9, 0.04]} />
        <meshBasicMaterial color="#d8b98a" transparent opacity={0.5} toneMapped={false} />
      </mesh>
      {Array.from({ length: 13 }, (_, i) => (
        <mesh key={`grid-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[midX, 0.008, -1.5 + i * 0.85]}>
          <planeGeometry args={[width + 16, 0.022]} />
          <meshBasicMaterial color="#d8b98a" transparent opacity={0.1} toneMapped={false} />
        </mesh>
      ))}
      <points ref={dust} geometry={dustGeo}>
        <pointsMaterial color="#e8cf9f" size={0.035} transparent opacity={0.32} depthWrite={false} sizeAttenuation />
      </points>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Camera: entrance dolly, per-room framing, travel arc, parallax     */
/* ------------------------------------------------------------------ */
function CameraRig({ active, entered, dragRef, quality, rtl }: {
  active: number; entered: boolean;
  dragRef: React.MutableRefObject<number>;
  quality: "high" | "low"; rtl: boolean;
}) {
  const { camera, pointer, size } = useThree();
  const look = useRef(new THREE.Vector3(0, CENTER_Y, 0));
  const started = useRef(false);

  useFrame((state, delta) => {
    const aspect = size.width / Math.max(size.height, 1);
    const baseDist = aspect < 0.75 ? 16.2 : aspect < 1.15 ? 13.0 : 11.5;
    const frame = FRAMING[active] ?? FRAMING[0];
    const targetX = active * SPACING + dragRef.current;
    const shift = aspect < 1.15 ? 0 : rtl ? 1.8 : -1.8;
    if (!started.current) {
      camera.position.set(targetX - 5.5, 6.4, baseDist + 8.5);
      started.current = true;
    }
    const px = quality === "high" ? pointer.x * 0.65 : 0;
    const py = quality === "high" ? pointer.y * 0.32 : 0;
    // Travel arc: pull back + rise while between rooms, settle on arrival.
    const travel = Math.min(Math.abs(camera.position.x - targetX) / SPACING, 1);
    const goal = entered
      ? new THREE.Vector3(
          targetX + shift * 0.45 + px,
          CENTER_Y + frame.h + py + travel * 0.55,
          baseDist + frame.d + travel * 1.6
        )
      : new THREE.Vector3(targetX - 5.5, 6.4, baseDist + 8.5);
    const lambda = entered ? 1.85 : 0.8;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, goal.x, lambda, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, goal.y, lambda, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, goal.z, lambda, delta);
    look.current.x = THREE.MathUtils.damp(look.current.x, targetX + shift + px * 0.4, 2.2, delta);
    look.current.y = THREE.MathUtils.damp(look.current.y, CENTER_Y - 0.5, 2.2, delta);
    camera.lookAt(look.current);
    const persp = camera as THREE.PerspectiveCamera;
    const targetFov = entered ? 40 : 47;
    if (Math.abs(persp.fov - targetFov) > 0.05) {
      persp.fov = THREE.MathUtils.damp(persp.fov, targetFov, 1.6, delta);
      persp.updateProjectionMatrix();
    }
  });
  return null;
}

/* Travelling spot, tinted toward each room's accent */
function TravellingSpot({ active }: { active: number }) {
  const spot = useRef<THREE.SpotLight>(null);
  const target = useMemo(() => new THREE.Object3D(), []);
  const champagne = useMemo(() => new THREE.Color("#f0d9ac"), []);
  useFrame((_, delta) => {
    if (!spot.current) return;
    const x = active * SPACING;
    spot.current.position.x = THREE.MathUtils.damp(spot.current.position.x, x, 2.4, delta);
    target.position.x = THREE.MathUtils.damp(target.position.x, x, 2.4, delta);
    target.updateMatrixWorld();
    const tint = new THREE.Color(PROJECTS[active].accent).lerp(champagne, 0.72);
    spot.current.color.lerp(tint, 1 - Math.exp(-2.4 * delta));
  });
  return (
    <>
      <primitive object={target} position={[0, CENTER_Y, 0]} />
      <spotLight ref={spot} position={[0, 7.9, 5]} angle={0.64} penumbra={0.9} intensity={230} color="#f0d9ac" target={target} />
    </>
  );
}

function Scene({ active, images, entered, quality, dragRef, rtl, onSelect, onOpen }: SceneProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [textures, setTextures] = useState<(THREE.Texture | null)[]>(() => PROJECTS.map(() => null));

  useEffect(() => {
    if (!images) return;
    let live = true;
    const loader = new THREE.TextureLoader();
    PROJECTS.forEach((p, i) => {
      const src = images[p.id]?.img;
      if (!src) return;
      loader.load(src, (tex) => {
        if (!live) { tex.dispose(); return; }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        setTextures((prev) => {
          const next = [...prev];
          next[i]?.dispose();
          next[i] = tex;
          return next;
        });
      });
    });
    return () => { live = false; };
  }, [images]);

  useEffect(() => () => { textures.forEach((t) => t?.dispose()); },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []);

  return (
    <>
      <color attach="background" args={["#08070d"]} />
      <fog attach="fog" args={["#08070d", 17, 40]} />
      <ambientLight intensity={1.05} color="#d8cdb4" />
      <directionalLight position={[6, 9, 8]} intensity={1.05} color="#e8dcc2" />
      <TravellingSpot active={active} />
      <Suspense fallback={null}>
        <Hall quality={quality} />
        {PROJECTS.map((p, i) => (
          <Exhibit
            key={p.id}
            index={i}
            active={i === active}
            activeIndex={active}
            hovered={hovered === i}
            setHovered={setHovered}
            texture={textures[i]}
            accent={p.accent}
            onSelect={onSelect}
            onOpen={onOpen}
          />
        ))}
      </Suspense>
      <CameraRig active={active} entered={entered} dragRef={dragRef} quality={quality} rtl={rtl} />
    </>
  );
}

export default function ShowroomScene(props: SceneProps & { frameloop: "always" | "demand" }) {
  const { frameloop, quality, ...scene } = props;
  return (
    <Canvas
      frameloop={frameloop}
      dpr={quality === "high" ? [1, 1.5] : [1, 1.3]}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
      camera={{ fov: 47, near: 0.1, far: 70, position: [-5.5, 6.4, 20] }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.22;
      }}
      aria-hidden="true"
    >
      <Scene {...scene} quality={quality} />
    </Canvas>
  );
}
