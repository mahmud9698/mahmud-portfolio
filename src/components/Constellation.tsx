"use client";

/*
  CONSTELLATION: dots drift slowly and connect with lines when close together.
  Mouse nearby = dots are pulled slightly toward it & connect to it with accent lines.
  Phones have no mouse, but the dots still drift on their own.

  Used in 2 places: the full-page background (Background.tsx) & the mobile menu panel (MobileMenu.tsx).
*/

import { type DrawFactory, useCanvas } from "@/lib/useCanvas";

const TAU = Math.PI * 2;
const LINK = 130; // max distance (px) for 2 dots to connect
const MOUSE_LINK = 180; // max distance dot ↔ mouse

// density = px² per dot. Smaller = denser.
function createConstellation(density: number): DrawFactory {
  return () => {
    let ps: { x: number; y: number; vx: number; vy: number }[] = [];
    let W = 0;
    let H = 0;

    return ({ ctx, w, h, dt, mouse, colors }) => {
      // Size changed → re-scatter the dots (count based on area, capped at 110 to stay lightweight)
      if (w !== W || h !== H) {
        W = w;
        H = h;
        const n = Math.min(110, Math.round((w * h) / density));
        ps = Array.from({ length: n }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 16,
          vy: (Math.random() - 0.5) * 16,
        }));
      }

      // 1. Move the dots
      for (const p of ps) {
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const d = Math.hypot(dx, dy);
          if (d < 200 && d > 1) {
            p.vx += (dx / d) * 18 * dt;
            p.vy += (dy / d) * 18 * dt;
          }
        }
        // speed limits: not too fast, never stopping
        const sp = Math.hypot(p.vx, p.vy);
        if (sp > 22) {
          p.vx *= 22 / sp;
          p.vy *= 22 / sp;
        } else if (sp < 5) {
          p.vx *= 1.05;
          p.vy *= 1.05;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        // bounce off the edges
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }

      // 2. Lines between nearby dots (the closer, the more visible)
      ctx.lineWidth = 1;
      ctx.strokeStyle = colors.fg;
      for (let i = 0; i < ps.length; i++) {
        for (let j = i + 1; j < ps.length; j++) {
          const d = Math.hypot(ps[i].x - ps[j].x, ps[i].y - ps[j].y);
          if (d < LINK) {
            ctx.globalAlpha = (1 - d / LINK) * 0.18;
            ctx.beginPath();
            ctx.moveTo(ps[i].x, ps[i].y);
            ctx.lineTo(ps[j].x, ps[j].y);
            ctx.stroke();
          }
        }
      }

      // 3. Accent lines from dots to the mouse
      if (mouse.active) {
        ctx.strokeStyle = colors.accent;
        for (const p of ps) {
          const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (d < MOUSE_LINK) {
            ctx.globalAlpha = (1 - d / MOUSE_LINK) * 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // 4. Dots
      ctx.fillStyle = colors.accent;
      ctx.globalAlpha = 0.7;
      for (const p of ps) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, TAU);
        ctx.fill();
      }
    };
  };
}

// Created once (outside the component) so useCanvas doesn't restart on every render
const page = createConstellation(16000);
const dense = createConstellation(7000); // small spaces (menu panel) need a denser layout

export default function Constellation({ dense: isDense = false }: { dense?: boolean }) {
  const ref = useCanvas(isDense ? dense : page);
  return <canvas ref={ref} aria-hidden className="absolute inset-0" />;
}
