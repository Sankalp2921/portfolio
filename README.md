# Sankalp Khade — Portfolio v2

A responsive React + Vite portfolio for GitHub Pages.

## Stack
- React 18 + Vite
- Tailwind CSS v4 (Vite plugin) with custom responsive design system
- Lucide React icons
- GitHub Pages deployment via `gh-pages`

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages
The Vite `base` is configured as `/portfolio/` for `https://sankalp2921.github.io/portfolio/`.

```bash
npm run deploy
```

The repository must have GitHub Pages configured to publish from the `gh-pages` branch. Alternatively, configure GitHub Actions to publish the `dist` directory.

## Personalization notes
- Update links and project descriptions in `src/main.jsx`.
- Replace `public/assets/profile.jpg` to change the profile photo.
- The old supplied resume is retained as `resume-legacy.pdf` but is intentionally not linked: its GATE reference says 2026 and some details need updating. Add a refreshed `resume.pdf` and enable the resume download CTA when ready.
- Add verified certificates in the Certifications section when available.
