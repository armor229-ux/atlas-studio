/**
 * Hero stage shaders — copied verbatim from voyc.ai's production bundle
 * (module 70055 of chunk 24-p7k439sbv5.js). Kept byte-identical so the
 * rendered halftone look matches the reference exactly.
 */

// Figure + backdrop vertex shader (skinning handled via three's chunks)
export const VERTEX_SHADER = /* glsl */ `// three defines USE_SKINNING and binds the bones itself for a SkinnedMesh
#include <skinning_pars_vertex>

varying vec3 vWorldNormal;
varying vec3 vWorldPos;
varying vec3 vLocalPos;

void main() {
  #include <skinbase_vertex>
  vec3 objectNormal = normal;
  #include <skinnormal_vertex>
  vec3 transformed = position;
  #include <skinning_vertex>

  vec4 worldPos = modelMatrix * vec4(transformed, 1.0);
  vWorldPos = worldPos.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
  // bind pose, not skinned: the warm glows ride the hand as it moves
  vLocalPos = position;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

// Fragment shader: two-tone ramp + warm anchors + rim, then the halftone
// dot pipeline (ink from lighting, FLOW noise motion, MOUSE aura, rotated
// screen-space dot grid, outline blur). BACKDROP mode draws dots only.
export const FRAGMENT_SHADER = /* glsl */ `// uniforms are declared in the order the pipeline below applies them
uniform vec3 uColor;
uniform vec3 uColorLight;
uniform vec3 uLightDir;
uniform vec3 uWarm;
uniform vec3 uFaceAnchor;
uniform float uFaceRadius;
uniform float uFaceStrength;
uniform vec3 uHandAnchor;
uniform float uHandRadius;
uniform float uHandStrength;
uniform vec3 uRim;
uniform float uRimPower;
uniform float uRimStrength;
uniform vec3 uDotColor;
uniform float uDotStrength;
uniform float uDotPitch;
uniform float uDotScale;
uniform float uDotAngle;
uniform float uDotSoftness;
uniform float uDotLow;
uniform float uDotHigh;
// the backdrop's stand-in for the window above: a flat field has no lit to read
uniform float uBackdropInk;
uniform float uDotSizeVar;
uniform float uDotFade;
uniform float uDotBlur;
uniform float uDotBlurFade;
uniform float uPixelRatio;
uniform float uUnitPx;
uniform float uTime;
uniform vec3 uWaveDir;
uniform float uWaveScale;
uniform float uWaveSpeed;
uniform float uWaveAmp;
uniform float uWaveSharp;
uniform vec3 uFlowDir;
uniform float uFlowScale;
uniform float uFlowSpeed;
uniform float uFlowAmp;
uniform float uMotionAdd;
uniform vec2 uMouse;
uniform float uMouseRadius;
uniform float uMouseSwell;
uniform float uMouseInk;
uniform float uRippleFreq;
uniform float uRippleSpeed;
// written by the frame, off the cursor's speed
uniform float uMouseBoost;

varying vec3 vWorldNormal;
varying vec3 vWorldPos;
varying vec3 vLocalPos;

