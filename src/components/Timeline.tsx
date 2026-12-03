// Timeline yang boleh guna semula (Experience & Education guna design yang sama).
// <Timeline> = garisan menegak, <TimelineItem> = satu titik + content.

export function Timeline({ children }: { children: React.ReactNode }) {
  // border-l pada <ol> = garisan menegak
  return <ol className="relative space-y-12 border-l border-border">{children}</ol>;
}

type TimelineItemProps = {
  period: string;   // cth: "Jan 2024 – Present" atau "2025"
  title: React.ReactNode;
  children?: React.ReactNode; // content tambahan (cth: bullet point) — optional
};

export function TimelineItem({ period, title, children }: TimelineItemProps) {
  return (
    <li className="reveal relative pl-8">
      {/* Titik emerald atas garisan.
          absolute + -left-[5px] = letak tepat di tengah garisan (titik 10px lebar, separuh = 5px) */}
      <span className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-accent ring-4 ring-background" />

      <p className="font-mono text-sm text-muted">{period}</p>
      <h3 className="mt-1 text-xl font-semibold">{title}</h3>
      {children}
    </li>
  );
}
