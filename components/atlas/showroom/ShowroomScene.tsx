"use client";

/**
 * THE ATLAS PAVILION — flagship 3D exhibition hall for the six projects.
 *
 * Art direction: a monumental night gallery in obsidian stone. Six
 * exhibits stand as luminous portal screens set into tall stone
 * monoliths along a colonnade; champagne light slots run overhead,
 * a polished dark floor carries the reflections, and fog gives the
 * hall its depth. The camera travels laterally from exhibit to
 * exhibit — controlled, deliberate, cinematic — never orbiting free.
 *
 * Craft rules honoured here:
 *  - Real screenshots only (the same lazy-loaded base64 the grid used),
 *    applied as textures; nothing invented, no fake previews.
 *  - Cheap geometry: boxes and planes, one reflector floor, three
 *    lights. No post-processing, no particles, no decoration without
 *    a job. Gold is a hairline, not a theme park.
 *  - The scene is lazy (dynamic import, ssr:false), DPR-capped,
 *    pauses off-screen, and the parent keeps a full 2D fallback
 *    (no WebGL / reduced motion / Simple view / load failure).
 */

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshReflectorMaterial } from "@react-three/drei";
import * as THREE from "three";
import { PROJECTS } from "../data";
import type { ProjectImages } from "../lazyImages";

export const SPACING = 7.4;
const SCREEN_W = 4.9;
const SCREEN_H = SCREEN_W * (10 / 16);
const CENTER_Y = 2.75;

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

/* ------------------------------------------------------------------ */
/* One exhibit: stone monolith, brass hairline, luminous real screen  */
/* ------------------------------------------------------------------ */
function Exhibit({
  index,
  active,
  hovered,
  setHovered,
  texture,
  accent,
  onSelect,
  onOpen,
}: {
  index: number;
  active: boolean;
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
      // The active monolith steps a breath toward the visitor; the
      // others recede. Slow, architectural — never bouncy.
      const targetZ = active ? 0.55 : 0;
      g.position.z = THREE.MathUtils.damp(g.position.z, targetZ, 2.2, delta);
      const targetY = Math.sin(t * 0.5 + index * 1.7) * 0.02;
      g.position.y = THREE.MathUtils.damp(g.position.y, targetY, 2, delta);
    }
    if (screenMat.current) {
      const b = active ? 1 : hovered ? 0.82 : 0.58;
      const c = screenMat.current.color;
      const v = THREE.MathUtils.damp(c.r, b, 3.2, delta);
      c.setRGB(v, v, v);
    }
    if (glowMat.current) {
      glowMat.current.opacity = THREE.MathUtils.damp(
        glowMat.current.opacity,
        active ? 0.12 : hovered ? 0.08 : 0.02,
        3,
        delta
      );
    }
    if (trimMat.current) {
      trimMat.current.emissiveIntensity = THREE.MathUtils.damp(
        trimMat.current.emissiveIntensity,
        active ? 1.15 : hovered ? 0.7 : 0.32,
        3,
        delta
      );
    }
  });

  return (
    <group ref={group} position={[x, 0, 0]}>
      {/* halo of the project's own colour behind the monolith */}
      <mesh position={[0, CENTER_Y, -0.85]}>
        <planeGeometry args={[SCREEN_W * 1.9, SCREEN_H * 2.3]} />
        <meshBasicMaterial
          ref={glowMat}
          color={accentColor}
          transparent
          opacity={0.05}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      {/* stone monolith */}
      <mesh position={[0, CENTER_Y, -0.32]}>
        <boxGeometry args={[SCREEN_W + 0.95, SCREEN_H + 2.15, 0.55]} />
        <meshStandardMaterial color="#1d1c23" roughness={0.82} metalness={0.18} />
      </mesh>
      {/* recessed inner panel */}
      <mesh position={[0, CENTER_Y, -0.02]}>
        <boxGeometry args={[SCREEN_W + 0.3, SCREEN_H + 0.3, 0.1]} />
        <meshStandardMaterial color="#0b0b0e" roughness={0.6} metalness={0.3} />
      </mesh>

      {/* the real website screenshot, luminous */}
      <mesh
        position={[0, CENTER_Y, 0.045]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(index);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(null);
          document.body.style.cursor = "";
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (active) onOpen(index);
          else onSelect(index);
        }}
      >
        <planeGeometry args={[SCREEN_W, SCREEN_H]} />
        {texture ? (
          <meshBasicMaterial key={texture.uuid} ref={screenMat} map={texture} toneMapped={false} />
        ) : (
          <meshBasicMaterial ref={screenMat} color="#1a1a20" toneMapped={false} />
        )}
      </mesh>

      {/* champagne hairline frame */}
      {(
        [
          [0, CENTER_Y + SCREEN_H / 2 + 0.09, SCREEN_W + 0.2, 0.035],
          [0, CENTER_Y - SCREEN_H / 2 - 0.09, SCREEN_W + 0.2, 0.035],
          [-SCREEN_W / 2 - 0.09, CENTER_Y, 0.035, SCREEN_H + 0.2],
          [SCREEN_W / 2 + 0.09, CENTER_Y, 0.035, SCREEN_H + 0.2],
        ] as const
      ).map(([px, py, w, h], i) => (
        <mesh key={i} position={[px, py, 0.06]}>
          <boxGeometry args={[w, h, 0.03]} />
          <meshStandardMaterial
            ref={i === 0 ? trimMat : undefined}
            color="#8a6f45"
            emissive="#d8b98a"
            emissiveIntensity={0.32}
            roughness={0.35}
            metalness={0.85}
          />
        </mesh>
      ))}

      {/* plinth + step */}
      <mesh position={[0, 0.32, -0.1]}>
        <boxGeometry args={[SCREEN_W + 1.5, 0.64, 1.7]} />
        <meshStandardMaterial color="#100f13" roughness={0.7} metalness={0.25} />
      </mesh>
      <mesh position={[0, 0.045, 0.55]}>
        <boxGeometry args={[SCREEN_W + 2.3, 0.09, 2.6]} />
        <meshStandardMaterial color="#0c0b0f" roughness={0.55} metalness={0.35} />
      </mesh>
      {/* plinth light slot */}
      <mesh position={[0, 0.66, 0.76]}>
        <boxGeometry args={[SCREEN_W + 1.1, 0.025, 0.025]} />
        <meshBasicMaterial color="#d8b98a" toneMapped={false} transparent opacity={active ? 0.95 : 0.4} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* The hall: colonnade, ceiling light slots, back wall, floor         */
