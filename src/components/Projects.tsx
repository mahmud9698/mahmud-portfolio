import { projects } from "@/data/portfolio";
import Section from "./Section";
import SpotlightCard from "./SpotlightCard";
import { ExternalLinkIcon, GitHubIcon } from "./icons";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      {/* 1 column on phones, 2 columns from md (768px) up */}
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <SpotlightCard
            key={project.title}
            // flex-col + mt-auto (on the tags below) = tech tags always sit at the bottom of the card,
            // even when descriptions differ in length
            className="reveal flex flex-col hover:-translate-y-1"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                {project.client && (
                  <p className="mb-1 font-mono text-xs text-muted">{project.client}</p>
                )}
                {/* group-hover = title turns accent when the CARD is hovered (not just the title) */}
                <h3 className="text-lg font-semibold transition-colors group-hover:text-accent">
                  {project.title}
                </h3>
              </div>

              {/* Link icons: only shown if the link exists in the data */}
              <div className="flex shrink-0 gap-3 text-muted">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source code on GitHub`}
                    className="transition-colors hover:text-accent"
                  >
                    <GitHubIcon />
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live site`}
                    className="transition-colors hover:text-accent"
                  >
                    <ExternalLinkIcon />
                  </a>
                )}
              </div>
            </div>

            <p className="mt-3 leading-relaxed text-muted">{project.description}</p>

            <ul className="mt-auto flex flex-wrap gap-2 pt-6 font-mono text-xs text-accent">
              {project.tech.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </SpotlightCard>
        ))}
      </ul>
    </Section>
  );
}
