import { profile } from "@/data/portfolio";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";
import TopLink from "./TopLink";

export default function Navbar() {
  return (
    // sticky top-0 = navbar sticks to the top while scrolling
    // nav-glass (globals.css) = transparent at the top of the page, frosted glass once you scroll
    <header className="nav-glass sticky top-0 z-50 border-b">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        {/* Terminal-style logo: ~/mahmud + blinking cursor (same vibe as the ~/about-me card).
            aria-label = screen readers still read the full name. TopLink = scroll to top without #top in the URL */}
        <TopLink
          aria-label={`${profile.name}, back to top`}
          className="group flex items-center font-mono text-sm font-medium tracking-tight"
        >
          <span className="text-accent">~/</span>
          <span className="transition-colors group-hover:text-accent">mahmud</span>
          <span aria-hidden className="cursor-blink ml-0.5 h-4 w-[7px] bg-accent/60 transition-colors group-hover:bg-accent" />
        </TopLink>

        <div className="flex items-center gap-2 md:gap-6">
          {/* Desktop: links with scroll spy (hidden below 768px) */}
          <NavLinks />
          <ThemeToggle />
          {/* Phone: hamburger button (MobileMenu hides itself on large screens) */}
          <MobileMenu />
        </div>
      </nav>
      {/* (4) Progress bar: grows as you scroll (pure CSS, see .scroll-progress) */}
      <div className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 bg-accent" aria-hidden />
    </header>
  );
}
