"use client";

import type { ComponentProps } from "react";

/*
  A "back to top" link that does NOT add #top to the URL.

  A plain <a href="#top">: the browser scrolls up BUT the URL becomes .../#top.
  Here we "intercept" the click (preventDefault), scroll ourselves with JS, and clear
  any #hash from the URL (e.g. #about from a navbar click) using history.replaceState,
  which changes the URL without reloading & without adding a new entry to the browser's Back button.

  href="#top" stays as a fallback: if JS hasn't loaded or fails, the link still works.
*/
export default function TopLink({ onClick, ...props }: ComponentProps<"a">) {
  return (
    <a
      href="#top"
      {...props}
      onClick={(e) => {
        onClick?.(e);
        // Ctrl/Cmd+click (open in new tab) or middle click: let the browser handle it normally
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        history.replaceState(null, "", location.pathname + location.search);
      }}
    />
  );
}
