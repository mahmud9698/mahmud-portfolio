import { navLinks, profile } from "@/data/portfolio";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    // sticky top-0 = navbar melekat kat atas bila scroll
    // backdrop-blur = background belakang navbar jadi kabur (nampak premium sikit)
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="font-semibold tracking-tight">
          {profile.name}
          <span className="text-accent">.</span>
        </a>

        <div className="flex items-center gap-2 md:gap-6">
          {/* Desktop: link biasa. hidden md:flex = sorok bawah 768px (phone & tablet kecil) */}
          <ul className="hidden gap-8 text-sm md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          {/* Phone: butang hamburger (MobileMenu sorok diri sendiri kat screen besar) */}
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
