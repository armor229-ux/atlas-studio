// Drag-to-rotate with inertia, ported exactly from the 3D preview:
// pointer drag rotates the target group, inertia decays 0.94 per frame,
// rotation.x is clamped to ±0.9, and after 1.6s idle auto-rotate resumes
// at 0.45 rad/s (disabled when prefers-reduced-motion).
import type * as THREE from "three";
import { prefersReducedMotion } from "./webgl";

export class DragRotator {
  private canvas: HTMLCanvasElement;
  private target: THREE.Group;
  private vx = 0;
  private vy = 0;
  private idleTime = 0;
  private dragging = false;
  private lx = 0;
  private ly = 0;
  auto: boolean;
  private reduced: boolean;
  private onPointerDown: (e: PointerEvent) => void;
  private onPointerMove: (e: PointerEvent) => void;
  private onEnd: () => void;

  constructor(canvas: HTMLCanvasElement, target: THREE.Group, auto = true) {
    this.canvas = canvas;
    this.target = target;
    this.reduced = prefersReducedMotion();
    this.auto = auto && !this.reduced;
    this.onPointerDown = (e: PointerEvent) => {
      this.dragging = true;
      this.lx = e.clientX;
      this.ly = e.clientY;
      this.idleTime = 0;
      canvas.setPointerCapture(e.pointerId);
    };
    this.onPointerMove = (e: PointerEvent) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.lx;
      const dy = e.clientY - this.ly;
      this.lx = e.clientX;
      this.ly = e.clientY;
      this.vy = dx * 0.008;
      this.vx = dy * 0.005;
      this.target.rotation.y += this.vy;
      this.target.rotation.x += this.vx;
      this.target.rotation.x = Math.max(-0.9, Math.min(0.9, this.target.rotation.x));
      this.idleTime = 0;
    };
    this.onEnd = () => {
      this.dragging = false;
    };
    canvas.addEventListener("pointerdown", this.onPointerDown);
    canvas.addEventListener("pointermove", this.onPointerMove);
    canvas.addEventListener("pointerup", this.onEnd);
    canvas.addEventListener("pointercancel", this.onEnd);
  }

  tick(dt: number): void {
    if (!this.dragging) {
      this.target.rotation.y += this.vy;
      this.target.rotation.x += this.vx;
      this.vx *= 0.94;
      this.vy *= 0.94;
      this.target.rotation.x = Math.max(-0.9, Math.min(0.9, this.target.rotation.x));
      this.idleTime += dt;
      if (this.auto && this.idleTime > 1.6) {
        this.target.rotation.y += dt * 0.45;
        this.target.rotation.x += (0 - this.target.rotation.x) * dt * 1.4;
      }
    }
  }

  dispose(): void {
    this.canvas.removeEventListener("pointerdown", this.onPointerDown);
    this.canvas.removeEventListener("pointermove", this.onPointerMove);
    this.canvas.removeEventListener("pointerup", this.onEnd);
    this.canvas.removeEventListener("pointercancel", this.onEnd);
  }
}
