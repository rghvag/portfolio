# Raghav Aggarwal — Portfolio (Flappy-Dev edition)

A playable portfolio: a Flappy-Bird–style game hero (glowing orb, parallax starfield,
each pipe cleared reveals a skill/milestone) over a clean dark + glow scrollable portfolio.

Built with **Vite + TypeScript + HTML5 Canvas** — no framework, no backend.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Edit content

All personal content lives in one file: [`src/data/content.ts`](src/data/content.ts).
Update your bio, projects, skills, experience and links there — nothing else to touch.
Fields marked `TODO(resume)` are placeholders awaiting résumé data.
Drop a `resume.pdf` into `public/` and set `profile.resumeUrl = "resume.pdf"` to enable the download button.

## Deploy

- **Vercel:** import the repo, zero config (Vite preset).
- **GitHub Pages:** `npm run build`, publish `dist/`. `base: "./"` keeps asset paths relative.

## Controls

Click / tap / `Space` / `↑` to flap. "Skip intro" or scroll jumps straight to the portfolio.
High score is saved in `localStorage`.
# portfolio
