import Link from "next/link";

// File convention: app/not-found.tsx = the page for URLs that don't exist (e.g. /abc).
// It renders INSIDE layout.tsx, so the grid background & dark mode come along too.
export default function NotFound() {
  return (
    // (No Navbar: its links like "#about" only work on the homepage)
    <main className="mx-auto flex max-w-5xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="fade-up font-mono text-sm text-accent">Error 404</p>
      <h1 className="fade-up [animation-delay:100ms] mt-4 text-6xl font-bold tracking-tight sm:text-8xl">
        Lost in the grid
      </h1>
      <p className="fade-up [animation-delay:200ms] mt-6 max-w-md text-lg text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="fade-up [animation-delay:300ms] mt-10 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-accent-hover"
      >
        Back home
      </Link>
    </main>
  );
}
