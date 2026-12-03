"use client";

/*
  CONSTELLATION: titik-titik melayang perlahan, bersambung dengan garisan bila dekat.
  Mouse dekat = titik tertarik sikit ke arah mouse & bersambung dengan garisan accent.
  Phone takde mouse, tapi titik tetap melayang sendiri.

  Diguna 2 tempat: background seluruh page (Background.tsx) & panel menu phone (MobileMenu.tsx).
*/

import { type DrawFactory, useCanvas } from "@/lib/useCanvas";

const TAU = Math.PI * 2;
const LINK = 130; // jarak maksimum (px) untuk 2 titik bersambung
const MOUSE_LINK = 180; // jarak maksimum titik ↔ mouse

// density = berapa px² satu titik. Kecil = lebih padat.
function createConstellation(density: number): DrawFactory {
  return () => {
    let ps: { x: number; y: number; vx: number; vy: number }[] = [];
    let W = 0;
    let H = 0;

    return ({ ctx, w, h, dt, mouse, colors }) => {
      // Saiz berubah → tabur semula titik (bilangan ikut luas, maksimum 110 supaya ringan)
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

      // 1. Gerakkan titik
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
        // had laju: tak terlalu laju, tak berhenti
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
        // lantun kat tepi
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }

      // 2. Garisan antara titik yang dekat (makin dekat, makin jelas)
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

      // 3. Garisan accent dari titik ke mouse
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

      // 4. Titik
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

// Dicipta sekali (luar component) supaya useCanvas tak restart setiap render
const page = createConstellation(16000);
const dense = createConstellation(7000); // ruang kecil (panel menu) perlukan lebih padat

export default function Constellation({ dense: isDense = false }: { dense?: boolean }) {
  const ref = useCanvas(isDense ? dense : page);
  return <canvas ref={ref} aria-hidden className="absolute inset-0" />;
}
