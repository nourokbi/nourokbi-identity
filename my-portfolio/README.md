# Nour Okbi — Portfolio

This portfolio is my living workspace: a place where I collect the projects I’ve built, the tools I’ve learned, and the problems I enjoy solving.

Each section is designed to guide you through that journey—starting with a quick introduction, then highlighting selected projects with previews, tech stacks, and direct links so you can explore the work (and the code) without friction.

Built with **React + Vite**, with a modular component structure and data/content separated into `src/data/`.

## Tech Stack

- React (Vite)
- CSS (component-scoped styles)
- `lucide-react` (UI icons)
- Devicon (CDN) + local SVG/PNG icons for tech/logos

## Getting Started

### Prerequisites

- Node.js (recommended: 18+)
- npm

### Install

```bash
npm install
```

### Run (dev)

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Configuration

### Contact Form (Formspree)

The contact form submits to Formspree via a Vite environment variable.

1. Create a form at https://formspree.io (free tier is fine).
2. Set the recipient email to: **nourokbi1@gmail.com**.
3. Copy your form endpoint (it looks like `https://formspree.io/f/xxxxx`).
4. Create a `.env` or `.env.local` file in the project root (or copy `.env.example` → `.env.local`).
5. Add:

```bash
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxx
```

If `VITE_FORMSPREE_ENDPOINT` is missing, the UI will show an error message instead of failing silently.

If you deploy to Vercel/Netlify/etc, add the same `VITE_FORMSPREE_ENDPOINT` value as an environment variable in your hosting dashboard.

### CV Download

CV PDFs are served from `public/cv/`.

- The download link points to: `/cv/Nour_Okbi_CV.pdf`

## Project Structure

```
public/
  cv/
    Nour_Okbi_CV.pdf

src/
  assets/
    icons/             # svg/png icons used across skills/projects/socials
    logo/              # site logo
    projects/          # project preview images
  components/
    Hero.jsx
    About.jsx
    Projects.jsx
    Skills.jsx
    Contact.jsx
    TechIcon.jsx       # renders tech icons consistently
  data/
    heroData.js
    aboutData.js
    projectsData.js    # single source of truth for projects + previews
    skillsData.js
    contactData.js
  hooks/
    useTyping.js
  App.jsx
  main.jsx
```

## Updating Content

- **Projects**: edit `src/data/projectsData.js` (titles, links, tech stack, preview images)
- **Skills**: edit `src/data/skillsData.js`
- **Hero/About/Contact**: edit the corresponding files in `src/data/`

## Assets Notes (Vite)

- Images under `src/assets/**` are imported via ESM in code (recommended for Vite builds).
- Public files (like the CV) live under `public/` and are referenced by absolute path (e.g. `/cv/...`).

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview the build locally
