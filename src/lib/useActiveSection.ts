"use client";

import { useEffect, useState } from "react";

/*
  "Scroll spy": pulangkan id section yang tengah dibaca (cth "projects").

  IntersectionObserver = browser bagitahu kita bila element masuk/keluar skrin
  (lebih ringan daripada dengar event scroll setiap pixel).

  rootMargin "-45% 0px -55% 0px" = kita kecilkan "kawasan tengok" jadi satu garisan
  nipis kat tengah skrin. Section yang lalu garisan tu = section aktif.
*/
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(","); // dependency stabil (array baru setiap render)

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

    // Kat atas sekali (Hero): takde section aktif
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
