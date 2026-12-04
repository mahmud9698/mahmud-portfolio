import { contact } from "@/data/portfolio";
import Section from "./Section";
import CopyEmailButton from "./CopyEmailButton";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

// Link sosial: senang tambah (cth: Twitter/X, Dribbble) — tambah satu baris je
const socials = [
  { label: "LinkedIn", href: contact.linkedin, Icon: LinkedInIcon },
  { label: "GitHub", href: contact.github, Icon: GitHubIcon },
];

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="reveal mx-auto max-w-xl py-8 text-center">
        <h3 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Let&apos;s work together
        </h3>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          Have a project in mind, an opportunity to share, or just want to say hi?
          My inbox is always open — I&apos;ll get back to you as soon as I can.
        </p>

        <div className="mt-10 inline-flex flex-col md:flex-row md:justify-center gap-4">
          {/* mailto: = buka app email user dengan alamat dah terisi */}
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-4 font-medium text-background transition-colors hover:bg-accent-hover"
          >
            <MailIcon />
            Say Hello
          </a>
          {/* (8) Ramai guna Gmail web, mailto tak buka apa-apa. Copy = selamat */}
          <CopyEmailButton email={contact.email} />
        </div>

        {/* (11) CV: keluar automatik bila contact.cv di-set */}
        {contact.cv && (
          <a
            href={contact.cv}
            download
            className="mt-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            <DownloadIcon className="size-4" />
            Download my CV
          </a>
        )}

        <ul className="mt-10 flex justify-center gap-6">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="block text-muted transition-colors hover:text-accent"
              >
                <Icon className="size-6" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
