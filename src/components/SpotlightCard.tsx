"use client"; // Listens to mouse movement, so it's a Client Component

/*
  The site's standard card: bg-surface + border + an accent glow that follows the mouse.
  Every section (About, Skills, Experience, Education, Projects) uses the same card
  for a consistent design. Want to change how cards look? Just change it here.

  We only set --x/--y (the mouse position INSIDE the card); the .card-spotlight CSS draws the glow.
  The card's content (children) can still be Server Components — "use client" doesn't "spread"
  to children passed in from outside.
*/
type SpotlightCardProps = {
  as?: "li" | "div" | "article"; // HTML tag (li inside lists, div/article elsewhere)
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
