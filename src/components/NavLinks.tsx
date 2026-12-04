"use client"; // Needs the (browser) scroll position, so it's a Client Component

import { navLinks } from "@/data/portfolio";
import { useActiveSection } from "@/lib/useActiveSection";

const ids = navLinks.map((link) => link.href.slice(1)); // "#about" -> "about"

// Desktop navbar links. The link for the section currently being read turns accent.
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
              // aria-current = tells screen readers "this is the current location"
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
