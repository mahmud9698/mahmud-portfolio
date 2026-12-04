import { contact, profile } from "@/data/portfolio";
import { DownloadIcon } from "./icons";
import ProfilePhoto from "./ProfilePhoto";

export default function Hero() {
  return (
    // (All background decoration lives in Background.tsx)
    <div>
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col justify-center px-6 py-12 md:py-24">
        {/* Desktop (md+): 2 columns: text (takes the extra space) | polaroid (its own size).
            Phone: one column, polaroid on top (order-first). */}
        <div className="grid items-center gap-8 md:gap-12 md:grid-cols-[1fr_auto]">
          {/* Phone: polaroid centered (justify-center), a bit larger so it becomes the "hero" visual.
              pt/pb = room for the tape & the tilted back paper */}
          <div className="order-first flex justify-center pb-4 pt-3 md:order-last md:block md:p-0 md:pr-4">
            <div className="fade-up [animation-delay:500ms]">
              <ProfilePhoto />
            </div>
          </div>

          <div>
            {/* (5) Status badge: only shows if profile.available = true.
                Emerald green (not accent): the "online/available" color people instantly recognize */}
            {profile.available && (
              <p className="fade-up mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-700 dark:border-emerald-400/30 dark:text-emerald-300">
                <span className="relative flex size-2">
                  {/* motion-safe = pulse only if the user has NOT enabled reduced motion */}
                  <span className="absolute inset-0 rounded-full bg-emerald-500 motion-safe:animate-ping" />
                  <span className="relative size-2 rounded-full bg-emerald-500" />
                </span>
                Available for work
              </p>
            )}

            <p className="fade-up mb-4 font-mono text-sm text-accent">
              Hi, my name is
            </p>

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
              {/* Primary button: solid accent background */}
              <a
                href="#projects"
                className="rounded-lg bg-accent px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-accent-hover"
              >
                View Projects
              </a>
              {/* Secondary button: border + bg-background (so the grid dots don't show through) */}
              <a
                href="#contact"
                className="rounded-lg border border-border bg-background px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                Contact Me
              </a>
              {/* (11) CV: shows automatically when contact.cv is set in portfolio.ts */}
              {contact.cv && (
                <a
                  href={contact.cv}
                  download // browser downloads directly instead of opening a new tab
                  className="inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-muted transition-colors hover:text-accent"
                >
                  <DownloadIcon className="size-4" />
                  Download CV
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
