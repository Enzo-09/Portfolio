# enzo.dev — Software Engineering Portfolio

Minimalist, technical software engineering portfolio built with **Vite**, **React**, **TypeScript**, **Tailwind CSS v4**, and **Lucide Icons**.

## Structure

- `src/data/portfolio.ts` — Single typed source of truth for all content (metadata, links, hero copy, projects + case studies, technical stack, and about section).
- `src/components/` — Modular UI components (`Navbar`, `Hero`, `ProjectsSection`, `ProjectModal`, `StackSection`, `AboutSection`, `Footer`).
- `public/cv.pdf` — Place your resume PDF here so both the navbar and hero CV buttons link to it directly.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
