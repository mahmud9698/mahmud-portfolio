import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    // (Hiasan background semua dalam Background.tsx)
    <div>
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col justify-center px-6 py-24">
        <p className="fade-up mb-4 font-mono text-sm text-accent">Hi, my name is</p>

        <h1 className="fade-up [animation-delay:100ms] text-5xl font-bold tracking-tight sm:text-7xl">
          {profile.name}
        </h1>

        <h2 className="fade-up [animation-delay:200ms] mt-3 text-3xl font-semibold tracking-tight text-muted sm:text-5xl">
          {profile.role}
        </h2>

        <p className="fade-up [animation-delay:300ms] mt-6 max-w-xl text-lg leading-relaxed text-muted">
          {profile.tagline}
        </p>

        <div className="fade-up [animation-delay:400ms] mt-10 flex flex-wrap gap-4">
          {/* Primary button: background penuh warna accent */}
          <a
            href="#projects"
            className="rounded-lg bg-accent px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-accent-hover"
          >
            View Projects
          </a>
          {/* Secondary button: border + bg-background (supaya titik grid tak nampak tembus) */}
          <a
            href="#contact"
            className="rounded-lg border border-border bg-background px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            Contact Me
          </a>
        </div>
      </section>
    </div>
  );
}
