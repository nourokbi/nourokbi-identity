# Nour Okbi — Portfolio (React + Vite)

## Setup

```bash
npm create vite@latest my-portfolio -- --template react
cd my-portfolio
npm install
```

Replace the generated `src/` folder contents with the files provided:

- `src/App.jsx`
- `src/components/Hero.jsx`
- `src/components/Hero.css`

Then run:

```bash
npm run dev
```

## Dependencies

Uses React + Vite with `lucide-react` for icons.

## Contact Form

The contact form posts to Formspree.

- Create a `.env` file (or `.env.local`) in the project root.
- Add your endpoint:
  - `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxx`

If `VITE_FORMSPREE_ENDPOINT` is missing, the UI will show a helpful error message instead of silently failing.

## CV Download

CV PDFs are served from `public/cv/`.

- Navbar + Contact button downloads: `/cv/Nour_Okbi_CV.pdf`

## Structure

```
src/
  App.jsx              # root — mounts Hero (more sections coming)
  components/
    Hero.jsx           # sidebar nav + hero section logic
    Hero.css           # all styles + CSS variables + responsive
```

## Fonts (loaded via Google Fonts in Hero.css)

- **Playfair Display** — headings, logo, nav
- **DM Mono** — labels, typing animation, decorative text
- **Outfit** — body, summary, buttons
