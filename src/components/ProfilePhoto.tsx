import Image from "next/image";
// Static import: Next.js knows the image size at build time (no layout shift)
// & automatically generates a small blurred version for placeholder="blur"
import photo from "@/assets/profile.jpg";
import { profile } from "@/data/portfolio";

// Polaroid-style photo: white paper, caption at the bottom, tilted like it's pinned to a wall.
// A second "blank polaroid" is stacked behind it to add depth.
export default function ProfilePhoto({ className = "" }: { className?: string }) {
  return (
    // group = hovering anywhere moves both papers
    <div className={`group relative w-56 sm:w-60 md:w-72 ${className}`}>
      {/* Soft accent glow behind: makes the polaroid "pop" off the background */}
      <span aria-hidden className="absolute -inset-6 -z-10 rounded-full bg-accent/20 blur-3xl" />

      {/* Back paper: tilted the opposite way, slightly faded.
          Hover: fans out further (like spreading a hand of cards) */}
      <span
        aria-hidden
        className="absolute inset-0 -rotate-6 rounded-sm bg-[#fafaf7]/70 shadow-lg shadow-black/20 transition duration-300 group-hover:-rotate-10"
      />

      <figure
        // rotate-3 = tilted 3°. Hover: straightens & grows a bit (like someone picking up the polaroid)
        // Tailwind rotate/scale use their own CSS properties, so they don't clash with the fade-up animation
        className="relative rotate-3 rounded-sm bg-[#fafaf7] p-3 pb-0 shadow-xl shadow-black/25 transition duration-300 group-hover:rotate-0 group-hover:scale-105"
      >
        {/* Sticky tape at the top, in semi-transparent accent color.
            -rotate-8: the polaroid is already tilted +3°, so the tape appears tilted -5° */}
        <span
          aria-hidden
          className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-8 bg-accent/40 backdrop-blur-sm"
        />

        <Image
          src={photo}
          alt={`Photo of ${profile.name}`}
          placeholder="blur"
          // preload = this image is in the Hero (visible immediately), so the browser downloads it early
          preload
          // sizes = actual on-screen width → browser downloads the matching size
          sizes="(min-width: 768px) 264px, (min-width: 640px) 216px, 200px"
          className="aspect-4/5 h-auto w-full object-cover"
        />

        {/* Caption: dark text because the polaroid paper is always white (light & dark mode) */}
        <figcaption className="py-3 text-center font-mono text-sm text-neutral-600 sm:py-4">
          that&apos;s me 👋
        </figcaption>
      </figure>
    </div>
  );
}
