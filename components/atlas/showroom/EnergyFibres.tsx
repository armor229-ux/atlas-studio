"use client";

/**
 * ENERGY FIBRES — real-time WebGL2 fibre engine for the Atlas showroom.
 *
 * Thousands of luminous golden strands are drawn as one instanced
 * ribbon geometry. Every strand's shape is computed on the GPU from
 * a per-instance procedural seed; a single continuous "formation"
 * value morphs the whole field through the story (fan → wall →
 * brush → structure → hourglass → six project environments →
 * braided tube → radial iris). Time-based travelling waves keep the
 * fibres alive when scrolling stops; scroll only drives formation,
 * camera and accent. Post: multi-resolution Unreal bloom over an
 * HDR-ish additive field. No static imagery, no prerecorded video.
 */

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

export type EfShared = {
  /** smoothed story progress 0..1, written by the gallery rAF loop */
  progress: number;
  /** pointer in NDC-ish -1..1 */
  pointer: { x: number; y: number };
  /** current project accent (hex), lerped in-engine */
  accent: string;
};

/* ---------- monotone cubic (Fritsch–Carlson) interpolation ----------
   Overshoot-safe keyframe evaluation for formation + camera, so
   scroll-driven motion has flat, resting tangents at boundaries. */
function monotone(xs: number[], ys: number[]) {
  const n = xs.length;
  const dx: number[] = [];
  const dy: number[] = [];
  const m: number[] = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) {
    dx.push(xs[i + 1] - xs[i]);
    dy.push((ys[i + 1] - ys[i]) / dx[i]);
  }
  m[0] = dy[0];
  m[n - 1] = dy[n - 2];
  for (let i = 1; i < n - 1; i++) {
    m[i] = dy[i - 1] * dy[i] <= 0 ? 0 : (dy[i - 1] + dy[i]) / 2;
  }
  for (let i = 0; i < n - 1; i++) {
    if (dy[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
    } else {
      const a = m[i] / dy[i];
      const b = m[i + 1] / dy[i];
      const s = a * a + b * b;
      if (s > 9) {
        const t = 3 / Math.sqrt(s);
        m[i] = t * a * dy[i];
        m[i + 1] = t * b * dy[i];
      }
    }
  }
  return (x: number) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (x > xs[i + 1]) i++;
    const h = dx[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * ys[i] +
      (t3 - 2 * t2 + t) * h * m[i] +
      (-2 * t3 + 3 * t2) * ys[i + 1] +
      (t3 - t2) * h * m[i + 1]
    );
  };
}

/* Story progress → formation value (0 fan … 12 iris), with dwells. */
const FORM_KEYS: [number, number][] = [
  [0, 0], [0.11, 0], [0.17, 1], [0.23, 2], [0.29, 3], [0.36, 3],
  [0.42, 4], [0.455, 5], [0.49, 5], [0.515, 6], [0.55, 6],
  [0.575, 7], [0.61, 7], [0.635, 8], [0.67, 8], [0.695, 9],
  [0.73, 9], [0.755, 10], [0.79, 10], [0.85, 11], [0.905, 11],
  [0.965, 12], [1, 12],
];
const formAt = monotone(FORM_KEYS.map((k) => k[0]), FORM_KEYS.map((k) => k[1]));

/* Camera keyframes: [progress, x, y, z, lookX, lookY] */
const CAM_KEYS: [number, number, number, number, number, number][] = [
  [0, -1.6, 0.4, 11.5, 1.2, 0],
  [0.12, -0.6, 0.2, 9.5, 0.6, 0],
  [0.24, 0, 0.6, 8.2, 0, 0.2],
  [0.36, 2.6, 1.4, 8.6, 0, 0],
  [0.44, 0, 0.3, 10.5, 0, 0],
  [0.6, -1.8, 0.5, 9.2, 0.4, 0],
  [0.79, 1.6, 0.4, 9.2, -0.4, 0],
  [0.85, 0, 1.8, 7.4, 0, 0],
  [0.92, 0, 0.2, 9.8, 0, 0],
  [1, 0, 0, 8.4, 0, 0],
];
const camFns = [1, 2, 3, 4, 5].map((c) =>
  monotone(CAM_KEYS.map((k) => k[0]), CAM_KEYS.map((k) => k[c]))
);

