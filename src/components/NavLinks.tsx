"use client"; // Perlu tahu kedudukan scroll (browser), jadi Client Component

import { navLinks } from "@/data/portfolio";
import { useActiveSection } from "@/lib/useActiveSection";

const ids = navLinks.map((link) => link.href.slice(1)); // "#about" -> "about"

// Link navbar desktop. Link section yang tengah dibaca jadi accent.
export default function NavLinks() {
  const active = useActiveSection(ids);

  return (
    <ul className="hidden gap-8 text-sm md:flex">
      {navLinks.map((link) => {
        const isActive = active === link.href.slice(1);
        return (
          <li key={link.href}>
            <a
              href={link.href}
              // aria-current = bagitahu screen reader "ni lokasi sekarang"
              aria-current={isActive ? "location" : undefined}
              className={`transition-colors ${
                isActive ? "text-accent" : "text-muted hover:text-foreground"
              }`}
            >
              {link.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
