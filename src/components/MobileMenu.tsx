"use client"; // Ada state (buka/tutup) & onClick, jadi kena Client Component

import { useEffect, useState } from "react";
import { navLinks } from "@/data/portfolio";

export default function MobileMenu() {
  // useState = "memori" component. open = nilai sekarang, setOpen = cara tukar nilai
  const [open, setOpen] = useState(false);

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
          grid-lines = lukis grid yang SAMA atas panel. Panel mula tepat 64px dari atas skrin
          & petak pun 64px, jadi garisan sejajar dengan grid page: nampak "bersambung". */}
      {open && (
        <nav
          id="mobile-menu"
          className="grid-lines absolute inset-x-0 top-16 border-b border-border bg-background px-6 py-4 shadow-lg"
        >
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)} // tutup menu lepas pilih link
                  className="block py-3 text-lg text-muted transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
