/** WebGL detection + reduced-motion helper, shared by every 3D scene. */
export function hasWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext("webgl") || c.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** The four finishes / colours a 3D product can wear. Prices never change
    with a colour — the HTML price and the 3D material always agree. */
export const SWATCHES = [
  { key: "gold", label: "Gold", hex: "#b88e2f" },
  { key: "ink", label: "Ink", hex: "#3a3a3a" },
  { key: "cream", label: "Cream", hex: "#f5efe3" },
  { key: "teal", label: "Teal", hex: "#2ec1ac" },
] as const;

export type SwatchKey = (typeof SWATCHES)[number]["key"];

export function swatchHex(key: string): string {
  return SWATCHES.find((s) => s.key === key)?.hex ?? "#b88e2f";
}
