# Netflix Portfolio Implementation Plan

**Spec:** `docs/superpowers/specs/2026-12-02-netflix-portfolio-design.md` (binding authority).
**Goal:** Turn the existing Vite + React + Tailwind v4 scaffold into the full portfolio: hash-routed home plus per-project case-study pages, Recruiter/Engineer mode, code-rendered diagrams and stat counters, splash intro, rank badges.
**Process override from owner:** NO TDD and no test files. Verify with `npm run build`, `npm run lint`, and (where stated) a browser check.

## Global Constraints

- Stack: Vite 8, React 19, plain JavaScript/JSX (no TypeScript), Tailwind CSS v4 utility classes. Only `react-router-dom` may be added as a dependency, and only by Task 1.
- Visual language (existing): page background `#141414`, accent `red-600`, `font-display` class (Bebas Neue) for headings/wordmark, Inter for body, `no-scrollbar` helper in `src/index.css`.
- Content integrity: every claim and number comes from the resume facts already in `src/data/content.js`. Nothing invented. Architecture diagrams are conceptual, name only components the resume states, and carry a visible "Conceptual overview" caption.
- Motion: every animation must be disabled or reduced to an instant state when `prefers-reduced-motion: reduce` is set.
- Routing is hash routing (`HashRouter`). Never use `<a href="#section">` for in-page navigation (it changes the route); use the scroll helper from Task 9.
- Accessibility: interactive things are real `<button>`/`<a>`/`<Link>` elements with visible `focus-visible` styles; decorative SVG is `aria-hidden`, meaningful SVG has a `role="img"` and `aria-label`.
- Each task edits ONLY the files it lists. Never touch another task's files.
- Never commit `node_modules`, `dist`, or `.superpowers`. Never push anywhere.
- The `react/only-export-components` lint rule is on: a `.jsx` file exports components only; put hooks/contexts/helpers in `.js` files.

## Shared data contract (consumed by several tasks; Task 2 produces it)

`src/data/content.js` keeps its current exports (`profile`, `featured`, `experienceRow`, `projectsRow`, `skillGenres`, `responsibilities`) and adds:

- `projects`: array of the six projects (ids `iris`, `pcm`, `transcribe`, `drhp`, `azure-iac`, `waste-segmentation`). `experienceRow` = projects with `badge === "Investec"`, ordered by `rank`; `projectsRow` = the rest.
- `getProject(id)`: returns the project object or `undefined`.
- Project fields: existing `id, title, year, badge, tags, description, bullets`, plus optional `rank` (1-5, Investec projects only, ordered by impact as stated on the resume), optional `tagline` (one short line), optional `stats`, optional `stack`, optional `diagram`.
- `stats`: array of either `{ kind: "stat", label, value, prefix?, suffix? }` (value is a number) or `{ kind: "beforeAfter", label, before: { value, unit, prefix? }, after: { value, unit, prefix? } }` (values are numbers, unit is a string such as "days", "seconds", "minutes"; prefix such as "up to " is shown before the number).
- `stack`: array of `{ group: string, items: string[] }`.
- `diagram`: `{ nodes: [{ id, label, kind? }], edges: [{ from, to, label? }] }` where `kind` is one of `"actor" | "service" | "data" | "output"` (default `"service"`). Edges refer to node ids. Left-to-right flow.

## Mode contract (Task 3 produces it)

- `src/context/mode.js` exports `ModeContext` and `useMode()` returning `{ mode, setMode, isEngineer }`; `mode` is `"recruiter"` or `"engineer"`.
- `src/context/ModeProvider.jsx` default-exports `ModeProvider({ children })`. Default mode `"recruiter"`; persisted in `localStorage` key `portfolio.mode`; every storage access wrapped in try/catch.

## Dependency graph and execution order (topologically sorted)

```
T1 router foundation ──────────────┐
T2 data model ─────────────────────┤
T3 mode context + switcher ────────┼──> T8 case-study page ──┐
T4 stat counter ───────────────────┤                          │
T5 architecture diagram ───────────┘                          ├──> T10 polish + verify
T6 splash ─────────────────────────┐                          │
T7 rank badge (Card) ──────────────┼──> T9 wiring ───────────┘
T1, T2, T3 also feed T9 ───────────┘
```

