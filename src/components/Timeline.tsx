import Image, { type StaticImageData } from "next/image";
import SpotlightCard from "./SpotlightCard";

// Reusable timeline (Experience & Education share the same design).
// <Timeline> = the vertical line, <TimelineItem> = one dot + card.

export function Timeline({ children }: { children: React.ReactNode }) {
  // border-l on the <ol> = the vertical line. ml-1 = leave room on the left for half a dot
  return <ol className="relative ml-1 space-y-6 border-l border-border">{children}</ol>;
}

type TimelineItemProps = {
  period: string; // e.g. "Jan 2024 – Present" or "2025"
  title: string; // e.g. job title / qualification
  subtitle: string; // e.g. company / university
  logo?: StaticImageData; // small institution/company icon — optional
  children?: React.ReactNode; // extra content (e.g. bullet points) — optional
};

export function TimelineItem({ period, title, subtitle, logo, children }: TimelineItemProps) {
  return (
    // group/item = a named group, so the dot can react when this item is hovered
    <li className="group/item reveal relative pl-6 sm:pl-8">
      {/* Accent dot on the line, aligned with the card title.
          -left-[5px] = centred on the line (dot is 10px, half = 5px). Hover = grows & glows */}
      <span className="absolute -left-[5px] top-8 size-2.5 rounded-full bg-accent ring-4 ring-background transition-transform duration-300 group-hover/item:scale-150" />

      <SpotlightCard as="div">
        {/* The logo becomes a round, tilted "sticker" stuck on the card's top-right corner
            (same vibe as the Hero polaroid). The .sticker style lives in globals.css */}
        {logo && (
          <span className="sticker absolute -right-3 -top-4 z-10 flex size-14 items-center justify-center rounded-full border-[3px] border-white bg-white p-1.5 shadow-lg shadow-black/25">
            <Image src={logo} alt="" sizes="56px" className="size-full object-contain" />
          </span>
        )}

        {/* Phone: date above the title. sm and up: title on the left, date (pill) on the right.
            Has a sticker? Push the date left a bit (sm:mr-10) so they don't overlap */}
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
