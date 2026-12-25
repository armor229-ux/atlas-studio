/**
 * Hero scene — a faithful re-implementation of voyc.ai's React Three Fiber
 * hero stage (decompiled from chunk 24-p7k439sbv5.js, modules 70055/76490),
 * ported to plain three.js r186. Every constant, easing curve and layout
 * rule below is lifted verbatim from the reference.
 *
 * Scene composition:
 *  - backdrop plane (halftone dots only, revealed by the cursor aura)
 *  - two skinned human figures (mirrored) with a custom halftone material
 *  - figures gesture conversationally: GLB clip (9.33s) eased-in, held, then
 *    reset on a 16.27s cycle, left/right offset by half a cycle; procedural
 *    breathing/neck/head rotation layered on top
 *  - damped mouse parallax sways the figures (right one lags)
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { clone as skeletonClone } from "three/examples/jsm/utils/SkeletonUtils.js";
import { VERTEX_SHADER, FRAGMENT_SHADER } from "./shaders";

/* ------------------------------------------------------------------ *
 * Constants — verbatim from the reference bundle
 * ------------------------------------------------------------------ */

// stage.tsx
const CAMERA = { fov: 35, position: [0, -0.1, 1.16] as const, near: 0.1, far: 1000 };

// frontHero.panel.ts — POINTER
const POINTER = {
  sway: 0.05,
  tilt: 0, // "lean (lens)"
  mirror: false,
  pivot: 1,
  damping: 2.2,
  lag: 1,
  speedBoost: 0,
};

// frontHero.panel.ts — LAYOUT (desktop + mobile variants)
const LAYOUT = {
  offset: 0.06,
  y: -0.1,
  z: 0,
  scale: 1,
  rotationL: -0.61,
  rotationR: -0.35,
  mobile: { offset: 0.1, rotationL: -0.61, rotationR: -0.35, y: -0.1, scale: 1 },
};

// figure timing constants (frontHero.tsx)
const CLIP_WEIGHT = 0.35; // et
const HOLD = -1.6; // er — shortens the full cycle
const EASE = 0.8; // en — parabolic ease-in length
const NODS = [2.4, 6.9]; // ei — head nod bump positions in the half-cycle
const NOD_AMP = 2; // ea — degrees
const SWAY_PERIOD = 4.5; // es — breathing sway period, seconds

// eo(t, p): smooth double-sine driver for the neck
const eo = (t: number, p: number) => Math.sin(0.37 * t + p) + 0.6 * Math.sin(0.61 * t + 1.7 * p);
// el(x): parabolic ease-in then linear
const el = (x: number) => (x < EASE ? Math.max(x, 0) ** 2 / (2 * EASE) : x - EASE / 2);

// frontHero.material.ts — hero palette (f)
const HERO_UNIFORMS = () => ({
  uColor: { value: new THREE.Color("#E6E6EF") },
  uColorLight: { value: new THREE.Color("#DFDDF2") },
  uLightDir: { value: new THREE.Vector3(0, 1, 1) },
  uWarm: { value: new THREE.Color("#FFCEB6") },
  uFaceAnchor: { value: new THREE.Vector3(-0.0125, 1.4506, 0.2031) },
  uFaceRadius: { value: 0.18 },
  uFaceStrength: { value: 1 },
  uHandAnchor: { value: new THREE.Vector3(0.1075, 1.1506, 0.2631) },
  uHandRadius: { value: 0.325 },
  uHandStrength: { value: 1.5 },
  uRim: { value: new THREE.Color("#FFFFFF") },
  uRimPower: { value: 2.5 },
  uRimStrength: { value: 0.6 },
  uDotColor: { value: new THREE.Color("#FFFFFF") },
  uDotStrength: { value: 1 },
  uDotPitch: { value: 0.0035316 },
  uDotScale: { value: 0.437 },
  uDotAngle: { value: 30 },
  uDotSoftness: { value: 0.25 },
  uDotLow: { value: 0.8 },
  uDotHigh: { value: 1 },
  uDotSizeVar: { value: 0 },
  uDotFade: { value: 1 },
  uDotBlur: { value: 0 },
  uDotBlurFade: { value: 1 },
  uPixelRatio: { value: 1 },
  uUnitPx: { value: 1 },
  uTime: { value: 0 },
  uWaveDir: { value: new THREE.Vector3(0, 1, 0) },
  uWaveScale: { value: 3.52 },
  uWaveSpeed: { value: 0.15 },
  uWaveAmp: { value: 0.6 },
  uWaveSharp: { value: 1 },
  uFlowDir: { value: new THREE.Vector3(0.4, 1, 0.7) },
  uFlowScale: { value: 10 },
  uFlowSpeed: { value: 1.5 },
  uFlowAmp: { value: 1 },
  uMotionAdd: { value: 0 },
  uMouse: { value: new THREE.Vector2(-1e4, -1e4) },
  uMouseRadius: { value: 0.5 },
  uMouseSwell: { value: 0.5 },
  uMouseInk: { value: 0.2 },
  uRippleFreq: { value: 1 },
  uRippleSpeed: { value: 0 },
  uMouseBoost: { value: 1 },
});

