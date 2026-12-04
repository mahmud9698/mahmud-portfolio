import type { StaticImageData } from "next/image";
import smkpbLogo from "@/assets/logos/smkpb.png";
import uitmLogo from "@/assets/logos/uitm.png";

// All portfolio content lives here.
// Want to update the website? Just edit this file — the components read from it.

export type Project = {
  title: string;
  client?: string;
  description: string;
  tech: string[];
  link?: string;
  github?: string;
  image?: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  points: string[];
};

export type Education = {
  qualification: string;
  institution: string;
  year: string;
  logo?: StaticImageData; // small icon (optional). Put the image in src/assets/logos
};

// Live website URL. Used for link previews (OG image) — if the domain changes, update it here.
export const siteUrl = "https://mahmud-portfolio-site.vercel.app";

export const profile = {
  name: "Mahmud Sayuti",
  fullName: "Mahmud Sayuti Bin Mustarim",
  // General title (Hero, browser tab, OG image). The OFFICIAL job title stays in "experience" below
  role: "Software Engineer",
  // "Available for work" badge in the Hero. Set to false when no longer looking for work / projects
  available: true,
  tagline:
    "Focused on the frontend — building modern web experiences with Next.js, Tailwind, and a healthy dose of AI.",
  about: [
    "Hi, I'm Mahmud, a software engineer with a passion for the frontend. I enjoy turning ideas into clean, responsive websites. I work mainly with Next.js, React, and Tailwind CSS, with some experience connecting apps to Supabase on the backend.",
    "I'm a big believer in using AI tools to work smarter: they help me prototype quickly, learn new tech faster, and spend more time on what matters — building things people actually enjoy using.",
    "Currently, I'm a Frontend Developer at GrowthOps Asia, and I'm always looking to sharpen my skills and take on new challenges.",
  ],
};

export const skills: Record<string, string[]> = {
  Frontend: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  "Backend & Data": ["Next.js API Routes", "Supabase"],
  "CMS": ["Payload CMS", "Adobe AEM"],
  "Tools & Deploy": ["Git", "GitHub", "VS Code", "Vercel", "Netlify", "AI coding tools"],
};

export const experience: Experience[] = [
  {
    company: "GrowthOps Asia",
    role: "Frontend Developer",
    period: "Jan 2024 – Present",
    points: [
      "Translate UI designs into responsive, pixel-accurate frontend code for client websites and tools.",
      "Built the Customer Needs Identifying Tool (CNIT) for UOB, helping match customers to the banking services they need.",
      "Developed a CMS-driven website with Payload CMS and maintain an enterprise website on Adobe Experience Manager (AEM).",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Customer Needs Identifying Tool (CNIT)",
    client: "UOB",
    description:
      "An interactive tool that helps identify customers' needs and intentions, matching them to the right UOB services.",
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Opus Website",
    client: "Opus",
    description:
      "A full Next.js website powered by Payload CMS, letting the client team manage content without touching code.",
    tech: ["Next.js", "React", "Payload CMS"],
  },
  {
    title: "Taylor's Website Maintenance",
    client: "Taylor's",
    description:
      "Ongoing maintenance and feature updates for a large-scale website built on Adobe Experience Manager.",
    tech: ["Adobe AEM", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Personal Portfolio",
    description:
      "This website — a minimal, responsive portfolio with dark mode, built from scratch.",
    tech: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    github: "https://github.com/mahmud9698", // TODO: change to the repo link once pushed
  },
];

export const education: Education[] = [
  {
    qualification: "Bachelor of Computer Science",
    institution: "Universiti Teknologi MARA (UiTM)",
    year: "2025",
    logo: uitmLogo,
  },
  {
    qualification: "Diploma in Computer Science",
    institution: "Universiti Teknologi MARA (UiTM)",
    year: "2020",
    logo: uitmLogo,
  },
  {
    qualification: "Sijil Pelajaran Malaysia (SPM)",
    institution: "SMK Pekan Baru, Muar",
    year: "2015",
    logo: smkpbLogo,
  },
];

// Navbar links (desktop and the mobile menu share the same list).
// href "#about" = scroll to the element with id="about"
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const contact = {
  email: "starmahmud82@gmail.com",
  linkedin: "https://www.linkedin.com/in/mahmud-sayuti/",
  github: "https://github.com/mahmud9698",
  // WhatsApp username (without @). The link becomes wa.me/mahmudsayuti → phone number stays hidden.
  // If the username link doesn't work for others, switch to a number: "60123456789"
  whatsapp: "mahmudsayuti",
  // Pre-filled message when someone opens the WhatsApp chat (they can still edit it before sending)
  whatsappMessage: "Whats up Bangmud? ada baik-baik ka?",
  // The "Download CV" button appears automatically when this isn't null.
  // How: put the PDF at public/cv.pdf, then change this to "/cv.pdf"
  cv: null as string | null,
};