- Wave 1 (parallel, disjoint files): T1, T2, T3, T4, T5, T6, T7.
- Wave 2 (parallel, disjoint files, after Wave 1 is merged): T8, T9.
- Wave 3 (after Wave 2 is merged): T10.

### Task 1: Router foundation

**Depends on:** none. **Owns:** `package.json`, `package-lock.json`, `src/main.jsx`, `src/App.jsx`, `src/pages/Home.jsx` (new), `src/pages/CaseStudy.jsx` (new stub), `src/pages/NotFound.jsx` (new).

1. `npm install react-router-dom` (latest compatible with React 19).
2. Move the current content of `App.jsx` (Navbar, Hero, rows, SkillsSection, Footer, Modal and its `selected` state) into `src/pages/Home.jsx` unchanged in behavior.
3. `src/main.jsx` wraps `<App />` in `HashRouter` (keep `StrictMode`).
4. `src/App.jsx` defines routes: `/` renders Home, `/work/:id` renders CaseStudy, `*` renders NotFound.
5. `CaseStudy.jsx` is a stub: reads `useParams().id` and shows the id in a plain page with a link back to `/`. Task 8 replaces it.
6. `NotFound.jsx`: dark page with a "Title not found" message (Netflix-flavored wording is fine) and a link home.

**Verify:** `npm run build` and `npm run lint` pass with no new warnings; home renders identically to before (no visual change); `#/work/anything` and `#/nope` render without errors.

### Task 2: Data model

**Depends on:** none. **Owns:** `src/data/content.js`.

Add the `projects` array, `getProject`, and all optional fields described in the shared data contract, using ONLY resume facts. Keep every existing export working (`experienceRow`/`projectsRow` become derived from `projects`). Content to encode:

- Iris (rank 1): stat/beforeAfter "Research lookup" before `{prefix: "up to ", value: 1, unit: "day"}` after `{value: 5, unit: "seconds"}`; stack groups from the resume (Azure AI Foundry Agents, FastAPI, Neo4j, Podman Compose, Azure DevOps CI/CD); diagram nodes limited to: Analyst (actor), Azure AI Foundry Agent, FastAPI service, Neo4j graph, SharePoint + internal research docs (data), Cited answer + tool-call trace (output).
- PCM Research AI (rank 2): beforeAfter "First-draft memo" 2 days to 30 minutes; stats for 13 endpoints and 25 services; stack from resume (.NET 10, React, GPT-4o, GPT-5-mini, Entra ID SSO, DOCX export); diagram optional, only with resume-stated components.
- DRHP to Excel (rank 3): beforeAfter extraction `{prefix: "", value: 2, unit: "days"}` (use "2-3 days" wording in the label or a "2-3" note since values are numeric; ruling: use before value 3 with label "Extraction time (2-3 days before)" if needed) to 30 minutes; stat 400 pages; stack from resume.
- Transcribe AI (rank 4): stat $6,116+ per year saved (prefix "$", suffix "+/yr"), stat 30+ analysts, stat 222 automated tests; stack PyQt6, MAI-Transcribe, LLM post-processing, Word/PDF export.
- Azure Platform Engineering (rank 5): stats 5+ repositories, 11 Bicep modules, 15 Azure resource types; stack Terraform, Bicep, Entra ID, RBAC.
- Waste Segmentation (no rank): stats 76.55 (suffix "% mIoU"), 96.42 (suffix "% pixel accuracy"), 10 classes; stack PyTorch, UNet++ (EfficientNet-B3), SegFormer-B1 baseline, Focal-Dice loss; no diagram.
- Add a short `tagline` per project (one line, paraphrasing the resume, no new claims).
- Ordering of `experienceRow` is by `rank` ascending. Fix the date of the Waste Segmentation `year` only if the resume supports it; otherwise leave the existing value.

**Verify:** `npm run build` and `npm run lint` pass; a quick node script (not committed) importing the module shows six projects, ranks 1-5 on Investec ones, `getProject("iris")` defined, `getProject("x")` undefined.

### Task 3: Mode context and switcher

**Depends on:** none. **Owns:** `src/context/mode.js`, `src/context/ModeProvider.jsx`, `src/components/ModeSwitcher.jsx` (all new).

