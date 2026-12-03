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
};

// URL website live. Digunakan untuk link preview (OG image) — kalau tukar domain, tukar sini.
export const siteUrl = "https://mahmud-portfolio-site.vercel.app";

export const profile = {
  name: "Mahmud Sayuti",
  fullName: "Mahmud Sayuti Bin Mustarim",
  role: "Frontend Developer",
  tagline:
    "Building modern web experiences with Next.js, Tailwind, and a healthy dose of AI.",
  about: [
    "Hi, I'm Mahmud, a frontend developer who enjoys turning ideas into clean, responsive websites. I work mainly with Next.js, React, and Tailwind CSS, with some experience connecting apps to Supabase on the backend.",
    "I'm a big believer in using AI tools to work smarter: they help me prototype quickly, learn new tech faster, and spend more time on what matters — building things people actually enjoy using.",
    "Currently, I'm a Frontend Developer at GrowthOps Asia, and I'm always looking to sharpen my skills and take on new challenges.",
  ],
};

export const skills: Record<string, string[]> = {
  Frontend: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  "Backend & Data": ["Next.js API Routes", "Supabase"],
  "CMS": ["Payload CMS", "Adobe Experience Manager (AEM)"],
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
  },
  {
    qualification: "Diploma in Computer Science",
    institution: "Universiti Teknologi MARA (UiTM)",
    year: "2020",
  },
  {
    qualification: "Sijil Pelajaran Malaysia (SPM)",
    institution: "SMK Pekan Baru, Muar",
    year: "2015",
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
  cv: null as string | null, // nanti letak "/cv.pdf" dalam folder public
};
