"use client";

/**
 * ATLAS — scroll-bent editorial image planes.
 *
 * Original implementation of a general technique (DOM images mirrored by
 * WebGL planes that bow and colour-split with scroll velocity, with a
 * hover ripple), adapted to Atlas: obsidian/champagne identity, real demo
 * screenshots, the interactive arc kept as the projects chapter.
 * No template code, copy, palette or layout was copied.
 *
 * Engine choice: raw WebGL1, zero new dependencies. OGL would be a new
 * dependency for four textured quads; Three.js is already in the repo but
 * is not in the homepage bundle, and importing it for quads would cost
 * hundreds of kB. This file is the whole engine.
 *
 * Contract:
 * - Any <img data-bent> stays in the DOM (layout, alt text, SEO, fallback).
 * - One fixed, aria-hidden, pointer-events:none canvas draws a plane over
 *   each such image, synced from getBoundingClientRect every frame, so
 *   RTL reflow, resize and reveal transforms are followed automatically.
 * - The DOM image is hidden only after its texture is live (`.bent-live`);
 *   no WebGL / reduced motion / save-data => static images, no canvas.
 * - Velocity bend and RGB split are capped but pronounced (Mohamed asked
 *   for a stronger bend, 2026-12-16); hover ripple is gentle;
 *   DPR and segment counts are capped on small screens; drawing pauses
 *   when the tab is hidden or no plane is on screen; full disposal on
 *   unmount, and DOM images are restored if the context is lost.
 */

import { useEffect, useRef } from "react";
import { useLang } from "@/components/LanguageProvider";
import { PROJECTS, type Lang } from "./data";
import { IMG_PLACEHOLDER, useProjectImages } from "./lazyImages";

const VERT = `
attribute vec2 aPos;
uniform vec4 uRect;
uniform float uBend;
varying vec2 vUv;
varying float vShade;
void main() {
  vUv = aPos;
  vec2 p = uRect.xy + aPos * uRect.zw;
  float bow = sin(aPos.y * 3.14159265);
  vec2 c = uRect.xy + uRect.zw * 0.5;
  float lift = bow * uBend * 0.1;
  p = c + (p - c) * (1.0 + lift);
  p.y += (aPos.y - 0.5) * uBend * 0.028;
  p.x += bow * uBend * 0.015;
  vShade = bow * uBend;
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
varying vec2 vUv;
varying float vShade;
uniform sampler2D uTex;
uniform vec2 uCover;
uniform vec2 uCoverOff;
uniform float uSplit;
uniform vec2 uMouse;
uniform float uHover;
uniform float uTime;
uniform vec2 uSize;
uniform float uFade;
void main() {
  vec2 p = (vUv - 0.5) * uSize;
  vec2 b = uSize * 0.5 - 1.0;
  float r = 18.0;
  vec2 q = abs(p) - (b - r);
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  float alpha = (1.0 - smoothstep(-1.0, 1.0, d)) * uFade;
  if (alpha < 0.004) discard;
  vec2 asp = vec2(uSize.x / max(uSize.y, 1.0), 1.0);
  vec2 dv = (vUv - uMouse) * asp;
  float dist = length(dv);
  float wave = sin(dist * 26.0 - uTime * 7.0) * exp(-dist * 3.2) * uHover;
  vec2 uv = vUv + (dv / max(dist, 0.0001)) * wave * 0.013;
  uv = uCoverOff + uv * uCover;
  vec2 off = vec2(0.0, uSplit);
  vec3 col;
  col.r = texture2D(uTex, uv + off).r;
  col.g = texture2D(uTex, uv).g;
  col.b = texture2D(uTex, uv - off).b;
  col *= 1.0 + vShade * 0.16;
  float edge = smoothstep(1.6, 0.4, abs(d + 0.8));
  col = mix(col, vec3(0.847, 0.725, 0.541), edge * 0.5);
  gl_FragColor = vec4(col, alpha);
}`;

