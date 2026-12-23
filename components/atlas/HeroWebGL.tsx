"use client";

/**
 * Original WebGL hero for Atlas Studio: two facing halftone busts with
 * raised hands, orbital arcs and grain, shaded in warm grey /
 * peach / violet pastel. Geometry is an original SDF composition
 * (ellipses + capsules, smooth-unioned); no reference imagery, code or
 * assets are traced or reused. Pauses offscreen, DPR-capped, static
 * frame under prefers-reduced-motion, CSS gradient fallback if WebGL
 * is unavailable.
 */
import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uIntro;

float smin(float a, float b, float k){
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
float sdEllipse(vec2 p, vec2 c, vec2 r){
  vec2 q = (p - c) / r;
  float k0 = length(q);
  float k1 = length(q / r);
  return k0 * (k0 - 1.0) / max(k1, 0.0001);
}
float sdCapsule(vec2 p, vec2 a, vec2 b, float r){
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - r;
}
vec2 rot(vec2 p, float a){
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c) * p;
}

/* One facing bust + raised hand in mirrored space.
   q.x = distance from centre axis (desktop 0..0.8), q.y = -0.5..0.5.
   Proportions measured from the reference captures: round cranium,
   short thick neck, broad cropped shoulder, large open palm. */
float bust(vec2 q){
  float d = sdEllipse(q, vec2(0.520, 0.155), vec2(0.155, 0.155));        // cranium
  d = smin(d, sdEllipse(q, vec2(0.455, 0.095), vec2(0.088, 0.135)), 0.035); // forehead/face
  d = smin(d, sdCapsule(q, vec2(0.408, 0.052), vec2(0.380, 0.020), 0.011), 0.010); // nose bridge->tip
  d = smin(d, sdEllipse(q, vec2(0.395, -0.036), vec2(0.022, 0.016)), 0.010); // lips
  d = smin(d, sdEllipse(q, vec2(0.408, -0.086), vec2(0.038, 0.032)), 0.016);  // chin
  d = smin(d, sdCapsule(q, vec2(0.432, -0.062), vec2(0.525, -0.112), 0.060), 0.03); // jaw
  d = smin(d, sdCapsule(q, vec2(0.518, -0.060), vec2(0.548, -0.270), 0.076), 0.040); // short thick neck
  d = smin(d, sdEllipse(q, vec2(0.870, -0.740), vec2(0.280, 0.400)), 0.06);  // shoulder/torso mass
  d = smin(d, sdCapsule(q, vec2(0.515, -0.240), vec2(0.590, -0.700), 0.112), 0.05); // chest front
  return d;
}
float hand(vec2 q){
  vec2 palmC = vec2(0.355, -0.425);
  float d = sdEllipse(rot(q - palmC, -0.55), vec2(0.0), vec2(0.125, 0.048)); // upturned palm
  d = min(d, sdCapsule(q, vec2(0.300, -0.418), vec2(0.168, -0.248), 0.0135)); // index
  d = min(d, sdCapsule(q, vec2(0.328, -0.430), vec2(0.212, -0.222), 0.0145)); // middle
  d = min(d, sdCapsule(q, vec2(0.355, -0.440), vec2(0.256, -0.238), 0.0135)); // ring
  d = min(d, sdCapsule(q, vec2(0.380, -0.446), vec2(0.300, -0.272), 0.012)); // little
  d = min(d, sdCapsule(q, vec2(0.392, -0.438), vec2(0.438, -0.318), 0.017)); // thumb raised
  d = min(d, sdCapsule(q, vec2(0.430, -0.475), vec2(0.660, -0.630), 0.055)); // forearm to edge
  return d;
}
float figure(vec2 q){
  return smin(bust(q), hand(q), 0.02);
}
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main(){
  vec2 uv = vUv;
  float aspect = uRes.x / uRes.y;
  float scale = max(aspect, 0.92);
  vec2 p = vec2((uv.x - 0.5) * scale, uv.y - 0.5);
  float side = sign(p.x + 0.0001);
  vec2 q = vec2(abs(p.x), p.y);
  // gentle breathing + mouse parallax (figures lean toward pointer)
  q.x += sin(uTime * 0.45) * 0.004 - uMouse.x * 0.012;
  q.y += cos(uTime * 0.38) * 0.003 - uMouse.y * 0.008;
  // Responsive crop measured from reference: desktop full busts,
  // tablet faces cropped at edges, mobile face sliver + big hands.
  float crop = 1.0 - smoothstep(0.45, 1.45, aspect); // 0 desktop -> 1 mobile
  float ax = q.x;
  q.x = ax * mix(1.34, 0.94, crop) + crop * 0.097;
  q.y = q.y * mix(1.20, 1.28, crop) + mix(-0.150, -0.120, crop);

  // ---- background field: warm grey with peach/violet washes ----
  vec3 greyA = vec3(0.914, 0.914, 0.914);
  vec3 greyB = vec3(0.949, 0.933, 0.929);
  vec3 col = mix(greyA, greyB, smoothstep(-0.55, 0.65, p.y));
  float glowL = exp(-dot(uv - vec2(0.16, 0.42), uv - vec2(0.16, 0.42)) * 4.8);
  float glowR = exp(-dot(uv - vec2(0.84, 0.42), uv - vec2(0.84, 0.42)) * 4.8);
  float glowC = exp(-dot(uv - vec2(0.50, 0.58), uv - vec2(0.50, 0.58)) * 3.6);
  col = mix(col, vec3(0.969, 0.792, 0.741), glowL * 0.055);
  col = mix(col, vec3(0.969, 0.792, 0.741), glowR * 0.055);
  col = mix(col, vec3(0.812, 0.792, 0.937), glowC * 0.05);

  // ---- fine white orbital arcs ----
  vec2 op = vec2(p.x * 0.82, p.y + 0.02);
  op = rot(op, -0.30 + uMouse.x * 0.03);
  float r = length(op * vec2(1.0, 1.28));
  float arcs = 0.0;
  for (int i = 0; i < 6; i++){
    float rr = 0.30 + float(i) * 0.105;
    arcs += smoothstep(0.0028, 0.0, abs(r - rr)) * (0.42 - float(i) * 0.05);
  }
  float arcMask = smoothstep(0.01, 0.24, abs(p.x)) * (0.65 + 0.35 * smoothstep(-0.5, 0.5, p.y));
  col = mix(col, vec3(1.0), clamp(arcs * arcMask, 0.0, 0.55));

  // ---- figures ----
  vec2 bq = q;
  vec2 hq = vec2(ax * mix(1.30, 0.94, crop) + crop * 0.094, p.y * mix(1.18, 1.28, crop) + mix(-0.075, -0.030, crop));
  float d = smin(bust(bq), hand(hq), 0.02);
  float handD = hand(hq);
  float aa = 1.6 / uRes.y;
  float inside = smoothstep(aa, -aa, d);
  // pseudo-normal from SDF gradient for volumetric shading
  float e = 0.004;
  vec2 grad = vec2(smin(bust(bq + vec2(e, 0.0)), hand(hq + vec2(e, 0.0)), 0.02) - smin(bust(bq - vec2(e, 0.0)), hand(hq - vec2(e, 0.0)), 0.02),
                   smin(bust(bq + vec2(0.0, e)), hand(hq + vec2(0.0, e)), 0.02) - smin(bust(bq - vec2(0.0, e)), hand(hq - vec2(0.0, e)), 0.02));
  vec2 nrm = normalize(grad + 0.0001);
  vec2 lightDir = normalize(vec2(-0.55 + uMouse.x * 0.45, 0.75 + uMouse.y * 0.3));
  float diffuse = clamp(dot(nrm, lightDir) * 0.5 + 0.5, 0.0, 1.0);
  float depth = clamp(-d * 5.5, 0.0, 1.0);
  float shade = clamp(0.25 + diffuse * 0.55 + depth * 0.45, 0.0, 1.25);
  // translucent violet outer mass warming to peach at face and hand
  float faceWarm = exp(-dot(bq - vec2(0.40, 0.02), bq - vec2(0.40, 0.02)) * 22.0);
  float handWarm = exp(-dot(hq - vec2(0.29, -0.34), hq - vec2(0.29, -0.34)) * 16.0);
  float warm = clamp(faceWarm * 1.05 * smoothstep(-0.20, 0.02, bq.y) + handWarm + smoothstep(0.72, 0.30, bq.x) * smoothstep(-0.75, -0.15, q.y) * 0.18, 0.0, 1.0);
  vec3 cool = mix(vec3(0.686, 0.667, 0.953), vec3(0.749, 0.725, 0.965), smoothstep(0.75, 0.25, bq.x));
  vec3 warmCol = mix(vec3(1.0, 0.580, 0.408), vec3(1.0, 0.690, 0.541), smoothstep(-0.45, 0.35, bq.y));
  vec3 figCol = mix(cool, warmCol, warm * 0.92);
  figCol = mix(figCol, vec3(1.0, 0.663, 0.510), smoothstep(0.012, -0.012, handD) * 0.95);
  figCol *= 0.92 + shade * 0.10;

  // halftone dots: radius follows luminance, grid in screen space
  float cell = uRes.x < 700.0 ? 4.0 : 4.6;
  vec2 gp = gl_FragCoord.xy / cell;
  vec2 gf = fract(gp) - 0.5;
  float dotR = mix(0.10, 0.34, clamp(shade, 0.0, 1.0));
  float dots = smoothstep(dotR, dotR - 0.18, length(gf));
  vec3 halftone = mix(figCol, vec3(1.0), dots * 0.22);
  // soft volumetric fill under dots + rim light on silhouette edge
  float rim = smoothstep(0.020, 0.0, abs(d)) * (0.35 + diffuse * 0.65);
  vec3 figureCol = mix(halftone, vec3(1.0), rim * 0.18);
  float figAlpha = inside * uIntro * (0.50 + depth * 0.36) * smoothstep(-0.78, -0.46, q.y) * mix(1.0, 0.62, crop);
  col = mix(col, figureCol, figAlpha);
  // outer glow hugging silhouette
  float halo = exp(-max(d, 0.0) * 22.0) * (1.0 - inside);
  col = mix(col, vec3(0.969, 0.792, 0.741), halo * 0.10 * uIntro);

  // grain + vignette
  col += (hash(gl_FragCoord.xy + fract(uTime) * 17.0) - 0.5) * 0.012;
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function HeroWebGL() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
    if (!gl) return; // CSS gradient behind canvas remains as fallback
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uMouse = gl.getUniformLocation(prog, "uMouse");
    const uIntro = gl.getUniformLocation(prog, "uIntro");

    let raf = 0;
    let visible = true;
    let mx = 0, my = 0, tx = 0, ty = 0;
    const t0 = performance.now();

    const resize = () => {
      const parent = canvas.parentElement!;
      const dpr = Math.min(window.devicePixelRatio || 1, parent.clientWidth < 700 ? 1.25 : 1.5);
      const w = Math.round(parent.clientWidth * dpr);
      const h = Math.round(parent.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };
    const frame = (now: number) => {
      resize();
      mx += (tx - mx) * 0.045;
      my += (ty - my) * 0.045;
      const t = reduced ? 1.2 : (now - t0) / 1000;
      const intro = reduced ? 1 : Math.min(1, Math.max(0, (t - 0.15) / 1.4));
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform1f(uIntro, intro * intro * (3 - 2 * intro));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduced && visible) raf = requestAnimationFrame(frame);
    };
    const start = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };
    start();

    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { visible = e.isIntersecting; if (visible && !reduced) start(); }),
      { threshold: 0.02 }
    );
    io.observe(canvas);
    const onMove = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (0.5 - e.clientY / window.innerHeight) * 2;
    };
    const onResize = () => { if (reduced) frame(performance.now()); };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <canvas ref={ref} className="vx-hero-canvas" aria-hidden="true" />;
}
