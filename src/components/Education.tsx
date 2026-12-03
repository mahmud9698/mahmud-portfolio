import { education } from "@/data/portfolio";
import Section from "./Section";
import { Timeline, TimelineItem } from "./Timeline";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <Timeline>
        {education.map((edu) => (
          <TimelineItem
            key={edu.qualification}
            period={edu.year}
            title={edu.qualification}
            subtitle={edu.institution}
            logo={edu.logo}
          />
        ))}
      </Timeline>
    </Section>
  );
}
