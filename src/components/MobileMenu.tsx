"use client"; // Has state (open/closed) & onClick, so it must be a Client Component

import { useEffect, useState } from "react";
import { navLinks } from "@/data/portfolio";
import { useActiveSection } from "@/lib/useActiveSection";
import Constellation from "./Constellation";

const ids = navLinks.map((link) => link.href.slice(1));

export default function MobileMenu() {
  // useState = the component's "memory". open = current value, setOpen = how to change it
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids); // section currently being read (scroll spy)

  // While the menu is open: press Escape to close it
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    // "cleanup": remove the listener when the menu closes (avoids memory leaks)
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    // md:hidden = this component only shows below 768px (phones & small tablets)
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="rounded-lg p-2 text-muted transition-colors hover:bg-surface hover:text-foreground"
      >
        {/* 3 lines (hamburger) <-> X. The lines rotate using a transition */}
        <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <path
            className={`origin-center transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`}
            d="M4 6h16"
          />
          <path className={`transition-opacity duration-300 ${open ? "opacity-0" : ""}`} d="M4 12h16" />
          <path
            className={`origin-center transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`}
            d="M4 18h16"
          />
        </svg>
      </button>

      {/* Menu panel: appears below the navbar.
          absolute = positioned relative to the (sticky) <header>, so it always sticks below the navbar.
          bg-background (solid) = page content doesn't show through (avoids overlapping text).
          The panel has its own Constellation (denser) + a soft accent glow,
          so it matches the page background's vibe. overflow-hidden = keeps the canvas from spilling out. */}
      {open && (
        <nav
          id="mobile-menu"
          className="absolute inset-x-0 top-16 overflow-hidden border-b border-border bg-background px-6 py-4 shadow-lg"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-80">
            <Constellation dense />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-accent/15 blur-3xl"
          />
          {/* relative = sits ON TOP of the canvas (an absolute element) */}
          <ul className="relative flex flex-col">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)} // close the menu after picking a link
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center gap-3 py-3 text-lg transition-colors hover:text-accent ${
                      isActive ? "text-accent" : "text-muted"
                    }`}
                  >
                    {/* accent dot on the section currently being read */}
                    <span className={`size-1.5 rounded-full bg-accent transition-opacity ${isActive ? "" : "opacity-0"}`} />
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
