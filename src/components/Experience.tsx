import { experience } from "@/data/portfolio";
import Section from "./Section";
import { Timeline, TimelineItem } from "./Timeline";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <Timeline>
        {experience.map((job) => (
          <TimelineItem
            key={`${job.company}-${job.period}`}
            period={job.period}
            title={job.role}
            subtitle={job.company}
          >
            <ul className="mt-5 space-y-2 border-t border-border pt-5 text-muted">
              {job.points.map((point) => (
                // flex + "▹" = custom bullet in the accent colour
                <li key={point} className="flex gap-3 leading-relaxed">
                  <span className="text-accent" aria-hidden>
                    ▹
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}
