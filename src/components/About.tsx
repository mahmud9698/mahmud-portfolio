import { education, experience, profile, skills } from "@/data/portfolio";
import Section from "./Section";
import SpotlightCard from "./SpotlightCard";
import { CodeIcon, DatabaseIcon, LayersIcon, WrenchIcon } from "./icons";

// Icon for each skills category. New category with no icon? Falls back to CodeIcon.
const skillIcons: Record<string, typeof CodeIcon> = {
  Frontend: CodeIcon,
  "Backend & Data": DatabaseIcon,
  CMS: LayersIcon,
  "Tools & Deploy": WrenchIcon,
};

// "Quick facts": pulled straight from the data, so updating portfolio.ts updates the facts too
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
      {/* BENTO: story card (2/3) + quick facts card (1/3). Phone: stacked */}
      <div className="grid gap-6 md:grid-cols-3">
        <SpotlightCard as="article" className="reveal md:col-span-2 md:p-8">
          <p className="mb-4 font-mono text-xs text-muted">~/about-me</p>
          <div className="space-y-4 leading-relaxed text-muted">
            {profile.about.map((paragraph, i) => (
              // First paragraph = "lead": slightly larger & in the main colour, to create hierarchy
              <p key={paragraph} className={i === 0 ? "text-lg text-foreground" : ""}>
                {paragraph}
              </p>
            ))}
          </div>
        </SpotlightCard>

        <SpotlightCard as="div" className="reveal flex flex-col">
          <p className="mb-4 font-mono text-xs text-muted">quick-facts</p>
          {/* <dl> = "description list": label → value pairs (semantically correct HTML) */}
          <dl className="space-y-4">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-xs text-accent">{fact.label}</dt>
                <dd className="mt-1 text-sm leading-relaxed">{fact.value}</dd>
              </div>
            ))}
          </dl>

          {/* Status: mt-auto = push it to the bottom of the card */}
          {profile.available && (
            <p className="mt-auto flex items-center gap-2 border-t border-border pt-4 text-sm text-muted">
              <span className="size-2 rounded-full bg-accent" />
              Open to new opportunities
            </p>
          )}
        </SpotlightCard>
      </div>

      {/* SKILLS: one card per category. 1 column (phone) → 2 (sm) → 4 (lg) */}
      <h3 className="reveal mt-16 mb-6 font-mono text-sm text-accent">Skills &amp; Tools</h3>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Object.entries turns { Frontend: [...], CMS: [...] }
            into [["Frontend", [...]], ["CMS", [...]]] so we can .map() over it */}
        {Object.entries(skills).map(([category, items]) => {
          const Icon = skillIcons[category] ?? CodeIcon;
          return (
            <SpotlightCard key={category} className="reveal">
              {/* Icon box: turns solid accent when the card is hovered (group-hover) */}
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