// backdrop palette overrides (m)
const BACKDROP_UNIFORMS = {
  uDotColor: { value: new THREE.Color("#000000") },
  uDotStrength: { value: 0.3 },
  uBackdropInk: { value: 0 },
  uDotScale: { value: 1 },
  uDotSizeVar: { value: 1 },
  uMouseSwell: { value: 1.75 },
};

// footer figure palette overrides (p) — gray halftone ghosts on the black footer
const FOOTER_UNIFORMS = {
  uColor: { value: new THREE.Color("#6D6D6D") },
  uColorLight: { value: new THREE.Color("#6D6D6D") },
  uWarm: { value: new THREE.Color("#787878") },
  uRim: { value: new THREE.Color("#6D6D6D") },
  uDotColor: { value: new THREE.Color("#ADADAD") },
  uDotStrength: { value: 0.6 },
  uDotPitch: { value: 0.0035316 },
  uDotLow: { value: 0.15 },
  uDotHigh: { value: 0.19 },
  uDotBlur: { value: 4 },
  uDotBlurFade: { value: 1 },
};

// footer backdrop palette overrides (g) — white dots
const FOOTER_BACKDROP_UNIFORMS = {
  uDotColor: { value: new THREE.Color("#FFFFFF") },
  uDotStrength: { value: 0.3 },
  uBackdropInk: { value: 0 },
  uDotScale: { value: 1 },
  uDotSizeVar: { value: 1 },
  uMouseSwell: { value: 1.75 },
};

const DEFINES = { DOTS: true, WAVE: false, FLOW: true, MOUSE: true, RIPPLE: false, DOT_BLUR: true };

// deep-copy a uniform override bag so each material owns its Color/Vector values
function cloneUniforms(src: Record<string, { value: unknown }>) {
  const out: Record<string, { value: unknown }> = {};
  for (const [k, v] of Object.entries(src)) {
    const val = v.value;
    out[k] = { value: val instanceof THREE.Color ? val.clone() : val };
  }
  return out;
}

/* ------------------------------------------------------------------ *
 * Figure — one gesturing human
 * ------------------------------------------------------------------ */

interface Figure {
  root: THREE.Group; // outer group the stage positions/rotates (mouse sway)
  update: (elapsed: number, still: boolean) => void;
}

function createFigure(
  scene: THREE.Object3D,
  material: THREE.Material,
  clip: THREE.AnimationClip,
  turn: number,
): Figure {
  // apply the halftone material to every mesh
  scene.traverse((o) => {
    if (o instanceof THREE.Mesh) o.material = material;
  });
  scene.updateMatrixWorld(true);
  // centre the model on its bbox so rotations pivot around the middle
  const center = new THREE.Box3().setFromObject(scene)
    .getCenter(new THREE.Vector3()).multiplyScalar(-1);

  const mixer = new THREE.AnimationMixer(scene);
  mixer.clipAction(clip).play().setEffectiveWeight(CLIP_WEIGHT);

  const bone = (name: string) => {
    const b = scene.getObjectByName(name)!;
    return { bone: b, rest: b.quaternion.clone() };
  };
  const bones = {
    chest: bone("spine3"),
    shoulderL: bone("l_shoulder"),
    shoulderR: bone("r_shoulder"),
    neck: bone("neck1"),
    head: bone("head"),
  };

  const _euler = new THREE.Euler();
  const _quat = new THREE.Quaternion();
  const halfCycle = clip.duration + EASE / 2 + HOLD; // ~8.13s

  const update = (elapsed: number, still: boolean) => {
    const r = elapsed + turn * halfCycle;
    const n = r % (2 * halfCycle);
    mixer.setTime(still ? 0 : Math.min(el(n), clip.duration));

    const k = still ? 0 : THREE.MathUtils.DEG2RAD;
    const set = (b: { bone: THREE.Object3D; rest: THREE.Quaternion }, x: number, y: number, z: number) =>
      b.bone.quaternion.copy(b.rest).multiply(_quat.setFromEuler(_euler.set(x * k, y * k, z * k)));

    // slow breathing sway
    const c = Math.sin((2 * Math.PI * r) / SWAY_PERIOD);
    set(bones.chest, -0.5 * c, 0, 0);
    set(bones.shoulderL, 0, 0, 0.5 * c);
    set(bones.shoulderR, 0, 0, -0.5 * c);
    // neck drifts on a double sine
    set(bones.neck, 1.2 * eo(r, 0), 1.8 * eo(r, 2.1), eo(r, 4.3));
    // head nods: two raised-cosine bumps, offset half a cycle from the clip
    const f = el((n + halfCycle) % (2 * halfCycle));
    set(
      bones.head,
      NOD_AMP * NODS.reduce((acc, t) => acc + Math.sin(Math.PI * THREE.MathUtils.clamp(f - t, 0, 1)) ** 2, 0),
      0,
      0,
    );
  };

  const root = new THREE.Group();
  const inner = new THREE.Group();
  inner.position.copy(center);
  inner.add(scene);
  root.add(inner);
  return { root, update };
}

