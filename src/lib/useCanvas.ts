"use client";

import { useEffect, useRef } from "react";

/*
  Hook untuk animasi yang dilukis guna <canvas>.

  Kenapa canvas? Untuk ratusan titik & garisan yang bergerak setiap frame, canvas jauh lebih
  laju daripada ratusan <div>. Hook ni urus benda "paip":
  - saiz canvas ikut elemen induk (parent), tajam kat skrin retina (devicePixelRatio)
  - kedudukan mouse (relatif pada canvas)
  - warna dari CSS variable (--accent, --foreground), update bila tukar theme
  - loop animasi (requestAnimationFrame) + cleanup
  Yang guna hook ni cuma tulis fungsi "lukis satu frame".
*/

export type Frame = {
  ctx: CanvasRenderingContext2D;
  w: number; // lebar canvas (px CSS)
  h: number;
  dt: number; // masa sejak frame lepas (saat)
  mouse: { x: number; y: number; active: boolean };
  colors: { accent: string; fg: string };
};

// Factory = fungsi yang cipta fungsi lukis (supaya setiap canvas ada "memori" sendiri)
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
      if (reduce) render(performance.now()); // statik: lukis semula dengan warna baru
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
      if (reduce) render(performance.now()); // reduce motion: lukis sekali je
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
      if (e.pointerType !== "mouse") return; // phone: takde "hover", skip
      const r = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = true;
    };
    const onLeave = () => (mouse.active = false);

    // Tukar theme = attribute data-theme berubah → baca warna baru
    const observer = new MutationObserver(readColors);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    // Saiz parent berubah (resize window, panel menu buka) → saiz semula canvas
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
