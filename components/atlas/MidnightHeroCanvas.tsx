"use client";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/* Atlas hero prototype: a cinematic midnight architecture of layered
   navy slabs, a faceted warm-gold monolith and controlled electric-cyan
   light. No particles, stars or decorative dots. The scene is lazy-loaded
   by Hero, capped by device pixel ratio, paused offscreen, simplified on
   small screens and rendered as a still frame for reduced motion. */

type Vec2 = { x: number; y: number };

const NAVY = "#04101f";
const CYAN = "#18d8f2";
const GOLD = "#d9a441";

function Backdrop({ pointer, still }: { pointer: MutableRefObject<Vec2>; still: boolean }) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0, 0) },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec2 vUv;
          uniform float uTime;
          uniform vec2 uMouse;
          void main() {
            vec2 p = vUv;
            vec3 deep = vec3(0.008, 0.035, 0.085);
            vec3 navy = vec3(0.018, 0.085, 0.175);
            vec3 cyan = vec3(0.035, 0.62, 0.78);
            vec3 gold = vec3(0.72, 0.46, 0.13);
            float horizon = smoothstep(0.0, 0.92, p.y);
            vec3 col = mix(deep, navy, horizon);
            vec2 lightPos = vec2(0.72 + uMouse.x * 0.045, 0.66 + uMouse.y * 0.035);
            float cyanGlow = exp(-length((p - lightPos) * vec2(1.15, 1.55)) * 3.1);
            col += cyan * cyanGlow * 0.34;
            float goldGlow = exp(-length((p - vec2(0.78, 0.42)) * vec2(1.35, 1.8)) * 3.8);
            col += gold * goldGlow * 0.20;
            float beamA = exp(-abs((p.x * 0.72 + p.y * 0.42) - (0.86 + sin(uTime * 0.11) * 0.018)) * 18.0);
            float beamB = exp(-abs((p.x * 0.58 - p.y * 0.36) - 0.28) * 24.0);
            col += cyan * beamA * 0.10;
            col += gold * beamB * 0.055;
            float vignette = smoothstep(1.08, 0.28, length(p - vec2(0.52, 0.48)));
            col *= mix(0.58, 1.0, vignette);
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    []
  );

  useFrame((state) => {
    material.uniforms.uTime.value = still ? 2.4 : state.clock.elapsedTime;
    material.uniforms.uMouse.value.set(pointer.current.x, pointer.current.y);
  });

  return (
    <mesh position={[0, 0, -5.2]} material={material}>
      <planeGeometry args={[22, 12]} />
    </mesh>
  );
}