type Plane = {
  img: HTMLImageElement;
  tex: WebGLTexture;
  src: string;
  ready: boolean;
  fade: number;
  hover: number;
  hoverTarget: number;
  mouse: [number, number];
  posY: number;
};

export default function BentPlanes() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      canvas.style.display = "none";
      return;
    }
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) {
      canvas.style.display = "none";
      return;
    }

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    }) as WebGLRenderingContext | null;
    if (!gl) {
      canvas.style.display = "none";
      return; // static DOM images remain
    }

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uRect = U("uRect"), uBend = U("uBend"), uCover = U("uCover"),
      uCoverOff = U("uCoverOff"), uSplit = U("uSplit"), uMouse = U("uMouse"),
      uHover = U("uHover"), uTime = U("uTime"), uSize = U("uSize"), uFade = U("uFade");

    /* Segmented grid, built once. Fewer segments on small screens. */
    const seg = window.innerWidth < 820 ? 14 : 28;
    const verts: number[] = [];
    const idx: number[] = [];
    for (let y = 0; y <= seg; y++)
      for (let x = 0; x <= seg; x++) verts.push(x / seg, y / seg);
    for (let y = 0; y < seg; y++)
      for (let x = 0; x < seg; x++) {
        const a = y * (seg + 1) + x, b = a + 1, c = a + seg + 1, d = c + 1;
        idx.push(a, b, c, b, d, c);
      }
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

    const planes: Plane[] = Array.from(
      document.querySelectorAll<HTMLImageElement>("img[data-bent]")
    ).map((img) => ({
      img,
      tex: gl.createTexture()!,
      src: "",
      ready: false,
      fade: 0,
      hover: 0,
      hoverTarget: 0,
      mouse: [0.5, 0.5],
      posY: Math.min(Math.max(parseFloat(img.dataset.pos || "0"), 0), 1),
    }));
    if (!planes.length) return;

    let vw = 0, vh = 0;
    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, vw < 820 ? 1.5 : 1.75);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const uploadIfNeeded = (pl: Plane) => {
      const { img } = pl;
      const src = img.currentSrc || img.src;
      if (!src || src === pl.src) return;
      if (!img.complete || img.naturalWidth < 3) return; // placeholder / loading
      gl.bindTexture(gl.TEXTURE_2D, pl.tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      } catch {
        return; // tainted/undecodable: DOM image stays visible
      }
      const first = !pl.ready;
      pl.src = src;
      pl.ready = true;
      if (first) img.classList.add("bent-live");
      else pl.fade = Math.min(pl.fade, 0.35); // gentle re-fade on image swap
    };

    let raf = 0;
    let running = true;
    let lastY = window.scrollY;
    let vel = 0;
    let bend = 0;
    let time = 0;
    let lastT = performance.now();

    const frame = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - lastT) / 1000, 0.05);
      lastT = now;
      time += dt;

      const y = window.scrollY;
      const inst = y - lastY;
      lastY = y;
      vel += (inst - vel) * 0.17;
      const target = Math.max(-1, Math.min(1, vel / 23));
      bend += (target - bend) * 0.18;
      if (Math.abs(bend) < 0.0005) bend = 0;

      /* Skip the draw entirely when nothing is on screen and settled. */
      let anyVisible = false;
      const rects = planes.map((pl) => {
        uploadIfNeeded(pl);
        const r = pl.img.getBoundingClientRect();
        if (pl.ready && r.bottom > -80 && r.top < vh + 80 && r.width > 4) anyVisible = true;
        return r;
      });
      if (!anyVisible && bend === 0) return;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const split = bend * (vw < 820 ? 0.005 : 0.009);
      gl.uniform1f(uBend, bend);
      gl.uniform1f(uSplit, split);
      gl.uniform1f(uTime, time);

      planes.forEach((pl, i) => {
        if (!pl.ready) return;
        const r = rects[i];
        if (r.bottom < -80 || r.top > vh + 80 || r.width < 4) return;
        pl.fade += (1 - pl.fade) * 0.09;
        pl.hover += (pl.hoverTarget - pl.hover) * 0.09;

        const ia = pl.img.naturalWidth / Math.max(pl.img.naturalHeight, 1);
        const ra = r.width / Math.max(r.height, 1);
        let cx = 1, cy = 1, ox = 0, oy = 0;
        if (ia > ra) { cx = ra / ia; ox = (1 - cx) / 2; }
        else { cy = ia / ra; oy = (1 - cy) * (1 - pl.posY); }

        gl.bindTexture(gl.TEXTURE_2D, pl.tex);
        gl.uniform4f(
          uRect,
          (r.left / vw) * 2 - 1,
          1 - ((r.top + r.height) / vh) * 2,
          (r.width / vw) * 2,
          (r.height / vh) * 2
        );
        gl.uniform2f(uCover, cx, cy);
        gl.uniform2f(uCoverOff, ox, oy);
        gl.uniform2f(uMouse, pl.mouse[0], pl.mouse[1]);
        gl.uniform1f(uHover, pl.hover);
        gl.uniform2f(uSize, r.width, r.height);
        gl.uniform1f(uFade, pl.fade);
        gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
      });
    };
    raf = requestAnimationFrame(frame);

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      for (const pl of planes) {
        const r = pl.img.getBoundingClientRect();
        const inside =
          e.clientX >= r.left && e.clientX <= r.right &&
          e.clientY >= r.top && e.clientY <= r.bottom;
        pl.hoverTarget = inside ? 1 : 0;
        if (inside) {
          pl.mouse = [
            (e.clientX - r.left) / Math.max(r.width, 1),
            1 - (e.clientY - r.top) / Math.max(r.height, 1),
          ];
        }
      }
    };
    const onVis = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        lastY = window.scrollY;
        lastT = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    const onLost = (e: Event) => {
      e.preventDefault();
      running = false;
      cancelAnimationFrame(raf);
      planes.forEach((pl) => pl.img.classList.remove("bent-live"));
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("webglcontextlost", onLost);
      planes.forEach((pl) => {
        pl.img.classList.remove("bent-live");
        gl.deleteTexture(pl.tex);
      });
      gl.deleteBuffer(vbo);
      gl.deleteBuffer(ibo);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <canvas ref={canvasRef} className="dk-bent-canvas" aria-hidden="true" />;
}