// cheap 3d value noise, no sin call: the field FLOW drifts through
float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(hash(i + vec3(0.0, 1.0, 0.0)), hash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
    mix(mix(hash(i + vec3(0.0, 0.0, 1.0)), hash(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(hash(i + vec3(0.0, 1.0, 1.0)), hash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
    f.z);
}

// a zeroed direction would normalize to NaN
vec3 unit(vec3 v) {
  return normalize(v + vec3(0.0, 1e-6, 0.0));
}

// the backdrop has no outline to soften toward, and only the cursor uncovers it
#ifdef BACKDROP
  #undef DOT_BLUR
  #undef WAVE
  #undef FLOW
#endif

void main() {
  #ifdef BACKDROP
  // no body: the dots alone, with the page showing between them
  vec3 col = uDotColor;
  float alpha = 0.0;
  #else
  vec3 n = normalize(vWorldNormal);
  vec3 v = normalize(cameraPosition - vWorldPos);

  // two-tone ramp
  float up = dot(n, unit(uLightDir)) * 0.5 + 0.5;
  vec3 col = mix(uColor, uColorLight, smoothstep(0.0, 1.0, up));

  // model space, so the glows stay welded on under any transform
  float face = 1.0 - smoothstep(0.0, uFaceRadius, distance(vLocalPos, uFaceAnchor));
  float hand = 1.0 - smoothstep(0.0, uHandRadius, distance(vLocalPos, uHandAnchor));
  col = mix(col, uWarm,
            clamp(face * uFaceStrength + hand * uHandStrength, 0.0, 1.0));

  // a milky rim; DOT_BLUR reads the same fresnel for its distance to the outline
  float fres = 1.0 - clamp(dot(n, v), 0.0, 1.0);
  col = mix(col, uRim, pow(fres, uRimPower) * uRimStrength);

  float alpha = 1.0;
  #endif

  #ifdef DOTS
    #ifdef BACKDROP
      float ink = uBackdropInk;
    #else
      // uWarm is saturated, so channel max reads "lit" better than luma would
      float lit = max(max(col.r, col.g), col.b);
      float ink = 1.0 - smoothstep(uDotLow, uDotHigh, lit);
    #endif

    #if defined(WAVE) || defined(FLOW)
      float motion = 0.0;

      #ifdef WAVE
        // phase is in cycles; uWaveSharp bends the sine toward a narrow band
        float phase = dot(vWorldPos, unit(uWaveDir)) * uWaveScale
                    - uTime * uWaveSpeed;
        float crest = sin(phase * 6.2831853);
        motion += sign(crest) * pow(abs(crest), uWaveSharp) * uWaveAmp;
      #endif

      #ifdef FLOW
        // minus, so the blobs drift toward +uFlowDir instead of away from it
        float blob = noise(vWorldPos * uFlowScale
                         - unit(uFlowDir) * uTime * uFlowSpeed);
        motion += (blob - 0.5) * 2.0 * uFlowAmp;
      #endif

      // 0 leaves the clean face and rim clean, 1 lets motion draw dots there
      ink = clamp(mix(ink * (1.0 + motion), ink + motion, uMotionAdd), 0.0, 1.0);
    #endif

    #ifdef MOUSE
      // radius in world units like the pitch, so the aura holds its size
      float reach = distance(gl_FragCoord.xy / uPixelRatio, uMouse)
                  / max(uMouseRadius * uUnitPx, 1e-4);
      float aura = 1.0 - smoothstep(0.0, 1.0, reach);

      #ifdef RIPPLE
        // rings out of the cursor: the drive moves, never the grid
        aura *= sin((reach - uTime * uRippleSpeed) * uRippleFreq * 6.2831853);
      #endif

      aura *= uMouseBoost;
      // on the backdrop this is the whole reveal: it has no other ink
      ink = clamp(ink + aura * uMouseInk, 0.0, 1.0);
    #endif

    // world units, so the grid holds its size against the figures everywhere
    float pitch = uDotPitch * uUnitPx;
    float a = radians(uDotAngle);
    vec2 grid = mat2(cos(a), sin(a), -sin(a), cos(a))
              * gl_FragCoord.xy / (uPixelRatio * pitch);

    float dist = length(fract(grid) - 0.5) * pitch;

    float radius = pitch * 0.5 * uDotScale * mix(1.0, ink, uDotSizeVar);
    #ifdef MOUSE
      // a negative radius falls out of the clamp below as no dot at all
      radius *= 1.0 + aura * uMouseSwell;
    #endif
    // derived, not fwidth(dist): dist jumps at every cell edge
    float aa = max(uDotSoftness, 0.01) / uPixelRatio;
    #ifdef DOT_BLUR
      // css px to the outline, extrapolated along fres' own screen gradient
      float rim = (1.0 - fres) / max(fwidth(fres), 1e-4) / uPixelRatio;
      float blur = uDotBlur > 0.0
                 ? 1.0 - clamp(rim / (uDotBlur * pitch), 0.0, 1.0)
                 : 0.0;
      // a growing kernel: the dot's edge widens toward a whole cell
      aa = mix(aa, pitch * 0.5, blur);
      // what the pattern averages to once blurred flat
      float r = max(radius, 0.0);
      float tone = min(3.1415927 * r * r / (pitch * pitch), 1.0);
    #endif
    // the clamp fades a dot out once it is thinner than its own edge
    float mask = (1.0 - smoothstep(radius - aa, radius + aa, dist))
               * clamp(radius / aa, 0.0, 1.0);

    #ifdef DOT_BLUR
      // the pattern settles on its own tone, which then fades into the body
      mask = mix(mask, tone, blur) * (1.0 - blur * uDotBlurFade);
    #endif

    #ifdef BACKDROP
      // ink is the reveal, so no uDotFade below 1 can show it at rest
      alpha = mask * uDotStrength * ink;
    #else
      col = mix(col, uDotColor, mask * uDotStrength * mix(1.0, ink, uDotFade));
    #endif
  #endif

  gl_FragColor = vec4(col, alpha);
}
`;