Implement the mode contract above. `ModeSwitcher` is a compact Netflix "profile picker" style control for the navbar: two options, "Recruiter" and "Engineer", each with a small colored avatar tile (distinct colors, simple SVG or styled div face/glyph), the active one highlighted; accessible as a radio group or two toggle buttons with `aria-pressed`; works by keyboard; compact enough for a mobile navbar (icon-only below `sm`, with accessible names).

**Verify:** `npm run build` and `npm run lint` pass; build a throwaway harness (not committed) that renders `ModeProvider` + `ModeSwitcher` and confirm mode flips, persists after reload, and defaults to recruiter when storage is empty or blocked.

### Task 4: Animated stat counter

**Depends on:** none. **Owns:** `src/components/StatCounter.jsx` (new).

`StatCounter({ stat })` renders one stat per the data contract. `kind: "stat"`: big number counting up from 0 when scrolled into view (IntersectionObserver, runs once), with `prefix`/`suffix` and a label. `kind: "beforeAfter"`: two counters side by side (before, dimmer/struck; after, accent colored) with an arrow between and the label above; each count-up on entering view. Use `requestAnimationFrame` with easing and ~1.2s duration; preserve decimals present in the target (e.g. 76.55); format thousands with `toLocaleString`. Under reduced motion show final values immediately. No dependencies.

**Verify:** `npm run build` and `npm run lint` pass; throwaway harness (not committed) showing one stat and one beforeAfter confirms counting on scroll and final exact values (76.55 shows two decimals, 6116 shows with separator).

### Task 5: Architecture diagram

**Depends on:** none. **Owns:** `src/components/ArchitectureDiagram.jsx` (new).

`ArchitectureDiagram({ diagram, title })` renders the `diagram` spec as responsive SVG (viewBox scaling, horizontally scrollable if narrower than needed on mobile). Auto-layout: layered left-to-right using the edge graph (longest-path layering), nodes evenly spaced within a layer; node styling by `kind` (actor, service, data, output) using the existing dark/red palette; edges as curved or orthogonal paths with arrowheads and optional edge labels; edges animate drawing in when scrolled into view (stroke-dashoffset), instantly shown under reduced motion. Include a visible caption "Conceptual overview" beneath the SVG. Must tolerate cycles or disconnected nodes without crashing. `role="img"` with an `aria-label` built from the node labels.

**Verify:** `npm run build` and `npm run lint` pass; throwaway harness (not committed) rendering the Iris-style spec (6 nodes, branching into two data nodes) shows no overlapping nodes or clipped labels at 360px and 1280px widths.

### Task 6: Splash intro

**Depends on:** none. **Owns:** `src/components/Splash.jsx` (new).

`Splash({ onDone })`: full-screen black overlay with the "UTKARSHFLIX" wordmark (red/white as in the navbar, `font-display`) doing a short cinematic scale-and-fade (about 1.8-2.2s total), then calls `onDone` and unmounts. Plays only once per browser session (`sessionStorage` key `portfolio.splashSeen`, access wrapped in try/catch); if already seen or `prefers-reduced-motion` is set, call `onDone` immediately and render nothing. Clickable/keyboard-skippable ("Skip" via any key or click). Must not block the page from being keyboard-reachable after finishing and must lock body scroll only while visible. Pure CSS keyframes in the component (inline `<style>` or Tailwind arbitrary animation) are fine; no dependencies.

**Verify:** `npm run build` and `npm run lint` pass; throwaway harness (not committed) confirms: first load plays and calls `onDone` once, reload in same tab skips, reduced-motion skips, a keypress skips early.

### Task 7: Top-10 rank badge

**Depends on:** none. **Owns:** `src/components/Card.jsx`, `src/components/Row.jsx` (only if a change is needed).

