"use client"; // Ada state (buka/tutup) & onClick, jadi kena Client Component

import { useEffect, useState } from "react";
import { navLinks } from "@/data/portfolio";
import { useActiveSection } from "@/lib/useActiveSection";
import Constellation from "./Constellation";

const ids = navLinks.map((link) => link.href.slice(1));

export default function MobileMenu() {
  // useState = "memori" component. open = nilai sekarang, setOpen = cara tukar nilai
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids); // section yang tengah dibaca (scroll spy)

  // Bila menu terbuka: tekan Escape untuk tutup
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    // "cleanup": buang listener bila menu tutup (elak memory leak)
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    // md:hidden = component ni hanya wujud bawah 768px (phone & tablet kecil)
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="rounded-lg p-2 text-muted transition-colors hover:bg-surface hover:text-foreground"
      >
        {/* 3 garisan (hamburger) <-> X. Garisan berputar guna transition */}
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

      {/* Panel menu: muncul di bawah navbar.
          absolute = ikut kedudukan <header> (sticky), jadi dia sentiasa melekat bawah navbar.
          bg-background (solid) = content page tak tembus (elak text bertindih).
          Dalam panel ada Constellation sendiri (lebih padat) + cahaya accent lembut,
          supaya vibe sama dengan background page. overflow-hidden = canvas tak terkeluar. */}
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
          {/* relative = duduk ATAS canvas (elemen absolute) */}
          <ul className="relative flex flex-col">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)} // tutup menu lepas pilih link
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center gap-3 py-3 text-lg transition-colors hover:text-accent ${
                      isActive ? "text-accent" : "text-muted"
                    }`}
                  >
                    {/* titik accent kat section yang tengah dibaca */}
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
