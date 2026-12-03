"use client"; // Guna clipboard browser + state "Copied!"

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";

export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  // Lepas 2 saat, tukar balik ikon "copy". Cleanup = batal timer kalau user klik lagi
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard disekat (cth: bukan https)? Buka app email je
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-4 font-medium transition-colors hover:border-accent hover:text-accent"
    >
      {copied ? <CheckIcon className="size-5 text-accent" /> : <CopyIcon className="size-5" />}
      {/* aria-live = screen reader umumkan "Copied!" bila text berubah */}
      <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
    </button>
  );
}