const VERT = /* glsl */ `
attribute vec4 aSeed;
uniform float uTime;
uniform float uForm;
uniform vec2 uPointer;
uniform float uWidth;
uniform float uDepth;
varying float vS;
varying float vSeed;
varying float vGlow;

const float PI = 3.14159265359;

vec3 fan(float s, vec4 sd){
  float ang = (sd.y - 0.5) * 2.05;
  float len = 6.5 + sd.z * 4.5;
  vec3 origin = vec3(6.2, (sd.x - 0.5) * 1.4, -2.0 - sd.w * 2.5);
  vec2 dir = vec2(-cos(ang), sin(ang));
  vec2 p = dir * (s * len);
  p.y += sin(s * 2.6 + sd.x * 6.28) * 0.55 * s;
  p.x += sin(s * 3.1 + sd.w * 6.28) * 0.3 * s;
  return origin + vec3(p, sin(s * 4.0 + sd.z * 6.28) * 0.5 * s);
}
vec3 wall(float s, vec4 sd){
  float x = (sd.x - 0.5) * 13.5;
  float y = (s - 0.5) * 7.6;
  float z = -2.2 + sin(x * 0.55 + uTime * 0.35) * 0.7 + (sd.w - 0.5) * 1.6;
  return vec3(x, y, z);
}
vec3 brush(float s, vec4 sd){
  float ang = sd.y * 6.2831;
  float spread = 0.35 + sd.z * 2.9;
  vec3 node = vec3(0.0, 0.0, -0.6);
  vec3 tip = vec3(cos(ang) * spread - 1.2, sin(ang) * spread * 0.78, -1.4 - sd.w * 2.4);
  float k = pow(s, 1.35);
  vec3 p = mix(node, tip, k);
  p.x += sin(s * 5.0 + sd.x * 6.28) * 0.34 * s;
  p.y += cos(s * 4.2 + sd.w * 6.28) * 0.3 * s;
  return p;
}
vec3 structure(float s, vec4 sd){
  float a = sd.x * 6.2831 + s * 6.2831;
  float ring = 3.15 + sin(sd.y * 6.28) * 0.35;
  float tube = 0.55 + sd.z * 0.75;
  float b = sd.y * 6.2831 + s * 12.566;
  return vec3(
    cos(a) * (ring + cos(b) * tube),
    sin(a) * (ring + cos(b) * tube) * 0.82,
    sin(b) * tube - 1.2
  );
}
vec3 hourglass(float s, vec4 sd){
  float y = (s - 0.5) * 7.4;
  float r = 0.55 + 2.9 * pow(abs(s - 0.5) * 2.0, 1.7);
  float a = sd.x * 6.2831 + s * 4.2;
  return vec3(cos(a) * r, y, sin(a) * r * 0.7 - 1.0);
}
vec3 projectForm(float k, float s, vec4 sd){
  if (k < 0.5) { /* Maison Table — dining arch */
    float a = PI * s;
    float r = 2.5 + sd.y * 1.5;
    return vec3(cos(a) * r * 1.25, sin(a) * r - 1.7, (sd.x - 0.5) * 3.4 - 1.2);
  } else if (k < 1.5) { /* Amara Café — canopy waves */
    float x = (s - 0.5) * 12.0;
    float y = 2.5 - abs(x) * 0.16 + sin(x * 1.25 + sd.x * 6.28) * 0.38 - sd.y * 2.6;
    return vec3(x, y, (sd.w - 0.5) * 4.2 - 1.4);
  } else if (k < 2.5) { /* Forma Estates — façade grid */
    float col = floor(sd.x * 9.0) / 9.0;
    float row = floor(sd.y * 6.0) / 6.0;
    if (sd.z < 0.55) return vec3((col - 0.5) * 11.0, (s - 0.5) * 6.8, -1.6 - row * 1.8);
    return vec3((s - 0.5) * 11.0, (row - 0.5) * 6.8, -1.6 - col * 1.8);
  } else if (k < 3.5) { /* Azur Hotel — horizon + sun */
    if (sd.z > 0.78) {
      float a = sd.x * 6.2831;
      float r = 0.25 + s * (1.15 + sd.y * 0.5);
      return vec3(2.6 + cos(a) * r, 1.5 + sin(a) * r, -3.4);
    }
    float y = (sd.y - 0.5) * 5.6;
    return vec3((s - 0.5) * 13.5, y + sin(s * 9.0 + sd.x * 6.28) * 0.14, -1.0 - sd.w * 4.0);
  } else if (k < 4.5) { /* Bun Club — stacked sign rings */
    float level = floor(sd.y * 5.0);
    float a = s * 6.2831 + level * 0.55;
    float r = 2.9 - level * 0.34 + sd.z * 0.3;
    return vec3(cos(a) * r, -2.2 + level * 1.05, sin(a) * r * 0.62 - 1.2);
  }
  /* Fresh Press — sun screen spokes */
  float a = sd.x * 6.2831;
  float r = 0.35 + s * (3.0 + sd.y * 1.9);
  return vec3(cos(a) * r, sin(a) * r * 0.9 + 0.3, (sd.w - 0.5) * 2.2 - 1.6 - s * 0.7);
}
vec3 braid(float s, vec4 sd){
  vec3 c = vec3((s - 0.5) * 12.5, sin(s * 6.0) * 1.25, cos(s * 5.0) * 1.5 - 1.0);
  float a = sd.x * 6.2831 + s * 26.0;
  float r = 0.5 + sd.y * 0.55;
  return c + vec3(0.0, cos(a) * r, sin(a) * r);
}
vec3 iris(float s, vec4 sd){
  float a = sd.x * 6.2831;
  float r = 0.35 + s * (3.3 + sd.y * 1.8);
  return vec3(cos(a) * r, sin(a) * r, (sd.w - 0.5) * 1.4 - 1.8 - s * 0.9);
}
vec3 formation(float f, float s, vec4 sd){
  if (f < 0.5) return fan(s, sd);
  if (f < 1.5) return wall(s, sd);
  if (f < 2.5) return brush(s, sd);
  if (f < 3.5) return structure(s, sd);
  if (f < 4.5) return hourglass(s, sd);
  if (f < 10.5) return projectForm(f - 5.0, s, sd);
  if (f < 11.5) return braid(s, sd);
  return iris(s, sd);
}
vec3 fibrePos(float s, vec4 sd){
  float f0 = floor(uForm);
  float k = smoothstep(0.0, 1.0, fract(uForm));
  vec3 p = mix(formation(f0, s, sd), formation(min(f0 + 1.0, 12.0), s, sd), k);
  /* travelling waves — alive independent of scroll */
  float w = sin(s * 14.0 - uTime * 1.7 + sd.x * 6.2831) * 0.055
          + sin(s * 5.0 - uTime * 0.8 + sd.w * 6.2831) * 0.09;
  p += vec3(w * 0.6, w, w * 0.4);
  /* subtle pointer field */
  vec2 d = p.xy - uPointer * vec2(5.5, 3.2);
  float infl = exp(-dot(d, d) * 0.16);
  p.xy += normalize(d + 0.001) * infl * 0.35;
  /* foreground pass: same formation, pulled toward the camera and
     enlarged so strands pass in front of the DOM composition */
  p.xy *= 1.0 + uDepth * 0.16;
  p.z += uDepth;
  p.x += uDepth * 0.22 * sin(sd.x * 6.2831 + uTime * 0.12);
  return p;
}
void main(){
  float s = position.x;
  float side = position.y;
  vec3 c = fibrePos(s, aSeed);
  vec3 c2 = fibrePos(min(s + 0.02, 1.0), aSeed);
  vec4 mv = modelViewMatrix * vec4(c, 1.0);
  vec4 mv2 = modelViewMatrix * vec4(c2, 1.0);
  vec2 tang = normalize(mv2.xy - mv.xy + vec2(0.0001));
  vec2 nrm = vec2(-tang.y, tang.x);
  float taper = mix(0.35, 1.0, sin(3.14159 * clamp(s, 0.02, 0.98)));
  mv.xy += nrm * side * uWidth * taper;
  gl_Position = projectionMatrix * mv;
  vS = s;
  vSeed = aSeed.z;
  vGlow = 0.55 + 0.45 * sin(s * 18.0 - uTime * 2.6 + aSeed.x * 6.2831);
}
`;

