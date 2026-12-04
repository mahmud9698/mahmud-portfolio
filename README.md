# Mahmud Sayuti — Portfolio

Personal portfolio website showcasing my experience, projects and contact details.

**Live site:** https://mahmud-portfolio-site.vercel.app

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router) with React 19
- [Tailwind CSS 4](https://tailwindcss.com)
- TypeScript
- Hosted on [Vercel](https://vercel.com)

## Features

- **Works on any screen.** The layout adjusts for phones, tablets and desktops.
- **Dark and light mode.** Follows your device setting by default and remembers your choice.
- **Animated background.** Floating dots that connect and react to your mouse.
- **Smooth scrolling effects.** The navbar turns see-through, a bar shows how far you've read, and sections fade in as you scroll.
- **Easy navigation.** The menu highlights the section you're currently viewing.
- **Simple contact.** Reach me by email, WhatsApp or LinkedIn in one click.
- **Comfortable for everyone.** If a visitor has "Reduce Motion" turned on in their phone or computer settings, the site switches off its animations automatically.

## Getting Started

Requirements: Node.js 20 or later.

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000.

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start the dev server     |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint`  | Run ESLint               |

## Project Structure

```
src/
├── app/          Layout, main page, 404 page, favicon and social preview image
├── components/   Page sections (Hero, About, Projects, etc.) and shared UI
├── data/         portfolio.ts — all site content
└── lib/          Hooks for theme, scroll tracking and canvas animation
```

## Updating Content

All text, links, work experience and projects are stored in `src/data/portfolio.ts`, so content changes only need that one file.

Theme colours are defined as CSS variables in `src/app/globals.css`.

## Contact

Mahmud Sayuti — starmahmud82@gmail.com · [LinkedIn](https://www.linkedin.com/in/mahmud-sayuti/)
