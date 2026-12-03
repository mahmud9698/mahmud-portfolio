import type { StaticImageData } from "next/image";
import smkpbLogo from "@/assets/logos/smkpb.png";
import uitmLogo from "@/assets/logos/uitm.png";

// Semua content portfolio ada kat sini.
// Nak update website? Edit file ni je — component akan baca dari sini.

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
  logo?: StaticImageData; // ikon kecil (optional). Letak gambar dalam src/assets/logos
};

// URL website live. Digunakan untuk link preview (OG image) — kalau tukar domain, tukar sini.
export const siteUrl = "https://mahmud-portfolio-site.vercel.app";

export const profile = {
  name: "Mahmud Sayuti",
  fullName: "Mahmud Sayuti Bin Mustarim",
  // Tajuk umum (Hero, tab browser, OG image). Jawatan RASMI kekal dalam "experience" di bawah
  role: "Software Engineer",
  // Badge "Available for work" kat Hero. Tukar false bila dah tak cari kerja / projek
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
    github: "https://github.com/mahmud9698", // TODO: tukar ke link repo bila dah push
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

// Link navbar (desktop & menu phone guna senarai yang sama).
// href "#about" = scroll ke element yang ada id="about"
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
  // Butang "Download CV" keluar automatik bila ni bukan null.
  // Cara: letak fail PDF kat public/cv.pdf, lepas tu tukar jadi "/cv.pdf"
  cv: null as string | null,
};
