"use client"; // Perlu JavaScript untuk ikut kedudukan mouse

import { useEffect, useRef } from "react";

// Grid emerald yang "menyala" sekeliling cursor.
// CSS (.grid-spotlight dalam globals.css) buat kerja melukis; component ni cuma
// beritahu CSS di mana mouse berada, melalui CSS variable --mx & --my.
export default function GridSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      // requestAnimationFrame = update paling banyak sekali setiap frame skrin (~60x/saat),
      // walaupun event pointermove datang lebih kerap. Jimat CPU.
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el!.style.setProperty("--mx", `${e.clientX}px`);
        el!.style.setProperty("--my", `${e.clientY}px`);
        el!.setAttribute("data-active", "");
      });
    }

    function onLeave() {
      el!.removeAttribute("data-active"); // mouse keluar dari window: padam spotlight
    }

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    // cleanup: buang listener bila component dibuang (elak memory leak)
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={ref} className="grid-spotlight absolute inset-0" />;
}
