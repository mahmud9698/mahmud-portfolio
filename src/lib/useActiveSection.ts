"use client";

import { useEffect, useState } from "react";

/*
  "Scroll spy": returns the id of the section currently being read (e.g. "projects").

  IntersectionObserver = the browser tells us when an element enters/leaves the screen
  (lighter than listening to the scroll event on every pixel).

  rootMargin "-45% 0px -55% 0px" = shrinks the "viewing area" to a thin line
  across the middle of the screen. Whichever section crosses that line = the active section.
*/
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(","); // stable dependency (the array is new on every render)

  useEffect(() => {
    const sections = key
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    sections.forEach((el) => observer.observe(el));

    // At the very top (Hero): no active section
    function onScroll() {
      if (window.scrollY < 100) setActive(null);
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [key]);

  return active;
}
