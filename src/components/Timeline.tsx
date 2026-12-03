import Image, { type StaticImageData } from "next/image";
import SpotlightCard from "./SpotlightCard";

// Timeline yang boleh guna semula (Experience & Education guna design yang sama).
// <Timeline> = garisan menegak, <TimelineItem> = satu titik + card.

export function Timeline({ children }: { children: React.ReactNode }) {
  // border-l pada <ol> = garisan menegak. ml-1 = bagi ruang separuh titik kat kiri
  return <ol className="relative ml-1 space-y-6 border-l border-border">{children}</ol>;
}

type TimelineItemProps = {
  period: string; // cth: "Jan 2024 – Present" atau "2025"
  title: string; // cth: jawatan / kelulusan
  subtitle: string; // cth: syarikat / universiti
  logo?: StaticImageData; // ikon kecil institusi/syarikat — optional
  children?: React.ReactNode; // content tambahan (cth: bullet point) — optional
};

export function TimelineItem({ period, title, subtitle, logo, children }: TimelineItemProps) {
  return (
    // group/item = nama group sendiri, supaya titik boleh bertindak bila hover item ni
    <li className="group/item reveal relative pl-6 sm:pl-8">
      {/* Titik accent atas garisan, sejajar dengan tajuk card.
          -left-[5px] = tengah garisan (titik 10px, separuh = 5px). Hover = membesar & bercahaya */}
      <span className="absolute -left-[5px] top-8 size-2.5 rounded-full bg-accent ring-4 ring-background transition-transform duration-300 group-hover/item:scale-150" />

      <SpotlightCard as="div">
        {/* Logo jadi "sticker" bulat, senget, ditampal kat bucu kanan atas card
            (sama vibe dengan polaroid kat Hero). Gaya .sticker dlm globals.css */}
        {logo && (
          <span className="sticker absolute -right-3 -top-4 z-10 flex size-14 items-center justify-center rounded-full border-[3px] border-white bg-white p-1.5 shadow-lg shadow-black/25">
            <Image src={logo} alt="" sizes="56px" className="size-full object-contain" />
          </span>
        )}

        {/* Phone: tarikh atas tajuk. sm ke atas: tajuk kiri, tarikh (pill) kanan.
            Ada sticker? Tolak tarikh ke kiri sikit (sm:mr-10) supaya tak bertindih */}
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div className={logo ? "pr-10 sm:pr-0" : ""}>
            <h3 className="text-lg font-semibold transition-colors group-hover:text-accent">{title}</h3>
            <p className="mt-1 text-sm text-accent">{subtitle}</p>
          </div>
          <p
            className={`w-fit shrink-0 rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-muted ${
              logo ? "sm:mr-10" : ""
            }`}
          >
            {period}
          </p>
        </div>
        {children}
      </SpotlightCard>
    </li>
  );
}
