"use client";

import { useEffect, useSyncExternalStore, type RefObject } from "react";
import type { ProjectImageSet } from "./projectImages";

/**
 * Lazy project screenshots.
 *
 * The six demo screenshots (~900 kB of base64) live in ./projectImages.ts,
 * which is loaded with a dynamic import() only when the projects/story
 * section scrolls near the viewport — never in First Load JS and never in
 * the server-rendered HTML. Until they arrive, <img> elements render a
 * 1px transparent placeholder inside their fixed aspect-ratio boxes, so
 * there is no layout shift; the pixels that finally show are byte-identical
 * to the originals (same base64, no recompression).
 *
 * The module-level cache means the chunk is fetched at most once per page
 * load, shared by the gallery, the story section and the showreel.
 */

export type ProjectImages = Record<string, ProjectImageSet>;

/** 1px transparent GIF — keeps the <img> box (sized by CSS aspect-ratio) with no visible content. */
export const IMG_PLACEHOLDER =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

let resolved: ProjectImages | null = null;
let promise: Promise<ProjectImages> | null = null;
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function getSnapshot(): ProjectImages | null {
  return resolved;
}

function getServerSnapshot(): ProjectImages | null {
  return null;
}

/** Start (or reuse) the dynamic import of the screenshot chunk. */
export function loadProjectImages(): Promise<ProjectImages> {
  if (!promise) {
    promise = import("./projectImages").then((m) => {
      resolved = m.PROJECT_IMAGES;
      listeners.forEach((l) => l());
      return resolved;
    });
  }
  return promise;
}

/**
 * Returns the screenshot map once loaded, or null until then.
 * Starts loading when `ref`'s element comes within `rootMargin` of the
 * viewport. Safe for SSR: the server snapshot is null, matching the
 * client's first render, so there is no hydration mismatch.
 */
export function useProjectImages(ref: RefObject<HTMLElement | null>): ProjectImages | null {
  const images = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  useEffect(() => {
    const el = ref.current;
    if (!el || resolved) return;
    if (typeof IntersectionObserver === "undefined") {
      loadProjectImages();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          loadProjectImages();
          io.disconnect();
        }
      },
      { rootMargin: "600px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return images;
}
