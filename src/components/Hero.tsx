import { contact, profile } from "@/data/portfolio";
import { DownloadIcon } from "./icons";
import ProfilePhoto from "./ProfilePhoto";

export default function Hero() {
  return (
    // (Hiasan background semua dalam Background.tsx)
    <div>
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col justify-center px-6 py-12 md:py-24">
        {/* Desktop (md+): 2 kolum: text (ambil ruang lebih) | polaroid (saiz sendiri).
            Phone: satu kolum, polaroid kat atas (order-first). */}
        <div className="grid items-center gap-8 md:gap-12 md:grid-cols-[1fr_auto]">
          {/* Phone: polaroid di tengah (justify-center), saiz besar sikit supaya jadi "hero" visual.
              pt/pb = ruang untuk tape & kertas belakang yang senget */}
          <div className="order-first flex justify-center pb-4 pt-3 md:order-last md:block md:p-0 md:pr-4">
            <div className="fade-up [animation-delay:500ms]">
              <ProfilePhoto />
            </div>
          </div>

          <div>
            {/* (5) Badge status: hanya keluar kalau profile.available = true.
                Hijau emerald (bukan accent): warna "online/available" yang orang terus faham */}
            {profile.available && (
              <p className="fade-up mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-700 dark:border-emerald-400/30 dark:text-emerald-300">
                <span className="relative flex size-2">
                  {/* motion-safe = denyut hanya kalau user TAK set reduce motion */}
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
              {/* (11) CV: keluar automatik bila contact.cv di-set dalam portfolio.ts */}
              {contact.cv && (
                <a
                  href={contact.cv}
                  download // browser terus download, bukan buka tab baru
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
