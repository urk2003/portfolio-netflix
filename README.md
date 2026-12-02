# UtkarshFlix: Netflix-style portfolio

Portfolio of Utkarsh Khandelwal (AI Engineer, Investec) presented as a streaming catalogue: a browsable home with rows and rank badges, plus a case-study page for every project.

- **Recruiter / Engineer mode** (profile-style switch in the navbar): Recruiter leads with impact; Engineer adds the architecture diagram and grouped tech stack.
- **Code-rendered visuals**: hand-built SVG architecture diagrams and scroll-triggered stat counters, no screenshots.
- **Splash intro** once per session; all motion respects `prefers-reduced-motion`.
- Static site, hash routing, so it works on any static host.

## Stack

Vite, React 19, Tailwind CSS v4, React Router (hash routing). No backend.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # production bundle in dist/
npm run lint
```

Node 20.19+ or 22.12+ is recommended (Vite 8 requirement).

## Edit the content

Everything shown on the site comes from `src/data/content.js`: profile, projects (stats, tech stack, architecture diagram spec), skills and leadership. Edit that file and rebuild.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.

The spec and plan this was built from are in `docs/superpowers/`.
