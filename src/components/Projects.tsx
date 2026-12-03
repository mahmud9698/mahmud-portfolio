import { projects } from "@/data/portfolio";
import Section from "./Section";
import { ExternalLinkIcon, GitHubIcon } from "./icons";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      {/* 1 kolum kat phone, 2 kolum dari md (768px) ke atas */}
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <li
            key={project.title}
            // flex-col + mt-auto (kat tag di bawah) = tag tech sentiasa di bawah card,
            // walaupun description panjang pendek berbeza
            className="reveal group flex flex-col rounded-xl border border-border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-accent"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                {project.client && (
                  <p className="mb-1 font-mono text-xs text-muted">{project.client}</p>
                )}
                {/* group-hover = tajuk jadi emerald bila hover KAD (bukan tajuk) */}
                <h3 className="text-lg font-semibold transition-colors group-hover:text-accent">
                  {project.title}
                </h3>
              </div>

              {/* Ikon link: hanya keluar kalau link wujud dalam data */}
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
          </li>
        ))}
      </ul>
    </Section>
  );
}
