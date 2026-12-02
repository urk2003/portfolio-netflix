# Netflix-Style Portfolio — Design

Date: 2026-12-02
Owner: Utkarsh Khandelwal (AI Engineer, Investec; MCA, VJTI)
Location: `~/portfolio-netflix` (Vite + React + Tailwind v4, already scaffolded)

## Intent and why

Utkarsh previously built a Netflix-style portfolio on a work laptop and lost it. He is rebuilding it and wants it to be "the best portfolio out there." The audience is recruiters and hiring managers (AI/fintech/engineering roles) who skim fast, plus engineers who will dig into detail. The Netflix metaphor is the navigation layer; the differentiator is depth and craft in the case studies, not a UI reskin. Source of truth for content is his resume (`Utkarsh_Khandelwal_Resume.pdf`, Dec 2026), already encoded in `src/data/content.js`.

## Goals

1. Netflix-style home: hero, horizontally scrolling rows, hover/click affordances, "Browse by Genre" skills.
2. A dedicated case-study page per project (Iris, PCM Research AI, Transcribe AI, DRHP to Excel, Azure Platform Engineering, Waste Segmentation) reached by route.
3. Case studies built around code-rendered visuals: architecture diagrams as SVG/React components, animated before/after metric counters triggered on scroll, a per-project tech-stack visual.
4. **Recruiter / Engineer mode toggle** (Netflix "profile" metaphor). Recruiter mode leads with impact and metrics. Engineer mode expands architecture, trade-offs and stack detail. Mode persists across navigation and reloads.
5. Polish borrowed from Netflix: intro splash animation on first load, Top-10-style rank badges on Investec project cards.
6. Responsive (mobile through desktop), keyboard accessible, good Lighthouse scores.

## Non-goals

- No live AI/RAG chatbot or any backend. Static site only.
- No fake autoplay "trailers" for projects.
- No real screenshots or photos (none available); all visuals generated in code.
- No blog, CMS, or analytics in this phase.

## Anti-goals (failure even if it works)

- Looks like a generic Netflix-clone template.
- Overstates or invents claims not in the resume. Metrics shown must come from the resume.
- Leaks proprietary Investec detail beyond what the resume already states (see Constraints).
- Splash/animations that slow first paint, annoy repeat visitors, or ignore `prefers-reduced-motion`.

## Constraints

- Stack fixed: Vite 8, React, Tailwind CSS v4 (`@tailwindcss/vite`), plus React Router for case-study routes. Node 20.17 (Vite engine warnings are cosmetic so far).
- Investec work is proprietary: case-study architecture diagrams must be conceptual and built only from facts in the resume (e.g. Azure AI Foundry Agents, FastAPI, Neo4j, SharePoint, Podman Compose, Azure DevOps). No invented internals. Where the resume is silent, the page says less rather than guessing.
- Hosting undecided; build must work as a plain static bundle, with a router setup that survives static hosting (decide hash vs. history routing against the eventual host).
- Resume PDF is served from `public/` for download.

## Approaches considered

- **A — Cinematic Netflix fidelity** (splash, ranking badges, fake trailers, sound). Shows frontend craft, not engineering depth. Only the splash and badges adopted.
- **B — Case-study engine** (diagrams, animated metrics, stack visuals). Matches his actual work. **Chosen as backbone.**
- **C — Recruiter/Engineer mode toggle.** Cheap, memorable, useful. **Chosen as signature feature.**

Chosen: B + C, with A's splash and rank badges. Rejected: fake trailers (look worse than they sound for software).

## Decided structure

- Routes: `/` home, `/work/:id` case study. Existing `Modal` becomes a quick-preview that links to the full page.
- Mode state lives in a React context, persisted to `localStorage`, switcher in the navbar styled like a Netflix profile picker.
- Case-study content is data-driven from `src/data/content.js`, extended per project (problem, approach, impact metrics, stack, diagram spec). Page layout is one template; modes change which sections are shown/expanded.
- Hero currently features Iris; its "More Info" button routes to Iris's case study.

## Calls made after builder check

Owner decision: case-study content is **resume facts only**. All case-study sections beyond title/summary are optional, so thin projects get short pages; nothing is invented. Owner can add detail to `content.js` later.

Calls made by the writer (owner to check):
- Metrics: generic stat counter; before/after shown only where the resume has a pair (Iris, PCM, DRHP). Iris uses "up to a full day".
- Default mode: Recruiter. Engineer mode expands architecture/stack sections; Recruiter collapses them.
- Rank badges: ordered by impact as stated on the resume.
- Only the six projects get `/work/:id` pages; leadership and skills items do not link.
- Hash routing (hosting undecided), with a not-found fallback for unknown ids.
- Process: owner opted out of TDD; verification is by running the app and checking in a browser.

## Left to the builder

Exact visual design tokens and animation timing; diagram layout and drawing approach (hand-rolled SVG vs. a small library); counter animation implementation; router mode (hash vs. history) pending hosting; test strategy for a visual site; how much of the splash plays on repeat visits (suggested: first visit per session only).

## Open for the owner

Hosting choice (deferred by owner). Whether a short personal bio/photo ever gets added.
