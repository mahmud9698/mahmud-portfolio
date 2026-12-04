"use client"; // This component has onClick (interactive), so it must run in the browser

import { useLayoutEffect } from "react";
import { THEME_KEY, applyPreferredTheme } from "@/lib/theme";

export default function ThemeToggle() {
  // In development, React Strict Mode resets the <html> attributes once.
  // This re-applies the theme before paint. In production it changes nothing.
  useLayoutEffect(() => {
    applyPreferredTheme();
  }, []);

  function applyTheme() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next); // remember the user's choice for their next visit
  }

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Older browser (no View Transitions) / user prefers reduced motion: switch instantly
    if (!document.startViewTransition || reduceMotion) {
      applyTheme();
      return;
    }

    // Center of the button = center of the circle
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    // Radius large enough to reach the farthest corner of the screen
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const root = document.documentElement;
    root.classList.add("theme-switching"); // briefly disable CSS transitions
    // Browser: "snapshot" of the old page → run applyTheme → "snapshot" of the new page
    const transition = document.startViewTransition(applyTheme);

    // Once both snapshots are ready: expand the new page from a small circle → full screen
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
      {/* Moon icon: visible in light mode (click -> go dark) */}
      <svg className="size-5 dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
      {/* Sun icon: visible in dark mode (click -> go light) */}
      <svg className="hidden size-5 dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    </button>
  );
}
