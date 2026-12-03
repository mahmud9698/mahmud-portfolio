import { profile, skills } from "@/data/portfolio";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title="About Me">
      {/* Grid 5 kolum kat screen besar: About ambil 3, Skills ambil 2.
          Kat phone (bawah md) jadi satu kolum, tersusun atas-bawah. */}
      <div className="grid gap-12 md:grid-cols-5">
        <div className="reveal space-y-4 leading-relaxed text-muted md:col-span-3">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="reveal space-y-6 md:col-span-2">
          {/* Object.entries tukar { Frontend: [...], CMS: [...] }
              jadi [["Frontend", [...]], ["CMS", [...]]] supaya boleh .map() */}
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <h3 className="mb-3 font-mono text-sm text-accent">{category}</h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-border bg-surface px-3 py-1 text-sm"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