/* ------------------------------------------------------------------ *
 * Layout extent — verbatim ef()
 *
 * Finds the on-screen inner edge of the (rotated, mirrored) vertex cloud
 * so each figure hugs the hero copy without overlapping it.
 * ------------------------------------------------------------------ */

const vertexCloudCache = new WeakMap<THREE.Object3D, Float32Array>();

function centeredVertexCloud(root: THREE.Object3D): Float32Array {
  const cached = vertexCloudCache.get(root);
  if (cached) return cached;
  const pts: number[] = [];
  const m = new THREE.Matrix4();
  const v = new THREE.Vector3();
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    m.identity();
    let p: THREE.Object3D | null = o;
    while (p && p !== root) {
      p.updateMatrix();
      m.premultiply(p.matrix);
      p = p.parent;
    }
    const { position } = o.geometry.attributes;
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i).applyMatrix4(m);
      pts.push(v.x, v.y, v.z);
    }
  });
  const arr = new Float32Array(pts);
  const c = new THREE.Box3().setFromArray(arr).getCenter(new THREE.Vector3());
  for (let i = 0; i < arr.length; i += 3) {
    arr[i] -= c.x;
    arr[i + 1] -= c.y;
    arr[i + 2] -= c.z;
  }
  vertexCloudCache.set(root, arr);
  return arr;
}

function extent(
  cloud: Float32Array,
  rotation: number,
  mirror: number,
  opts: { copyHalf: number; scale: number; y: number; z: number; camera: THREE.PerspectiveCamera },
): number {
  const { copyHalf, scale, y, z, camera } = opts;
  const l = Math.PI * rotation;
  const u = Math.cos(l);
  const c = Math.sin(l);
  const d = camera.position.length();
  const h = -camera.position.y / d;
  const f = -camera.position.z / d;
  let p = -Infinity;
  for (let i = 0; i < cloud.length; i += 3) {
    const x = cloud[i];
    const zMir = mirror * cloud[i + 2];
    const m = scale * (x * u + zMir * c);
    const g = copyHalf * (1 + ((y + scale * cloud[i + 1]) * h + (z + scale * (zMir * u - x * c)) * f) / d) - mirror * m;
    if (g > p) p = g;
  }
  return p;
}

/* ------------------------------------------------------------------ *
 * HeroStage — owns the renderer and the frame loop
 * ------------------------------------------------------------------ */

export class HeroStage {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private figureMat: THREE.ShaderMaterial;
  private backdropMat: THREE.ShaderMaterial;
  // manual clock (THREE.Clock semantics; Clock is deprecated in r186)
  private t0 = 0;
  private tLast = 0;
  private elapsed = 0;
  private raf = 0;
  private running = false;
  private inViewport = false;
  private disposed = false;

  private left?: Figure;
  private right?: Figure;
  private leftRoot = new THREE.Group();
  private rightRoot = new THREE.Group();
  private cloud?: Float32Array;
  private backdrop!: THREE.Mesh;
  private layoutY = 0;
  private layoutZ = 0;
  private _pv = new THREE.Vector3();

