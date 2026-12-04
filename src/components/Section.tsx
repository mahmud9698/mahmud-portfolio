// A "wrapper" component reused for EVERY section
// (About, Experience, Projects, Contact) so they all look consistent.

type SectionProps = {
  id: string;               // for navbar links, e.g. "about" -> href="#about"
  title: string;            // section heading
  children: React.ReactNode; // whatever content is placed inside <Section>...</Section>
};

export default function Section({ id, title, children }: SectionProps) {
  return (
    // scroll-mt-16 = when scrolling here, leave 4rem of space for the sticky navbar
    // (without it, the section heading would be hidden under the navbar)
    <section id={id} className="mx-auto max-w-5xl scroll-mt-16 px-6 py-20">
      <h2 className="reveal mb-10 flex items-center gap-4 text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
        {/* thin line next to the heading */}
        <span className="h-px flex-1 bg-border" />
      </h2>
      {children}
    </section>
  );
}
