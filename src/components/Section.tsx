// Component "pembungkus" yang kita guna semula untuk SETIAP section
// (About, Experience, Projects, Contact) supaya semua nampak konsisten.

type SectionProps = {
  id: string;               // untuk link navbar, cth: "about" -> href="#about"
  title: string;            // tajuk section
  children: React.ReactNode; // apa-apa content yang diletak di dalam <Section>...</Section>
};

export default function Section({ id, title, children }: SectionProps) {
  return (
    // scroll-mt-16 = bila scroll ke sini, tinggalkan ruang 4rem untuk navbar sticky
    // (kalau takde, tajuk section akan tersorok di bawah navbar)
    <section id={id} className="mx-auto max-w-5xl scroll-mt-16 px-6 py-20">
      <h2 className="reveal mb-10 flex items-center gap-4 text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
        {/* garisan halus di sebelah tajuk */}
        <span className="h-px flex-1 bg-border" />
      </h2>
      {children}
    </section>
  );
}
