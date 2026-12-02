# UtkarshFlix: Netflix-style portfolio

Portfolio of Utkarsh Khandelwal (AI Engineer, Investec) presented as a streaming catalogue: a browsable home with rows and rank badges, plus a case-study page for every project.

- **"Who's watching?" profile picker** after the splash (Recruiter or Engineer), with a small avatar in the navbar to switch. Recruiter leads with impact and a simple overview diagram; Engineer gets staged deep architecture diagrams, grouped tech stack, charts, tables and design decisions.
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

## Rebuild the resume PDF

`resume/resume.html` is the editable source of the resume (fonts are in `resume/fonts/`). After editing it, print it to PDF with Chrome headless, using a throwaway profile directory:

```bash
"<path-to>/chrome.exe" --headless=new --disable-gpu --no-first-run --no-pdf-header-footer \
  --user-data-dir=<temp-profile-dir> \
  --print-to-pdf=<project-dir>/public/Utkarsh_Khandelwal_Resume.pdf \
  file:///<project-dir>/resume/resume.html
```

The output must be written to `public/Utkarsh_Khandelwal_Resume.pdf`, which the Resume buttons link to. Keep it to one US Letter page.