/* ------------------------------------------------------------------ */
function Hall({ quality }: { quality: "high" | "low" }) {
  const width = SPACING * (PROJECTS.length - 1);
  const midX = width / 2;
  const piers = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i <= PROJECTS.length; i++) arr.push(i * SPACING - SPACING / 2);
    return arr;
  }, []);

  return (
    <group>
      {/* back wall — vast, quiet, catches the light falloff */}
      <mesh position={[midX, 4.4, -3.4]}>
        <planeGeometry args={[width + 34, 11]} />
        <meshStandardMaterial color="#101016" roughness={0.95} metalness={0.05} />
      </mesh>
      {/* vertical wall seams between bays */}
      {piers.map((x, i) => (
        <mesh key={`seam-${i}`} position={[x, 4.4, -3.36]}>
          <planeGeometry args={[0.045, 11]} />
          <meshBasicMaterial color="#d8b98a" transparent opacity={0.13} toneMapped={false} />
        </mesh>
      ))}

      {/* colonnade piers — monumental rhythm, alternating depth */}
      {piers.map((x, i) => (
        <group key={`pier-${i}`} position={[x, 0, i % 2 === 0 ? -1.95 : -2.45]}>
          <mesh position={[0, 3.75, 0]}>
            <boxGeometry args={[0.62, 7.5, 0.62]} />
            <meshStandardMaterial color="#24232d" roughness={0.8} metalness={0.2} />
          </mesh>
          <mesh position={[0.33, 3.75, 0]}>
            <boxGeometry args={[0.03, 7.5, 0.03]} />
            <meshBasicMaterial color="#d8b98a" transparent opacity={0.55} toneMapped={false} />
          </mesh>
          <mesh position={[0, 7.55, 0]}>
            <boxGeometry args={[1.25, 0.24, 1.25]} />
            <meshStandardMaterial color="#17161c" roughness={0.75} metalness={0.25} />
          </mesh>
        </group>
      ))}

      {/* ceiling beams + champagne light slots */}
      {PROJECTS.map((_, i) => (
        <group key={`beam-${i}`} position={[i * SPACING, 6.95, -0.6]}>
          <mesh>
            <boxGeometry args={[SPACING, 0.34, 0.5]} />
            <meshStandardMaterial color="#100f14" roughness={0.85} metalness={0.15} />
          </mesh>
          <mesh position={[0, -0.19, 0]}>
            <boxGeometry args={[SCREEN_W + 0.6, 0.035, 0.09]} />
            <meshBasicMaterial color="#e8cf9f" toneMapped={false} />
          </mesh>
          {/* light shaft — a whisper of volume, not a laser show */}
          <mesh position={[0, -2.1, 0.1]} rotation={[0.06, 0, 0]}>
            <coneGeometry args={[2.5, 4.4, 32, 1, true]} />
            <meshBasicMaterial
              color="#d8b98a"
              transparent
              opacity={0.022}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              side={THREE.DoubleSide}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}

      {/* polished floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[midX, 0, 2.2]}>
        <planeGeometry args={[width + 40, 26]} />
        {quality === "high" ? (
          <MeshReflectorMaterial
            blur={[220, 60]}
            resolution={512}
            mixBlur={0.85}
            mixStrength={9}
            roughness={0.92}
            depthScale={1.1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#0b0b0d"
            metalness={0.6}
            mirror={0.72}
          />
        ) : (
          <meshStandardMaterial color="#0a0a0c" roughness={0.42} metalness={0.55} />
        )}
      </mesh>
      {/* floor guide line — the visitor's path through the hall */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[midX, 0.012, 3.1]}>
        <planeGeometry args={[width + 8, 0.035]} />
        <meshBasicMaterial color="#d8b98a" transparent opacity={0.4} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Camera rig: entrance dolly + lateral travel + pointer parallax     */
/* ------------------------------------------------------------------ */
function CameraRig({
  active,
  entered,
  dragRef,
  quality,
  rtl,
}: {
  active: number;
  entered: boolean;
  dragRef: React.MutableRefObject<number>;
  quality: "high" | "low";
  rtl: boolean;
}) {
  const { camera, pointer, size } = useThree();
  const look = useRef(new THREE.Vector3(0, CENTER_Y, 0));
  const started = useRef(false);

  useFrame((state, delta) => {
    const aspect = size.width / Math.max(size.height, 1);
    // Narrow screens stand further back so the monolith keeps its
    // monumental scale instead of being cropped.
    const dist = aspect < 0.75 ? 16.5 : aspect < 1.15 ? 13.2 : 12.1;
    const targetX = active * SPACING + dragRef.current;
    const shift = aspect < 1.15 ? 0 : rtl ? 1.25 : -1.25;
    if (!started.current) {
      camera.position.set(targetX - 3.5, 5.6, dist + 7.5);
      started.current = true;
    }
    const px = quality === "high" ? pointer.x * 0.55 : 0;
    const py = quality === "high" ? pointer.y * 0.28 : 0;
    const goal = entered
      ? new THREE.Vector3(targetX + shift * 0.45 + px, CENTER_Y + 1.05 + py, dist)
      : new THREE.Vector3(targetX - 3.5, 5.6, dist + 7.5);
    const lambda = entered ? 1.9 : 0.8;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, goal.x, lambda, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, goal.y, lambda, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, goal.z, lambda, delta);
    look.current.x = THREE.MathUtils.damp(look.current.x, targetX + shift + px * 0.4, 2.2, delta);
    look.current.y = THREE.MathUtils.damp(look.current.y, CENTER_Y - 0.55, 2.2, delta);
    camera.lookAt(look.current);
  });
  return null;
}

/* Spot that travels with the visitor, washing the active exhibit */
function TravellingSpot({ active }: { active: number }) {
  const spot = useRef<THREE.SpotLight>(null);
  const target = useMemo(() => new THREE.Object3D(), []);
  useFrame((_, delta) => {
    if (!spot.current) return;
    const x = active * SPACING;
    spot.current.position.x = THREE.MathUtils.damp(spot.current.position.x, x, 2.4, delta);
    target.position.x = THREE.MathUtils.damp(target.position.x, x, 2.4, delta);
    target.updateMatrixWorld();
  });
  return (
    <>
      <primitive object={target} position={[0, CENTER_Y, 0]} />
      <spotLight
        ref={spot}
        position={[0, 7.6, 4.6]}
        angle={0.62}
        penumbra={0.9}
        intensity={170}
        color="#f0d9ac"
        target={target}
      />
    </>
  );
}

function Scene({ active, images, entered, quality, dragRef, rtl, onSelect, onOpen }: SceneProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [textures, setTextures] = useState<(THREE.Texture | null)[]>(
    () => PROJECTS.map(() => null)
  );

  useEffect(() => {
    if (!images) return;
    let live = true;
    const loader = new THREE.TextureLoader();
    PROJECTS.forEach((p, i) => {
      const src = images[p.id]?.img;
      if (!src) return;
      loader.load(src, (tex) => {
        if (!live) {
          tex.dispose();
          return;
        }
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
    return () => {
      live = false;
    };
  }, [images]);

  useEffect(
    () => () => {
      textures.forEach((t) => t?.dispose());
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  return (
    <>
      <color attach="background" args={["#060607"]} />
      <fog attach="fog" args={["#060607", 13, 30]} />
      <ambientLight intensity={0.72} color="#cfc4ae" />
      <directionalLight position={[6, 9, 8]} intensity={0.7} color="#e8dcc2" />
      <TravellingSpot active={active} />
      <Suspense fallback={null}>
        <Hall quality={quality} />
        {PROJECTS.map((p, i) => (
          <Exhibit
            key={p.id}
            index={i}
            active={i === active}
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
      camera={{ fov: 40, near: 0.1, far: 60, position: [-3.5, 5.6, 16] }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.12;
      }}
      aria-hidden="true"
    >
      <Scene {...scene} quality={quality} />
    </Canvas>
  );
}
