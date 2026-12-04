"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpIcon } from "./icons";
import TopLink from "./TopLink";

const R = 20; // progress circle radius (SVG units)
const C = 2 * Math.PI * R; // circle circumference

/*
  Floating "back to top" button in the bottom-right corner.
  - Appears after scrolling about one screen (not needed at the top of the page).
  - The accent ring around it = scroll progress (full = reached the bottom).
  - TopLink = scrolls to the top without adding #top to the URL.
*/
export default function BackToTop() {
  const [show, setShow] = useState(false);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let raf = 0;
    function update() {
      const max = document.documentElement.scrollHeight - innerHeight;
      const progress = max > 0 ? scrollY / max : 0;
      // strokeDashoffset: C = empty, 0 = full. Updated directly on the DOM (no React re-render on every scroll)
      ring.current?.setAttribute("stroke-dashoffset", String(C * (1 - progress)));
      setShow(scrollY > innerHeight * 0.8);
    }
    // Throttle with rAF: scroll events can fire many times within a single frame
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <TopLink
      aria-label="Back to top"
      // Hidden: faded + shifted down a bit + not clickable/tabbable. Shown: slides up & becomes visible.
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`group fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full border border-border bg-background/80 text-muted shadow-lg backdrop-blur transition duration-300 hover:-translate-y-1 hover:text-accent sm:bottom-8 sm:right-8 ${
        show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {/* -rotate-90: SVG circles start at the right (3 o'clock); rotate so it starts at the top (12 o'clock) */}
      <svg viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle
          ref={ring}
          cx="24"
          cy="24"
          r={R}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C}
          className="text-accent"
        />
      </svg>
      <ArrowUpIcon className="size-4 transition-transform group-hover:-translate-y-0.5" />
    </TopLink>
  );
}
