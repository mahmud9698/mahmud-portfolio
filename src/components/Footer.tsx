import { profile } from "@/data/portfolio";

// Next.js 16 (cacheComponents) doesn't allow reading the current time (new Date) directly in a
// Server Component, because this page is prerendered. "use cache" = compute the year at build/cache time, then store it.
async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="border-t border-border">
      {/* "Back to top" has moved to a floating button (BackToTop.tsx) */}
      <div className="mx-auto max-w-5xl px-6 py-8 text-center text-sm text-muted">
        <p>
          © <CurrentYear /> {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
