import { contact } from "@/data/portfolio";
import Section from "./Section";
import CopyEmailButton from "./CopyEmailButton";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from "./icons";

// WhatsApp message (change it in portfolio.ts).
// encodeURIComponent = converts spaces/symbols into a URL-safe format (e.g. space → %20)
const waMessage = encodeURIComponent(contact.whatsappMessage);

// Social links: easy to extend (e.g. Twitter/X, Dribbble) — just add one line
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
          {/* mailto: = opens the user's email app with the address pre-filled */}
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-4 font-medium text-background transition-colors hover:bg-accent-hover"
          >
            <MailIcon />
            Say Hello
          </a>
          {/* WhatsApp: wa.me/<username> opens the chat directly (app on phone, WhatsApp Web on desktop).
              Official WhatsApp green (#25D366). Dark text, not white: white on this bright green
              is hard to read (low contrast), dark is clearer. */}
          <a
            href={`https://wa.me/${contact.whatsapp}?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-6 py-4 font-medium text-[#052e16] transition-colors hover:bg-[#1ebe5b]"
          >
            <WhatsAppIcon />
            WhatsApp
          </a>
          {/* (8) Many people use Gmail on the web, where mailto opens nothing. Copy = safe fallback */}
          <CopyEmailButton email={contact.email} />
        </div>

        {/* (11) CV: shows automatically when contact.cv is set */}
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
