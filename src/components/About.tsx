import { education, experience, profile, skills } from "@/data/portfolio";
import Section from "./Section";
import SpotlightCard from "./SpotlightCard";
import { CodeIcon, DatabaseIcon, LayersIcon, WrenchIcon } from "./icons";

// Ikon untuk setiap kategori skills. Kategori baru takde ikon? Guna CodeIcon.
const skillIcons: Record<string, typeof CodeIcon> = {
  Frontend: CodeIcon,
  "Backend & Data": DatabaseIcon,
  CMS: LayersIcon,
  "Tools & Deploy": WrenchIcon,
};

// "Quick facts": diambil terus dari data, jadi update portfolio.ts = facts pun ikut
const current = experience[0];
const latestEdu = education[0];
const facts = [
  { label: "Role", value: profile.role },
  { label: "Currently", value: `${current.role} @ ${current.company}` },
  { label: "Education", value: `${latestEdu.qualification}, ${latestEdu.institution}` },
];

export default function About() {
  return (
    <Section id="about" title="About Me">
      {/* BENTO: card cerita (2/3) + card quick facts (1/3). Phone: atas-bawah */}
      <div className="grid gap-6 md:grid-cols-3">
        <SpotlightCard as="article" className="reveal md:col-span-2 md:p-8">
          <p className="mb-4 font-mono text-xs text-muted">~/about-me</p>
          <div className="space-y-4 leading-relaxed text-muted">
            {profile.about.map((paragraph, i) => (
              // Perenggan pertama = "lead": besar sikit & warna utama, supaya ada hierarki
              <p key={paragraph} className={i === 0 ? "text-lg text-foreground" : ""}>
                {paragraph}
              </p>
            ))}
          </div>
        </SpotlightCard>

        <SpotlightCard as="div" className="reveal flex flex-col">
          <p className="mb-4 font-mono text-xs text-muted">quick-facts</p>
          {/* <dl> = "description list": pasangan label → nilai (betul dari segi HTML) */}
          <dl className="space-y-4">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-xs text-accent">{fact.label}</dt>
                <dd className="mt-1 text-sm leading-relaxed">{fact.value}</dd>
              </div>
            ))}
          </dl>

          {/* Status: mt-auto = tolak ke bawah card */}
          {profile.available && (
            <p className="mt-auto flex items-center gap-2 border-t border-border pt-4 text-sm text-muted">
              <span className="size-2 rounded-full bg-accent" />
              Open to new opportunities
            </p>
          )}
        </SpotlightCard>
      </div>

      {/* SKILLS: satu card setiap kategori. 1 kolum (phone) → 2 (sm) → 4 (lg) */}
      <h3 className="reveal mt-16 mb-6 font-mono text-sm text-accent">Skills &amp; Tools</h3>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Object.entries tukar { Frontend: [...], CMS: [...] }
            jadi [["Frontend", [...]], ["CMS", [...]]] supaya boleh .map() */}
        {Object.entries(skills).map(([category, items]) => {
          const Icon = skillIcons[category] ?? CodeIcon;
          return (
            <SpotlightCard key={category} className="reveal">
              {/* Kotak ikon: bertukar jadi accent penuh bila hover card (group-hover) */}
              <span className="inline-flex rounded-lg border border-border bg-background p-2 text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-background">
                <Icon />
              </span>
              <h4 className="mt-4 font-semibold">{category}</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-border bg-background px-2.5 py-1 text-xs text-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          );
        })}
      </ul>
    </Section>
  );
}