  // pointer state (panel POINTER)
  private ptr = { cx: -1e4, cy: -1e4, moved: 0 };
  private swayState = { lx: 0, ly: 0, rx: 0, ry: 0, speed: 0 };
  private canvasRect = { top: 0, left: 0, width: 1, height: 1 };

  // viewport bookkeeping (R3F semantics)
  private size = { width: 1, height: 1 };
  private factor = 1; // css px per world unit at the origin plane
  private copyWidth = 0; // #front-hero-copy width in css px (0 until measured)
  private dpr: number;
  private loweredDpr = false;
  private fpsAccum = 0;
  private fpsFrames = 0;

  private reducedMotion = false;
  private readonly onCleanup: (() => void)[] = [];

  constructor(
    private canvas: HTMLCanvasElement,
    private getCopyWidth: () => number,
    private onModelFailed?: () => void,
    private mode: "hero" | "footer" = "hero",
  ) {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    this.dpr = coarse ? 2 : 1.5;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !coarse,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.setClearColor(0, 0);
    this.renderer.setPixelRatio(this.dpr);
    // R3F defaults: sRGB output + ACES tone mapping (raw shaders ignore
    // tone mapping chunks, matching the reference's ShaderMaterial output)
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;

    this.camera = new THREE.PerspectiveCamera(CAMERA.fov, 1, CAMERA.near, CAMERA.far);
    this.camera.position.set(...CAMERA.position);
    this.camera.lookAt(0, 0, 0);
    this.camera.updateProjectionMatrix();

    this.figureMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: true,
      defines: { ...DEFINES },
      uniforms: HERO_UNIFORMS(),
    });
    this.backdropMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      defines: { ...DEFINES, BACKDROP: true },
      uniforms: { ...HERO_UNIFORMS(), ...BACKDROP_UNIFORMS },
    });
    if (this.mode === "footer") {
      // v(p) and b({ ...p, ...g }) — footer palette, same shaders/defines
      Object.assign(this.figureMat.uniforms, cloneUniforms(FOOTER_UNIFORMS));
      Object.assign(this.backdropMat.uniforms, cloneUniforms(FOOTER_UNIFORMS), cloneUniforms(FOOTER_BACKDROP_UNIFORMS));
    }

    // backdrop plane, oversized 1.5x so dots bleed past the frame
    this.backdrop = new THREE.Mesh(new THREE.PlaneGeometry(), this.backdropMat);
    this.backdrop.renderOrder = -1;
    this.scene.add(this.backdrop);
    this.scene.add(this.leftRoot, this.rightRoot);

    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    this.setupObservers();
    this.loadModel();
    this.resize();
    // no unconditional start: the IntersectionObserver starts the loop
    // only when the canvas is actually on screen (footer stage included)
    this.syncLoop();
  }

  /* ---------------- observers ---------------- */

  private setupObservers() {
    const canvas = this.canvas;

    const updateRect = () => {
      const r = canvas.getBoundingClientRect();
      this.canvasRect.top = r.top;
      this.canvasRect.left = r.left;
      this.canvasRect.width = r.width;
      this.canvasRect.height = r.height;
    };
    updateRect();

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const p = this.ptr;
      if (p.cx > -1e3) p.moved += Math.hypot(e.clientX - p.cx, e.clientY - p.cy);
      p.cx = e.clientX;
      p.cy = e.clientY;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    this.onCleanup.push(() => window.removeEventListener("pointermove", onPointer));

    const onScrollOrResize = () => updateRect();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    this.onCleanup.push(() => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    });

    const ro = new ResizeObserver(() => this.resize());
    ro.observe(canvas.parentElement ?? canvas);
    this.onCleanup.push(() => ro.disconnect());

    // frameloop gating: pause when offscreen or tab hidden (Stage.tsx)
    const io = new IntersectionObserver(([entry]) => {
      this.inViewport = entry.isIntersecting;
      this.syncLoop();
    });
    io.observe(canvas);
    this.onCleanup.push(() => io.disconnect());

    // document visibility is separate from viewport visibility:
    // returning to the tab must not restart an offscreen stage
    const onVis = () => this.syncLoop();
    document.addEventListener("visibilitychange", onVis);
    this.onCleanup.push(() => document.removeEventListener("visibilitychange", onVis));
  }

  /* ---------------- model ---------------- */

  private loadModel() {
    const draco = new DRACOLoader();
    draco.setDecoderPath("/assets/draco/");
    const loader = new GLTFLoader();
    loader.setDRACOLoader(draco);
    loader.load(
      "/assets/models/human_v5.lite.glb",
      (gltf) => {
        if (this.disposed) return;
        const clip = gltf.animations[0];
        this.left = createFigure(skeletonClone(gltf.scene), this.figureMat, clip, 0);
        this.right = createFigure(skeletonClone(gltf.scene), this.figureMat, clip, 1);
        this.cloud = centeredVertexCloud(gltf.scene);
        this.layout();
        this.leftRoot.add(this.left.root);
        this.rightRoot.add(this.right.root);
        // reduced motion renders single frames; draw one with the model
        if (this.reducedMotion) this.syncLoop();
      },
      undefined,
      () => {
        // model failed — let the wrapper show the static capture
        this.onModelFailed?.();
      },
    );
  }

  /* ---------------- viewport / layout ---------------- */

  private resize() {
    const parent = this.canvas.parentElement ?? this.canvas;
    const w = Math.max(parent.clientWidth, 1);
    const h = Math.max(parent.clientHeight, 1);
    this.size = { width: w, height: h };
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    // R3F viewport: world height at the origin plane
    const distance = this.camera.position.length(); // distance to (0,0,0)
    const worldH = 2 * Math.tan((this.camera.fov * Math.PI) / 360) * distance;
    this.factor = h / worldH;
    this.layout();
    if (this.reducedMotion) this.syncLoop();
  }

  private layout() {
    if (!this.left || !this.right || !this.cloud) return;
    const vw = this.size.width / this.factor;
    const vh = this.size.height / this.factor;
    const aspect = vw / vh;

    // blend mobile -> desktop layout between aspect .5 and 1.3
    const q = THREE.MathUtils.smoothstep(aspect, 0.5, 1.3);
    const X = (a: number, b: number) => THREE.MathUtils.lerp(a, b, q);
    const offset = X(LAYOUT.mobile.offset, LAYOUT.offset);
    const rotationL = X(LAYOUT.mobile.rotationL, LAYOUT.rotationL);
    const rotationR = X(LAYOUT.mobile.rotationR, LAYOUT.rotationR);
    const y = X(LAYOUT.mobile.y, LAYOUT.y);
    const scale = X(LAYOUT.mobile.scale, LAYOUT.scale);
    const { z } = LAYOUT;

    this.copyWidth = this.getCopyWidth();

    let xL: number, xR: number;
    if (this.mode === "footer") {
      // footer: no #front-hero-copy — the reference falls back to a fixed
      // 480px copy column (min'd with the canvas width - 32px)
      const copyHalf = Math.min(480, this.size.width - 32) / 2 / this.factor;
      const opts = { copyHalf, scale, y, z, camera: this.camera };
      xL = extent(this.cloud, rotationL, -1, opts) - offset;
      xR = extent(this.cloud, rotationR, 1, opts) - offset;
    } else if (!this.copyWidth) {
      // copy not measured yet — the reference falls back to .22
      xL = xR = 0.22;
    } else {
      const copyHalf = (this.copyWidth || Math.min(480, this.size.width - 32)) / 2 / this.factor;
      const opts = { copyHalf, scale, y, z, camera: this.camera };
      xL = extent(this.cloud, rotationL, -1, opts) - offset;
      xR = extent(this.cloud, rotationR, 1, opts) - offset;
    }

    this.layoutY = y;
    this.layoutZ = z;
    const place = (fig: Figure, x: number, rotation: number, mirrorZ: boolean) => {
      fig.root.position.set(x, y, z);
      fig.root.rotation.y = Math.PI * rotation;
      fig.root.scale.set(scale, scale, mirrorZ ? -scale : scale);
    };
    place(this.left, -xL, rotationL, true);
    place(this.right, xR, rotationR, false);

    // backdrop covers 1.5x the viewport
    this.backdrop.scale.set(1.5 * vw, 1.5 * vh, 1);
  }

  /* ---------------- frame loop ---------------- */

  private syncLoop() {
    const shouldRun = this.inViewport && !document.hidden;
    if (shouldRun && !this.running) this.start();
    else if (!shouldRun && this.running) this.stop();
  }

  private start() {
    if (this.running || this.disposed) return;
    this.running = true;
    const loop = () => {
      if (!this.running) return;
      this.raf = requestAnimationFrame(loop);
      this.frame();
      // reduced motion: one static frame, then stop until re-triggered
      // (model load / resize / re-entering the viewport calls syncLoop)
      if (this.reducedMotion) this.stop();
    };
    this.raf = requestAnimationFrame(loop);
  }

  private stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  private frame() {
    const now = performance.now();
    if (!this.t0) {
      this.t0 = now;
      this.tLast = now;
    }
    const dt = Math.min((now - this.tLast) / 1000, 0.1);
    this.tLast = now;
    this.elapsed += dt;
    const elapsed = this.elapsed;

    // shared uniforms
    this.figureMat.uniforms.uTime.value = elapsed;
    this.figureMat.uniforms.uPixelRatio.value = this.dpr;
    this.figureMat.uniforms.uUnitPx.value = this.factor;
    this.backdropMat.uniforms.uTime.value = elapsed;
    this.backdropMat.uniforms.uPixelRatio.value = this.dpr;
    this.backdropMat.uniforms.uUnitPx.value = this.factor;

    // pointer → canvas-space mouse, damped sway targets
    const { cx, cy } = this.ptr;
    const r = this.canvasRect;
    const mx = cx - r.left;
    const my = r.height - (cy - r.top);
    this.figureMat.uniforms.uMouse.value.set(mx, my);
    this.backdropMat.uniforms.uMouse.value.set(mx, my);

    const s = this.swayState;
    const speed = this.ptr.moved / Math.max(dt, 1e-4) / 2500;
    this.ptr.moved = 0;
    s.speed = THREE.MathUtils.damp(s.speed, Math.min(speed, 1), 4, dt);
    this.figureMat.uniforms.uMouseBoost.value = 1 + s.speed * POINTER.speedBoost;
    this.backdropMat.uniforms.uMouseBoost.value = 1 + s.speed * POINTER.speedBoost;

    const active = this.reducedMotion || cx < -1e3 ? 0 : 1;
    const nx = (mx / r.width) * 2 - 1;
    const ny = (my / r.height) * 2 - 1;
    s.lx = THREE.MathUtils.damp(s.lx, nx * active, POINTER.damping, dt);
    s.ly = THREE.MathUtils.damp(s.ly, ny * active, POINTER.damping, dt);
    s.rx = THREE.MathUtils.damp(s.rx, nx * active, POINTER.damping * POINTER.lag, dt);
    s.ry = THREE.MathUtils.damp(s.ry, ny * active, POINTER.damping * POINTER.lag, dt);

    // figure groups sway with the pointer; pivot compensation keeps them anchored
    const pivotComp = (g: THREE.Group, x: number) => {
      g.position
        .set(x, this.layoutY, this.layoutZ)
        .applyEuler(g.rotation)
        .sub(this._pv.set(x, this.layoutY, this.layoutZ))
        .multiplyScalar(-POINTER.pivot);
    };
    if (this.left) {
      this.left.update(elapsed, this.reducedMotion);
      this.leftRoot.rotation.y = Math.PI * POINTER.sway * s.lx;
      this.leftRoot.rotation.x = Math.PI * POINTER.tilt * s.ly;
      pivotComp(this.leftRoot, this.left.root.position.x);
    }
    if (this.right) {
      this.right.update(elapsed, this.reducedMotion);
      const dir = POINTER.mirror ? -1 : 1;
      this.rightRoot.rotation.y = Math.PI * POINTER.sway * dir * s.rx;
      this.rightRoot.rotation.x = Math.PI * POINTER.tilt * s.ry;
      pivotComp(this.rightRoot, this.right.root.position.x);
    }

    this.renderer.render(this.scene, this.camera);

    // PerformanceMonitor equivalent: one-shot dpr decline below 45fps
    if (!this.loweredDpr) {
      this.fpsAccum += dt;
      this.fpsFrames++;
      if (this.fpsFrames >= 90) {
        const fps = this.fpsFrames / this.fpsAccum;
        if (fps < 45) {
          const coarse = window.matchMedia("(pointer: coarse)").matches;
          this.dpr = Math.max(coarse ? 1.5 : 1, 0.8 * this.dpr);
          this.renderer.setPixelRatio(this.dpr);
          this.loweredDpr = true;
        }
        this.fpsAccum = 0;
        this.fpsFrames = 0;
      }
    }
  }

  /** re-run layout when #front-hero-copy resizes */
  onCopyResize() {
    this.layout();
  }

  dispose() {
    this.disposed = true;
    this.stop();
    this.onCleanup.forEach((fn) => fn());
    this.figureMat.dispose();
    this.backdropMat.dispose();
    this.renderer.dispose();
  }
}
