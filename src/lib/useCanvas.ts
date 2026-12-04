"use client";

import { useEffect, useRef } from "react";

/*
  Hook for animations drawn with <canvas>.

  Why canvas? For hundreds of dots & lines moving every frame, canvas is much
  faster than hundreds of <div>s. This hook handles the "plumbing":
  - canvas size follows the parent element, sharp on retina screens (devicePixelRatio)
  - mouse position (relative to the canvas)
  - colors from CSS variables (--accent, --foreground), updated on theme switch
  - the animation loop (requestAnimationFrame) + cleanup
  Callers only write a "draw one frame" function.
*/

export type Frame = {
  ctx: CanvasRenderingContext2D;
  w: number; // canvas width (CSS px)
  h: number;
  dt: number; // time since the last frame (seconds)
  mouse: { x: number; y: number; active: boolean };
  colors: { accent: string; fg: string };
};

// Factory = a function that creates the draw function (so each canvas has its own "memory")
export type DrawFactory = () => (f: Frame) => void;

export function useCanvas(factory: DrawFactory) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !parent || !ctx) return;

    const draw = factory();
    const mouse = { x: -9999, y: -9999, active: false };
    const colors = { accent: "#888", fg: "#888" };
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = performance.now();

    function readColors() {
      const s = getComputedStyle(document.documentElement);
      colors.accent = s.getPropertyValue("--accent").trim() || colors.accent;
      colors.fg = s.getPropertyValue("--foreground").trim() || colors.fg;
      if (reduce) render(performance.now()); // static: redraw with the new colors
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = parent!.clientWidth;
      h = parent!.clientHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = `${w}px`;
      canvas!.style.height = `${h}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) render(performance.now()); // reduce motion: draw only once
    }

    function render(now: number) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx!.clearRect(0, 0, w, h);
      draw({ ctx: ctx!, w, h, dt, mouse, colors });
      ctx!.globalAlpha = 1;
    }

    function loop(now: number) {
      render(now);
      raf = requestAnimationFrame(loop);
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return; // phones: no "hover", skip
      const r = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = true;
    };
    const onLeave = () => (mouse.active = false);

    // Theme switch = data-theme attribute changes → read the new colors
    const observer = new MutationObserver(readColors);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    // Parent size changes (window resize, menu panel opens) → resize the canvas
    const sizer = new ResizeObserver(resize);
    sizer.observe(parent);

    readColors();
    resize();
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      sizer.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [factory]);

  return ref;
}