/**
 * Editorial figure whose screenshot becomes a bent plane.
 * The DOM <img> (real demo screenshot) carries layout, alt text and the
 * no-WebGL fallback; the caption sits above the canvas.
 */
export function PlaneFigure({
  projectId,
  className = "",
}: {
  projectId: string;
  className?: string;
}) {
  const { lang } = useLang();
  const l = (lang === "ar" || lang === "fr" ? lang : "en") as Lang;
  const ref = useRef<HTMLAnchorElement | null>(null);
  const images = useProjectImages(ref);
  const project = PROJECTS.find((p) => p.id === projectId) ?? PROJECTS[0];
  const idx = PROJECTS.indexOf(project);

  return (
    <a
      ref={ref}
      className={`dk-plane ${className}`}
      href={project.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.name} — ${project.blurb[l]}`}
    >
      <figure>
        <span className="dk-plane-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-bent=""
            data-pos="0"
            src={images?.[project.id]?.shot ?? IMG_PLACEHOLDER}
            alt={`${project.name} website preview`}
            loading="lazy"
            draggable={false}
          />
        </span>
        <figcaption>
          <span>
            {String(idx + 1).padStart(2, "0")} · {project.cat[l]}
          </span>
          <strong>{project.name}</strong>
          <span className="dk-plane-arrow" aria-hidden="true">↗</span>
        </figcaption>
      </figure>
    </a>
  );
}