When `item.rank` is a number, render a large Netflix "Top 10" style outlined numeral badge on the card's left edge (stroke-only large number, partially overlapping the card's lower-left, with the card content shifted so text stays readable) plus a small "TOP 5 AT INVESTEC" style pill is NOT required; the numeral alone is enough. Cards without `item.rank` render exactly as today. Keep hover scale/overflow behavior working (the numeral must not be clipped by the row's overflow or by the card). Keep card width consistent with unranked cards or widen ranked ones slightly; either is acceptable if rows still scroll smoothly.

**Verify:** `npm run build` and `npm run lint` pass; throwaway harness (not committed) rendering ranked and unranked cards in a `Row` shows the numeral unclipped on first and last cards.

### Task 8: Case-study page

**Depends on:** Tasks 1, 2, 3, 4, 5 (merged). **Owns:** `src/pages/CaseStudy.jsx`.

Replace the stub. Read `useParams().id`, look up with `getProject`; unknown id renders the NotFound page component (import from `./NotFound`). Layout: fixed Navbar is rendered by the page (import `Navbar`; Task 9 adds the mode switcher into Navbar itself), a cinematic header (gradient hero consistent with Home, project title via `font-display`, badge, year, tagline, tags), then sections in this order:

1. Impact: grid of `StatCounter` for `stats` (hidden if no stats).
2. Overview: `description` and `bullets` list.
3. Architecture (Engineer mode only, only if `diagram` exists): `ArchitectureDiagram`.
4. Tech stack (Engineer mode: grouped `stack` as labeled chip groups; Recruiter mode: flat `tags` chips only).
5. A "More like this" row linking to the other projects (cards reuse existing `Card`, navigate on select via `useNavigate`).
6. `Footer`.

Mode comes from `useMode()`. A small inline notice ("Viewing as Recruiter - switch to Engineer for architecture and stack detail") with a button calling `setMode` appears where Engineer-only content is hidden. Every section is optional: missing data hides the section, never errors. Scroll to top on mount/id change. Back link ("Back to browse") at the top.

**Verify:** `npm run build` and `npm run lint` pass; load `#/work/iris`, `#/work/waste-segmentation` (no diagram, no ranks), and `#/work/bogus` in a dev-server browser check; toggle mode and confirm sections show/hide.

### Task 9: Wiring

**Depends on:** Tasks 1, 2, 3, 6, 7 (merged). **Owns:** `src/main.jsx`, `src/App.jsx`, `src/pages/Home.jsx`, `src/components/Navbar.jsx`, `src/components/Hero.jsx`, `src/components/Modal.jsx`, `src/lib/scrollToSection.js` (new).

1. `main.jsx`: wrap with `ModeProvider` inside `HashRouter`.
2. `App.jsx`: mount `Splash` (page content renders underneath; hide splash via `onDone` state).
3. `src/lib/scrollToSection.js`: `scrollToSection(id, navigate, pathname)`: on `/` smooth-scrolls to the element; elsewhere navigates to `/` and scrolls after render. Navbar links and the Hero "Contact Me" use it with `<button>`/`<a>` plus `onClick` (no raw `#id` hrefs).
4. Navbar: nav links via the helper, logo links to `/`, add `ModeSwitcher` next to the Resume button, keep responsive. Resume link uses `import.meta.env.BASE_URL` + file name.
5. Hero: "Featured Project" button navigates to `/work/iris`-style route using `featured.id` instead of opening the modal; keep the current look.
6. Modal becomes a quick preview: keep its content, add a prominent "View full case study" `Link` to `/work/:id` for items present in `projects` (via `getProject`); the Hero no longer feeds it hardcoded bullets (remove the inline bullet array from the old App code now in Home).
7. Home: ranked Investec row uses the `rank` badge data automatically (Task 7); no extra work beyond not breaking it.

**Verify:** `npm run build` and `npm run lint` pass; in a dev-server browser check: splash plays once then home shows, nav links scroll on home and navigate-then-scroll from a case-study route, mode switcher visible in the navbar on desktop and mobile widths, Hero button reaches the Iris page, Modal link reaches a case-study page.

### Task 10: Polish and verification

**Depends on:** Tasks 8 and 9 (merged). **Owns:** any file, but only for fixes found during this task.

Run the full app (`npm run dev`) and walk it in a browser at 360, 768, and 1280 widths: splash, home, every row, modal, each of the six case-study pages in both modes, unknown route, mode persistence across reload, reduced-motion emulation. Fix layout bugs, clipped text, focus-visible gaps, contrast problems, and console warnings/errors with minimal edits. Set `<meta name="description">` and a proper favicon title in `index.html` if missing. Run `npm run build` and `npm run lint` clean, then `npm run preview` smoke-check the production bundle.

**Verify:** list every viewport/route/mode checked and its result in the report; zero console errors; build and lint clean.
