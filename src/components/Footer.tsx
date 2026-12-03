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
      {/* "Back to top" dah pindah ke butang terapung (BackToTop.tsx) */}
      <div className="mx-auto max-w-5xl px-6 py-8 text-center text-sm text-muted">
        <p>
          © <CurrentYear /> {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
