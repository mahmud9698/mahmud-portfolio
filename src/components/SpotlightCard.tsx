"use client"; // Dengar pergerakan mouse, jadi Client Component

/*
  Card standard website ni: bg-surface + border + cahaya accent ikut mouse.
  Semua section (About, Skills, Experience, Education, Projects) guna card yang sama
  supaya design konsisten. Tukar rupa card? Tukar kat sini je.

  Kita cuma set --x/--y (kedudukan mouse DALAM card); CSS .card-spotlight lukis cahaya.
  Content card (children) masih boleh jadi Server Component — "use client" tak "berjangkit"
  pada children yang dihantar dari luar.
*/
type SpotlightCardProps = {
  as?: "li" | "div" | "article"; // tag HTML (li dalam senarai, div/article untuk yang lain)
  className?: string;
  children: React.ReactNode;
};

export default function SpotlightCard({ as: Tag = "li", className = "", children }: SpotlightCardProps) {
  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
  }

  return (
    <Tag
      onPointerMove={onPointerMove}
      className={`card-spotlight group rounded-xl border border-border bg-surface p-6 transition duration-300 hover:border-accent ${className}`}
    >
      {children}
    </Tag>
  );
}
