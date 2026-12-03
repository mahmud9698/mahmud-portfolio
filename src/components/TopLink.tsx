"use client";

import type { ComponentProps } from "react";

/*
  Link "ke atas" yang TAK tambah #top kat URL.

  <a href="#top"> biasa: browser scroll ke atas TAPI URL jadi .../#top.
  Sini kita "pintas" klik tu (preventDefault), scroll sendiri guna JS, dan bersihkan
  sebarang #hash dalam URL (contoh #about dari klik navbar) guna history.replaceState,
  yang tukar URL tanpa reload & tanpa tambah entry baru dalam butang Back browser.

  href="#top" tetap ada sebagai backup: kalau JS belum load/gagal, link masih berfungsi.
*/
export default function TopLink({ onClick, ...props }: ComponentProps<"a">) {
  return (
    <a
      href="#top"
      {...props}
      onClick={(e) => {
        onClick?.(e);
        // Ctrl/Cmd+klik (buka tab baru) atau klik tengah: biar browser buat kerja biasa
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        history.replaceState(null, "", location.pathname + location.search);
      }}
    />
  );
}
