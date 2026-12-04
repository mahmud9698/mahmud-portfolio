"use client"; // Uses the browser clipboard + "Copied!" state

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";

export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  // After 2 seconds, switch back to the "copy" icon. Cleanup = cancel the timer if the user clicks again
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
      // Clipboard blocked (e.g. not on https)? Just open the email app instead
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
      {/* aria-live = screen readers announce "Copied!" when the text changes */}
      <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
    </button>
  );
}
