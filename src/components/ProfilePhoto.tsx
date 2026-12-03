import Image from "next/image";
// Static import: Next.js tahu saiz gambar masa build (takde layout shift)
// & auto buat versi kabur kecil untuk placeholder="blur"
import photo from "@/assets/profile.jpg";
import { profile } from "@/data/portfolio";

// Gambar gaya polaroid: kertas putih, caption bawah, senget macam ditampal kat dinding.
// Ada satu lagi "polaroid kosong" kat belakang (bertindan) supaya nampak ada dimensi.
export default function ProfilePhoto({ className = "" }: { className?: string }) {
  return (
    // group = hover kat mana-mana bahagian, kedua-dua kertas bergerak
    <div className={`group relative w-56 sm:w-60 md:w-72 ${className}`}>
      {/* Cahaya accent lembut di belakang: buat polaroid "timbul" dari background */}
      <span aria-hidden className="absolute -inset-6 -z-10 rounded-full bg-accent/20 blur-3xl" />

      {/* Kertas belakang: senget arah bertentangan, sedikit pudar.
          Hover: kembang lagi (macam kad dibuka kipas) */}
      <span
        aria-hidden
        className="absolute inset-0 -rotate-6 rounded-sm bg-[#fafaf7]/70 shadow-lg shadow-black/20 transition duration-300 group-hover:-rotate-10"
      />

      <figure
        // rotate-3 = senget 3°. Hover: jadi lurus & besar sikit (macam orang ambil polaroid tu)
        // Tailwind rotate/scale guna property CSS sendiri, jadi tak bergaduh dengan animasi fade-up
        className="relative rotate-3 rounded-sm bg-[#fafaf7] p-3 pb-0 shadow-xl shadow-black/25 transition duration-300 group-hover:rotate-0 group-hover:scale-105"
      >
        {/* Pita pelekat (tape) kat atas, warna accent separa lutsinar.
            -rotate-8: polaroid dah senget +3°, jadi pita nampak senget -5° */}
        <span
          aria-hidden
          className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-8 bg-accent/40 backdrop-blur-sm"
        />

        <Image
          src={photo}
          alt={`Photo of ${profile.name}`}
          placeholder="blur"
          // preload = gambar ni dalam Hero (nampak terus), jadi browser download awal
          preload
          // sizes = lebar sebenar kat skrin → browser download saiz yang padan
          sizes="(min-width: 768px) 264px, (min-width: 640px) 216px, 200px"
          className="aspect-4/5 h-auto w-full object-cover"
        />

        {/* Caption: text gelap sebab kertas polaroid sentiasa putih (light & dark mode) */}
        <figcaption className="py-3 text-center font-mono text-sm text-neutral-600 sm:py-4">
          that&apos;s me 👋
        </figcaption>
      </figure>
    </div>
  );
}
