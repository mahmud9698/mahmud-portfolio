"use client"; // Component ni ada onClick (interaktif), jadi kena run kat browser

import { useLayoutEffect } from "react";
import { THEME_KEY, applyPreferredTheme } from "@/lib/theme";

export default function ThemeToggle() {
  // Masa development, React Strict Mode reset attribute <html> sekali.
  // Ni set balik theme sebelum paint. Dalam production dia tak ubah apa-apa.
  useLayoutEffect(() => {
    applyPreferredTheme();
  }, []);

  function applyTheme() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next); // ingat pilihan user untuk lawatan seterusnya
  }

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Browser lama (takde View Transitions) / user set reduce motion: tukar terus
    if (!document.startViewTransition || reduceMotion) {
      applyTheme();
      return;
    }

    // Titik tengah butang = pusat bulatan
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    // Jejari cukup besar untuk tutup sudut skrin yang paling jauh
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const root = document.documentElement;
    root.classList.add("theme-switching"); // matikan CSS transition sekejap
    // Browser: "snapshot" page lama → jalankan applyTheme → "snapshot" page baru
    const transition = document.startViewTransition(applyTheme);

    // Bila dua-dua snapshot siap: kembangkan page baru dari bulatan kecil → penuh
    transition.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 500, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
      );
    });
    transition.finished.finally(() => root.classList.remove("theme-switching"));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="rounded-lg p-2 text-muted transition-colors hover:bg-surface hover:text-foreground"
    >
      {/* Icon bulan: nampak dalam light mode (klik -> jadi gelap) */}
      <svg className="size-5 dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
      {/* Icon matahari: nampak dalam dark mode (klik -> jadi terang) */}
      <svg className="hidden size-5 dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    </button>
  );
}