const FRAG = /* glsl */ `
precision highp float;
uniform vec3 uGold;
uniform vec3 uIvory;
uniform vec3 uAccent;
uniform float uAccentMix;
uniform float uBright;
uniform float uAlphaMul;
varying float vS;
varying float vSeed;
varying float vGlow;
void main(){
  float ends = smoothstep(0.0, 0.14, vS) * smoothstep(1.0, 0.82, vS);
  vec3 col = mix(uGold, uIvory, pow(vGlow, 3.0) * 0.75);
  col = mix(col, uAccent, uAccentMix * (0.35 + 0.65 * vSeed));
  float a = ends * (0.03 + 0.10 * vGlow) * uBright * uAlphaMul;
  gl_FragColor = vec4(col * (0.32 + 0.85 * vGlow) * uBright, a);
}
`;

const NODE_VERT = /* glsl */ `
attribute vec4 aSeed;
uniform float uTime;
uniform float uForm;
uniform float uSize;
varying float vA;
void main(){
  float a = aSeed.x * 6.2831 + uTime * 0.03 * (aSeed.w - 0.5);
  float r = 1.2 + aSeed.y * 5.2;
  vec3 p = vec3(cos(a) * r, (aSeed.z - 0.5) * 6.4 + sin(uTime * 0.4 + aSeed.x * 6.28) * 0.3, -1.5 - aSeed.w * 4.5);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float tw = 0.5 + 0.5 * sin(uTime * (0.7 + aSeed.w) + aSeed.x * 40.0);
  vA = 0.05 + 0.22 * tw;
  gl_PointSize = uSize * (0.6 + aSeed.z * 1.7) * (9.0 / -mv.z);
}
`;
const NODE_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uGold;
varying float vA;
void main(){
  vec2 d = gl_PointCoord - 0.5;
  float fall = smoothstep(0.5, 0.0, length(d));
  gl_FragColor = vec4(uGold * 0.9, fall * fall * vA);
}
`;

export default function EnergyFibres({
  shared,
  quality,
  running,
  layer = "back",
}: {
  shared: React.MutableRefObject<EfShared>;
  quality: "high" | "low";
  running: boolean;
  /** back = full scene behind DOM; front = near-camera strand pass
      composited above DOM (same timeline/camera/formation state) */
  layer?: "back" | "front";
}) {
  const front = layer === "front";
  const hostRef = useRef<HTMLDivElement | null>(null);
  const runRef = useRef(running);
  runRef.current = running;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const isMobile = window.innerWidth < 760;
    const FIBRES = front ? (quality === "high" ? 320 : 180) : quality === "high" ? 1750 : isMobile ? 800 : 1200;
    const SEG = front ? 30 : quality === "high" ? 36 : 26;

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: front,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x050505, front ? 0 : 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = front ? 1.0 : 0.94;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.028);
    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 60);

    /* ---- instanced fibre ribbons ---- */
    const base = new THREE.PlaneGeometry(1, 1, SEG, 1);
    const bp = base.attributes.position;
    for (let i = 0; i < bp.count; i++) {
      bp.setX(i, bp.getX(i) + 0.5); // s: 0..1
      bp.setY(i, bp.getY(i) * 2); // side: -1..1
    }
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute("position", base.attributes.position);
    const seeds = new Float32Array(FIBRES * 4);
    let rs = front ? 987654321 : 1234567;
    const rnd = () => {
      rs = (rs * 16807) % 2147483647;
      return (rs - 1) / 2147483646;
    };
    for (let i = 0; i < seeds.length; i++) seeds[i] = rnd();
    geo.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seeds, 4));
    geo.instanceCount = FIBRES;

    const uniforms = {
      uTime: { value: 0 },
      uForm: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uWidth: { value: front ? 0.017 : quality === "high" ? 0.011 : 0.014 },
      uDepth: { value: front ? 3.4 : 0 },
      uAlphaMul: { value: front ? 0.72 : 0.8 },
      uGold: { value: new THREE.Color("#d8b98a") },
      uIvory: { value: new THREE.Color("#fff6e3") },
      uAccent: { value: new THREE.Color("#d8b98a") },
      uAccentMix: { value: 0 },
      uBright: { value: 1 },
    };
    const fibreMat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const fibres = new THREE.Mesh(geo, fibreMat);
    fibres.frustumCulled = false;
    scene.add(fibres);

    /* ---- glowing nodes / bokeh dust ---- */
    const NODES = quality === "high" ? 850 : 420;
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(NODES * 3), 3));
    const nodeSeeds = new Float32Array(NODES * 4);
    for (let i = 0; i < nodeSeeds.length; i++) nodeSeeds[i] = rnd();
    nodeGeo.setAttribute("aSeed", new THREE.BufferAttribute(nodeSeeds, 4));
    const nodeUniforms = {
      uTime: uniforms.uTime,
      uForm: uniforms.uForm,
      uSize: { value: quality === "high" ? 10 : 13 },
      uGold: uniforms.uGold,
    };
    const nodes = new THREE.Points(
      nodeGeo,
      new THREE.ShaderMaterial({
        vertexShader: NODE_VERT,
        fragmentShader: NODE_FRAG,
        uniforms: nodeUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    nodes.frustumCulled = false;
    if (!front) scene.add(nodes);

    /* ---- central warm glow (node / iris heart) ---- */
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = glowCanvas.height = 128;
    const gctx = glowCanvas.getContext("2d")!;
    const grad = gctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, "rgba(255,244,214,1)");
    grad.addColorStop(0.35, "rgba(216,185,138,0.45)");
    grad.addColorStop(1, "rgba(216,185,138,0)");
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, 128, 128);
    const glowTex = new THREE.CanvasTexture(glowCanvas);
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 0,
      })
    );
    glow.position.set(0, 0, -1.4);
    if (!front) scene.add(glow);

    /* ---- bloom composer (multi-resolution Unreal) ---- */
    const composer = front ? null : new EffectComposer(renderer);
    const bloom = new UnrealBloomPass(
      new THREE.Vector2(640, 360),
      quality === "high" ? 0.26 : 0.22,
      0.55,
      0.62
    );
    if (composer) {
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(bloom);
      composer.addPass(new OutputPass());
    }

    const resize = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      const dpr = Math.min(window.devicePixelRatio || 1, quality === "high" ? 1.35 : 1.15);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h);
      composer?.setPixelRatio(dpr);
      composer?.setSize(w, h);
      bloom.setSize(Math.floor(w / 2), Math.floor(h / 2));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const accentTarget = new THREE.Color("#d8b98a");
    const clock = new THREE.Clock();
    let raf = 0;
    let disposed = false;
    const look = new THREE.Vector3();

    const tick = () => {
      if (disposed) return;
      raf = requestAnimationFrame(tick);
      if (!runRef.current) return;
      const t = clock.getElapsedTime();
      const p = THREE.MathUtils.clamp(shared.current.progress, 0, 1);
      uniforms.uTime.value = t;
      uniforms.uForm.value = formAt(p);
      uniforms.uPointer.value.lerp(
        new THREE.Vector2(shared.current.pointer.x, shared.current.pointer.y),
        0.045
      );
      accentTarget.set(shared.current.accent);
      (uniforms.uAccent.value as THREE.Color).lerp(accentTarget, 0.05);
      // accent strongest inside the six project environments
      const inProjects = THREE.MathUtils.smoothstep(p, 0.44, 0.5) * (1 - THREE.MathUtils.smoothstep(p, 0.79, 0.86));
      uniforms.uAccentMix.value = inProjects * 0.55;
      const formNow = uniforms.uForm.value;
      const densityComp = formNow < 0.6 ? 0.9 : formNow < 1.6 ? 0.52 : formNow < 2.6 ? 0.58 : formNow < 3.6 ? 0.3 : formNow < 4.6 ? 0.52 : formNow < 10.6 ? 0.62 : formNow < 11.4 ? 0.34 : 0.55;
      uniforms.uBright.value = densityComp * 0.82 * (0.95 + 0.3 * THREE.MathUtils.smoothstep(p, 0.9, 1));
      // glow heart: golden node (act 02) + iris centre (act 06)
      const nodeGlow = Math.exp(-Math.pow((p - 0.2) / 0.045, 2));
      const irisGlow = THREE.MathUtils.smoothstep(p, 0.93, 1);
      const g = Math.max(nodeGlow * 0.75, irisGlow);
      (glow.material as THREE.SpriteMaterial).opacity = g * 0.5;
      const gs = 1.8 + g * 4.2;
      glow.scale.set(gs, gs, 1);
      glow.position.x = THREE.MathUtils.lerp(0, 0, p);

      const [cx, cy, cz, lx, ly] = camFns.map((f) => f(p));
      const sway = Math.sin(t * 0.22) * 0.14;
      camera.position.set(cx + sway, cy + Math.cos(t * 0.18) * 0.08, cz);
      look.set(lx, ly, -1.2);
      camera.lookAt(look);
      if (composer) composer.render();
      else renderer.render(scene, camera);
    };
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      geo.dispose();
      base.dispose();
      fibreMat.dispose();
      nodeGeo.dispose();
      (nodes.material as THREE.Material).dispose();
      glowTex.dispose();
      (glow.material as THREE.Material).dispose();
      composer?.dispose();
      bloom.dispose();
      renderer.dispose();
      host.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quality, front]);

  return <div ref={hostRef} className="dk-ef-canvas" aria-hidden="true" />;
}
