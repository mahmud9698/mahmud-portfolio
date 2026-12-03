import { profile } from "@/data/portfolio";

// Next.js 16 (cacheComponents) tak bagi baca masa (new Date) terus dalam Server Component,
// sebab page ni di-prerender. "use cache" = kira tahun masa build/cache, lepas tu simpan.
async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="border-t border-border">
      {/* flex-col kat phone (atas-bawah), sm:flex-row kat screen besar (kiri-kanan) */}
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row">
        <p>
          © <CurrentYear /> {profile.name}. All rights reserved.
        </p>

        {/* href="#top" = scroll ke paling atas (smooth sebab scroll-behavior dalam globals.css) */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2 transition-colors hover:text-accent"
        >
          Back to top
          <span className="transition-transform group-hover:-translate-y-1" aria-hidden>
            ↑
          </span>
        </a>
      </div>
    </footer>
  );
}
