import { profile } from "@/data/portfolio";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";
import TopLink from "./TopLink";

export default function Navbar() {
  return (
    // sticky top-0 = navbar melekat kat atas bila scroll
    // nav-glass (globals.css) = transparent kat atas page, jadi kaca kabur bila scroll
    <header className="nav-glass sticky top-0 z-50 border-b">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        {/* Logo gaya terminal: ~/mahmud + cursor berkelip (sama vibe dengan kad ~/about-me).
            aria-label = screen reader tetap baca nama penuh. TopLink = ke atas tanpa #top kat URL */}
        <TopLink
          aria-label={`${profile.name}, back to top`}
          className="group flex items-center font-mono text-sm font-medium tracking-tight"
        >
          <span className="text-accent">~/</span>
          <span className="transition-colors group-hover:text-accent">mahmud</span>
          <span aria-hidden className="cursor-blink ml-0.5 h-4 w-[7px] bg-accent/60 transition-colors group-hover:bg-accent" />
        </TopLink>

        <div className="flex items-center gap-2 md:gap-6">
          {/* Desktop: link dengan scroll spy (sorok bawah 768px) */}
          <NavLinks />
          <ThemeToggle />
          {/* Phone: butang hamburger (MobileMenu sorok diri sendiri kat screen besar) */}
          <MobileMenu />
        </div>
      </nav>
      {/* (4) Progress bar: memanjang ikut scroll (CSS je, lihat .scroll-progress) */}
      <div className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 bg-accent" aria-hidden />
    </header>
  );
}