function Beam({
  position,
  rotation,
  scale,
  color,
  opacity,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  color: string;
  opacity: number;
}) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uColor: { value: new THREE.Color(color) },
          uOpacity: { value: opacity },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec2 vUv;
          uniform vec3 uColor;
          uniform float uOpacity;
          void main() {
            float edge = sin(vUv.x * 3.14159265);
            float lengthFade = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.58, vUv.y);
            gl_FragColor = vec4(uColor, pow(edge, 2.4) * lengthFade * uOpacity);
          }
        `,
      }),
    [color, opacity]
  );
  return (
    <mesh position={position} rotation={rotation} scale={scale} material={material}>
      <planeGeometry args={[1, 1]} />
    </mesh>
  );
}

const SLABS: Array<{
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  depth: number;
}> = [
  { position: [1.15, 0.25, -1.65], rotation: [0, -0.34, 0.03], scale: [0.42, 4.7, 0.18], depth: 0.35 },
  { position: [2.05, 0.48, -1.25], rotation: [0, -0.22, -0.02], scale: [0.58, 5.4, 0.22], depth: 0.55 },
  { position: [3.25, 0.18, -1.8], rotation: [0, -0.42, 0.02], scale: [0.72, 4.9, 0.24], depth: 0.3 },
  { position: [4.15, 0.62, -2.35], rotation: [0, -0.28, -0.03], scale: [0.5, 5.8, 0.2], depth: 0.18 },
  { position: [0.15, -0.15, -2.55], rotation: [0, -0.18, 0.05], scale: [0.34, 4.1, 0.16], depth: 0.14 },
  { position: [2.72, -1.55, -0.72], rotation: [0.12, -0.3, -0.08], scale: [1.55, 0.34, 0.34], depth: 0.72 },
];

function Architecture({
  pointer,
  scroll,
  still,
  small,
}: {
  pointer: MutableRefObject<Vec2>;
  scroll: MutableRefObject<number>;
  still: boolean;
  small: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const monolith = useRef<THREE.Group>(null);
  const arch = useRef<THREE.Group>(null);
  const cyanLight = useRef<THREE.PointLight>(null);
  const slabRefs = useRef<Array<THREE.Group | null>>([]);
  const smooth = useRef({ x: 0, y: 0, s: 0 });

  useFrame((state, delta) => {
    const t = still ? 2.4 : state.clock.elapsedTime;
    const d = Math.min(delta, 0.05);
    const ease = still ? 1 : 1 - Math.exp(-d * 3.2);
    smooth.current.x += (pointer.current.x - smooth.current.x) * ease;
    smooth.current.y += (pointer.current.y - smooth.current.y) * ease;
    smooth.current.s += (scroll.current - smooth.current.s) * (still ? 1 : 1 - Math.exp(-d * 4.2));
    const { x, y, s } = smooth.current;

    if (group.current) {
      group.current.rotation.y = -0.08 + x * 0.11 + s * 0.2;
      group.current.rotation.x = y * 0.035 - s * 0.05;
      group.current.position.x = (small ? 0.55 : 0) - x * 0.12;
      group.current.position.y = -0.08 + Math.sin(t * 0.42) * 0.045 - s * 0.22;
    }
    if (monolith.current) {
      monolith.current.rotation.y = 0.42 + Math.sin(t * 0.22) * 0.13 + x * 0.18;
      monolith.current.rotation.z = Math.sin(t * 0.18) * 0.025;
      monolith.current.position.y = 0.18 + Math.sin(t * 0.62) * 0.09;
    }
    if (arch.current) {
      arch.current.rotation.z = Math.sin(t * 0.16) * 0.035;
      arch.current.rotation.y = -0.18 + x * 0.08;
    }
    slabRefs.current.forEach((slab, i) => {
      if (!slab) return;
      const base = SLABS[i];
      slab.position.x = base.position[0] + x * base.depth * 0.22;
      slab.position.y = base.position[1] - y * base.depth * 0.1 + Math.sin(t * 0.34 + i) * 0.018;
    });
    if (cyanLight.current) {
      cyanLight.current.position.set(2.4 + x * 2.4, 1.7 - y * 1.25, 2.6);
      cyanLight.current.intensity = 34 + Math.sin(t * 0.8) * 4;
    }

    const camera = state.camera;
    camera.position.x += ((small ? 0.25 : 0) + x * 0.34 - camera.position.x) * ease;
    camera.position.y += (0.22 - y * 0.2 + s * 0.28 - camera.position.y) * ease;
    camera.position.z += ((small ? 9.2 : 8.15) - s * 1.05 - camera.position.z) * ease;
    camera.lookAt(small ? 1.15 : 1.55, 0.05, -0.7);
  });

  const visibleSlabs = small ? SLABS.slice(0, 4) : SLABS;

  return (
    <>
      <Backdrop pointer={pointer} still={still} />
      <fog attach="fog" args={[NAVY, 7.5, 15]} />
      <ambientLight intensity={0.28} color="#9fd8ff" />
      <directionalLight position={[-3, 5, 5]} intensity={1.15} color="#c9f4ff" />
      <pointLight ref={cyanLight} position={[2.4, 1.7, 2.6]} intensity={36} color={CYAN} distance={11} decay={1.7} />
      <pointLight position={[4.8, -1.4, 2.2]} intensity={34} color={GOLD} distance={10} decay={1.8} />
      <spotLight position={[1.8, 5.8, 3.4]} angle={0.42} penumbra={0.9} intensity={58} color="#ffe0a3" target-position={[2.45, 0, -0.8]} />

      <group ref={group}>
        {visibleSlabs.map((slab, i) => (
          <group
            key={i}
            ref={(node) => {
              slabRefs.current[i] = node;
            }}
            position={slab.position}
            rotation={slab.rotation}
          >
            <mesh scale={slab.scale}>
              <boxGeometry args={[1, 1, 1]} />
              <meshPhysicalMaterial
                color="#12345a"
                metalness={0.68}
                roughness={0.34}
                clearcoat={0.72}
                clearcoatRoughness={0.22}
                envMapIntensity={1.25}
              />
            </mesh>
            <mesh position={[-slab.scale[0] / 2 - 0.012, 0, slab.scale[2] / 2 + 0.012]} scale={[0.018, slab.scale[1], 0.018]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshBasicMaterial color={i % 2 ? GOLD : CYAN} transparent opacity={i % 2 ? 0.72 : 0.86} />
            </mesh>
          </group>
        ))}

        <group ref={arch} position={[2.48, -0.72, -0.92]} rotation={[0, -0.18, 0]}>
          <mesh rotation={[0, 0, 0]}>
            <torusGeometry args={[1.88, 0.028, 12, small ? 72 : 128, Math.PI]} />
            <meshPhysicalMaterial color={CYAN} metalness={0.15} roughness={0.12} transparent opacity={0.58} clearcoat={1} envMapIntensity={1.8} />
          </mesh>
          <mesh position={[0, 0, -0.16]} scale={[1.08, 1.08, 1]}>
            <torusGeometry args={[1.88, 0.012, 8, small ? 64 : 112, Math.PI]} />
            <meshStandardMaterial color={GOLD} metalness={0.95} roughness={0.2} envMapIntensity={1.7} />
          </mesh>
        </group>

        <group ref={monolith} position={[2.72, 0.28, -0.55]}>
          <mesh scale={[0.72, 1.48, 0.72]}>
            <icosahedronGeometry args={[1, 0]} />
            <meshPhysicalMaterial
              color={GOLD}
              metalness={0.82}
              roughness={0.27}
              emissive="#5c3805"
              emissiveIntensity={0.34}
              clearcoat={0.55}
              clearcoatRoughness={0.18}
              flatShading
              envMapIntensity={2.4}
            />
          </mesh>
          <mesh scale={[0.79, 1.56, 0.79]}>
            <icosahedronGeometry args={[1, 0]} />
            <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.16} />
          </mesh>
          <mesh position={[0, -1.58, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.82, 0.025, 10, 72]} />
            <meshStandardMaterial color={GOLD} metalness={0.95} roughness={0.18} envMapIntensity={1.6} />
          </mesh>
        </group>

        <Beam position={[1.35, 1.15, -0.25]} rotation={[0, -0.16, -0.62]} scale={[0.72, 6.4, 1]} color={CYAN} opacity={0.16} />
        <Beam position={[3.55, 0.85, -0.35]} rotation={[0, -0.2, 0.48]} scale={[0.5, 5.8, 1]} color={GOLD} opacity={0.11} />
        {!small && <Beam position={[0.25, 0.4, -1.25]} rotation={[0, -0.1, -0.78]} scale={[0.42, 5.2, 1]} color={CYAN} opacity={0.08} />}

        <mesh position={[1.8, -2.28, -1.15]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[11, 5.4]} />
          <meshPhysicalMaterial color="#06182e" metalness={0.88} roughness={0.22} clearcoat={0.8} envMapIntensity={1.15} />
        </mesh>
        {[-2.8, -1.4, 0, 1.4, 2.8].map((x) => (
          <mesh key={x} position={[1.8 + x, -2.25, -1.1]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.018, 5.2]} />
            <meshBasicMaterial color={CYAN} transparent opacity={0.2} />
          </mesh>
        ))}
      </group>

      <Environment resolution={192}>
        <Lightformer form="rect" intensity={3.2} color={CYAN} scale={[5, 1.2]} position={[-4, 3, 4]} target={[2.4, 0, -0.7]} />
        <Lightformer form="rect" intensity={2.6} color={GOLD} scale={[3.6, 1]} position={[5, -1, 3]} target={[2.4, 0, -0.7]} />
        <Lightformer form="rect" intensity={1.15} color="#eaf7ff" scale={[6, 0.7]} position={[0, 5, 2]} target={[1.8, 0, -1]} />
      </Environment>
    </>
  );
}

export default function MidnightHeroCanvas({ scroll }: { scroll: MutableRefObject<number> }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<Vec2>({ x: 0, y: 0 });
  const [active, setActive] = useState(true);
  const [still, setStill] = useState(false);
  const [small, setSmall] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setStill(reduced.matches);
      setSmall(window.innerWidth < 700);
    };
    update();
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.current.x = Math.max(-1, Math.min(1, (event.clientX / window.innerWidth - 0.5) * 2));
      pointer.current.y = Math.max(-1, Math.min(1, (event.clientY / window.innerHeight - 0.5) * 2));
    };
    const el = wrapRef.current;
    const io = el
      ? new IntersectionObserver((entries) => entries.forEach((entry) => setActive(entry.isIntersecting)), { rootMargin: "90px" })
      : null;
    if (el && io) io.observe(el);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("resize", update);
    reduced.addEventListener?.("change", update);
    return () => {
      io?.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", update);
      reduced.removeEventListener?.("change", update);
    };
  }, []);

  return (
    <div className="dk-canvas-wrap dk-midnight-canvas" ref={wrapRef} aria-hidden="true">
      <Canvas
        dpr={small ? [1, 1.1] : [1, 1.35]}
        frameloop={still ? "demand" : active ? "always" : "never"}
        camera={{ position: [0, 0.22, 8.15], fov: 38, near: 0.1, far: 30 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearColor(NAVY, 1);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.08;
        }}
        style={{ pointerEvents: "none" }}
      >
        <Architecture pointer={pointer} scroll={scroll} still={still} small={small} />
      </Canvas>
    </div>
  );
}
