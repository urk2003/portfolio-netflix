import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import StatCounter from "../components/StatCounter";
import TechLogo from "../components/TechLogo";
import ArchitectureDiagram from "../components/ArchitectureDiagram";
import BarChart from "../components/BarChart";
import DataTable from "../components/DataTable";
import PaperSection from "../components/PaperSection";
import ValueCards from "../components/ValueCards";
import Row from "../components/Row";
import Footer from "../components/Footer";
import NotFound from "./NotFound";
import { getProject, projects } from "../data/content";
import { useMode } from "../context/mode";

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-sm";

const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";

// Page-scoped motion + hover rules. Transform/opacity only; hover gated; reduced motion respected.
const CSS = `
.cs-rise { opacity: 0; animation: cs-rise 420ms ${EASE} forwards; animation-delay: var(--d, 0ms); }
@keyframes cs-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
.cs-press { transition: transform 160ms ${EASE}, background-color 160ms ease, border-color 160ms ease, color 160ms ease; }
.cs-press:active { transform: scale(0.97); }
.cs-card { transition: transform 220ms ${EASE}, border-color 220ms ease, background-color 220ms ease; }
@media (hover: hover) and (pointer: fine) {
  .cs-card:hover { transform: translateY(-2px); border-color: rgba(229,9,20,0.5); background-color: rgba(255,255,255,0.045); }
  .cs-link:hover { color: #fff; }
  .cs-arrow { transition: transform 220ms ${EASE}; }
  .cs-nav-card:hover .cs-arrow-r { transform: translateX(4px); }
  .cs-nav-card:hover .cs-arrow-l { transform: translateX(-4px); }
}
.cs-bar { transform-origin: 0 50%; will-change: transform; }
@media (prefers-reduced-motion: reduce) {
  .cs-rise { opacity: 1; animation: none; }
}
`;

function Section({ id, index, title, children, tone }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="mx-auto w-full max-w-5xl scroll-mt-32 px-4 sm:px-10 py-10 sm:py-14"
    >
      <div className="mb-6 sm:mb-8 flex items-end gap-4 border-b border-white/10 pb-3">
        <span
          aria-hidden="true"
          className={`font-display text-xl sm:text-2xl leading-none tabular-nums ${tone ?? "text-[var(--nf-red,#E50914)]"}`}
        >
          {String(index).padStart(2, "0")}
        </span>
        <h2 id={`${id}-h`} className="font-display text-3xl sm:text-5xl leading-none tracking-wide text-white">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function Chip({ children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs sm:text-sm text-gray-200">
      <TechLogo name={children} size={16} />
      {children}
    </span>
  );
}

function BulletList({ items }) {
  return (
    <ol className="max-w-3xl divide-y divide-white/10 border-y border-white/10">
      {items.map((item, i) => (
        <li key={item} className="flex gap-4 py-4">
          <span
            aria-hidden="true"
            className="mt-1 w-6 shrink-0 font-display text-lg leading-none text-[var(--nf-red,#E50914)] tabular-nums"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="text-base sm:text-[17px] leading-relaxed text-gray-200">{item}</span>
        </li>
      ))}
    </ol>
  );
}

function ChipList({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item}>
          <Chip>{item}</Chip>
        </li>
      ))}
    </ul>
  );
}

function SubLabel({ children }) {
  return (
    <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-gray-400">{children}</h3>
  );
}

function Panel({ children }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3 sm:p-6">{children}</div>
  );
}

function DiagramStages({ diagram, title }) {
  if (!Array.isArray(diagram)) {
    return (
      <Panel>
        <ArchitectureDiagram diagram={diagram} title={title} />
      </Panel>
    );
  }
  return (
    <ol className="space-y-6">
      {diagram.map((stage, index) => (
        <li key={stage.title}>
          <Panel>
            <h3 className="mb-4 flex items-center gap-3 text-sm font-semibold text-gray-200">
              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--nf-red,#E50914)] text-xs text-white"
              >
                {index + 1}
              </span>
              {stage.title}
            </h3>
            <ArchitectureDiagram
              diagram={stage}
              title={`${title}, ${stage.title}`}
              caption={index === diagram.length - 1}
            />
          </Panel>
        </li>
      ))}
    </ol>
  );
}

function StatGrid({ stats }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-lg border border-white/10 bg-white/[0.03] p-5 sm:p-6">
          <StatCounter stat={stat} />
        </div>
      ))}
    </div>
  );
}

function ExploreSection({ explore }) {
  return (
    <div className="rounded-xl border border-dashed border-[color:rgba(229,9,20,0.45)] bg-gradient-to-br from-[rgba(229,9,20,0.07)] to-transparent p-5 sm:p-8">
      <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gray-300">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--nf-red,#E50914)]" />
        Possibilities, not shipped work
      </p>
      {explore.intro && (
        <p className="mb-6 max-w-3xl text-base sm:text-lg leading-relaxed text-gray-300">{explore.intro}</p>
      )}
      {explore.items?.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {explore.items.map((item) => (
            <li
              key={item.title}
              className="cs-card rounded-lg border border-white/10 bg-black/30 p-4 sm:p-5"
            >
              <h3 className="mb-1.5 text-base font-semibold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-gray-400">{item.text}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ProfileNote({ isEngineer, openChooser }) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 sm:px-10 pb-10">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 rounded-lg border border-white/10 bg-white/[0.04] px-5 py-4 text-sm text-gray-300">
        <p className="max-w-2xl">
          {isEngineer
            ? "You are viewing the Engineer profile. Switch to Recruiter for the impact-first summary."
            : "You are viewing the Recruiter profile. Switch to Engineer for the deep architecture, stack and design decisions."}
        </p>
        <button
          type="button"
          onClick={openChooser}
          className={`cs-press rounded bg-[var(--nf-red,#E50914)] px-4 py-2 text-xs font-semibold text-white hover:bg-[#f6121d] ${FOCUS}`}
        >
          Switch profile
        </button>
      </div>
    </div>
  );
}

function PrevNext({ project }) {
  const index = projects.findIndex((p) => p.id === project.id);
  if (index < 0 || projects.length < 2) return null;
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const card = (p, dir) => (
    <Link
      key={dir}
      to={`/work/${p.id}`}
      className={`cs-card cs-nav-card cs-press group flex flex-col gap-1 rounded-lg border border-white/10 bg-white/[0.03] p-5 sm:p-6 ${
        dir === "next" ? "sm:items-end sm:text-right" : ""
      } ${FOCUS}`}
    >
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-400">
        {dir === "prev" ? (
          <>
            <span aria-hidden="true" className="cs-arrow cs-arrow-l inline-block">&larr;</span> Previous project
          </>
        ) : (
          <>
            Next project <span aria-hidden="true" className="cs-arrow cs-arrow-r inline-block">&rarr;</span>
          </>
        )}
      </span>
      <span className="font-display text-2xl sm:text-3xl leading-tight tracking-wide text-white">{p.title}</span>
      {p.badge && <span className="text-xs text-gray-400">{p.badge}</span>}
    </Link>
  );
  return (
    <nav aria-label="More case studies" className="mx-auto w-full max-w-5xl px-4 sm:px-10 pb-8">
      <div className="grid gap-3 sm:grid-cols-2">
        {card(prev, "prev")}
        {card(next, "next")}
      </div>
    </nav>
  );
}

function SectionNav({ items, activeId, barRef }) {
  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <div className="sticky top-[60px] sm:top-[68px] z-40 border-b border-white/10 bg-[#141414]/90 backdrop-blur">
      <nav
        aria-label="On this page"
        className="no-scrollbar mx-auto flex w-full max-w-5xl gap-1 overflow-x-auto px-2 sm:px-8"
      >
        {items.map((s) => {
          const active = s.id === activeId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => go(s.id)}
              aria-current={active ? "true" : undefined}
              className={`cs-press cs-link shrink-0 whitespace-nowrap px-3 py-3 text-xs sm:text-sm ${
                active ? "text-white" : "text-gray-400"
              } ${FOCUS}`}
            >
              {s.title}
            </button>
          );
        })}
      </nav>
      <div aria-hidden="true" className="h-0.5 w-full bg-white/5">
        <div
          ref={barRef}
          className="cs-bar h-full w-full bg-[var(--nf-red,#E50914)]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </div>
  );
}

function CaseStudyView({ project }) {
  const navigate = useNavigate();
  const { isEngineer, openChooser } = useMode();
  const [activeId, setActiveId] = useState(null);
  const barRef = useRef(null);

  const { title, badge, year, tagline, tags, description, bullets, stats, stack, diagram, diagramDeep } =
    project;
  const rec = project.recruiter;
  const eng = project.engineer;

  const hasStats = Array.isArray(stats) && stats.length > 0;
  const hasTags = Array.isArray(tags) && tags.length > 0;
  const hasStack = Array.isArray(stack) && stack.length > 0;
  const hasOverview = Boolean(description) || (Array.isArray(bullets) && bullets.length > 0);
  const activeDiagram = isEngineer ? diagramDeep ?? diagram : diagram;
  const headerLine = isEngineer ? tagline : rec?.headline ?? tagline;
  const others = projects.filter((p) => p.id !== project.id);

  const overview = (
    <>
      {description && (
        <p className="mb-5 max-w-3xl text-base sm:text-lg leading-relaxed text-gray-200">{description}</p>
      )}
      {bullets?.length > 0 && <BulletList items={bullets} />}
    </>
  );

  const list = [];
  const add = (id, sectionTitle, body) => list.push({ id, title: sectionTitle, body });

  if (isEngineer) {
    if (eng?.highlights?.length > 0) add("highlights", "Under the hood", <BulletList items={eng.highlights} />);
    else if (hasOverview) add("overview", "Overview", overview);
    if (project.paper) add("paper", "The research paper", <PaperSection paper={project.paper} isEngineer />);
    if (activeDiagram) add("architecture", "Architecture", <DiagramStages diagram={activeDiagram} title={title} />);
    if (hasStack)
      add(
        "stack",
        "Tech stack",
        <div className="grid gap-3 sm:grid-cols-2">
          {stack.map((entry) => (
            <div key={entry.group} className="rounded-lg border border-white/10 bg-white/[0.03] p-4 sm:p-5">
              <SubLabel>{entry.group}</SubLabel>
              <ChipList items={entry.items} />
            </div>
          ))}
        </div>,
      );
    if (hasStats) add("numbers", "By the numbers", <StatGrid stats={stats} />);
    eng?.bars?.forEach((chart, i) =>
      add(
        `chart-${i}`,
        chart.title,
        <Panel>
          <BarChart chart={chart} />
        </Panel>,
      ),
    );
    eng?.tables?.forEach((table, i) =>
      add(
        `table-${i}`,
        table.title,
        <div className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] p-2 sm:p-4">
          <DataTable table={table} />
        </div>,
      ),
    );
    if (eng?.decisions?.length > 0)
      add(
        "decisions",
        "Design decisions",
        <dl className="grid gap-3 lg:grid-cols-2">
          {eng.decisions.map((decision) => (
            <div
              key={decision.title}
              className="cs-card rounded-lg border border-white/10 bg-white/[0.03] p-5"
            >
              <dt className="font-semibold text-white">{decision.title}</dt>
              <dd className="mt-1.5 text-sm sm:text-base leading-relaxed text-gray-300">{decision.body}</dd>
            </div>
          ))}
        </dl>,
      );
    if (eng?.limits?.length > 0) add("limits", "Limitations & next steps", <BulletList items={eng.limits} />);
  } else {
    if (hasStats) add("impact", "Impact", <StatGrid stats={stats} />);
    if (rec?.value?.length > 0)
      add("value", badge === "Investec" ? "Why it was worth it" : "Why it matters", <ValueCards items={rec.value} />);
    if (rec?.points?.length > 0) add("built", "What I built", <BulletList items={rec.points} />);
    else if (hasOverview) add("overview", "Overview", overview);
    if (project.paper) add("paper", "The research paper", <PaperSection paper={project.paper} isEngineer={false} />);
    if (activeDiagram)
      add(
        "how",
        "How it works",
        <Panel>
          <ArchitectureDiagram diagram={activeDiagram} title={title} />
        </Panel>,
      );
    if (hasTags) add("built-with", "Built with", <ChipList items={tags} />);
  }
  if (project.explore)
    add("explore", project.explore.heading, <ExploreSection explore={project.explore} />);

  const listKey = list.map((s) => s.id).join("|");

  useEffect(() => {
    const els = listKey.split("|").map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActiveId(hit.target.id);
      },
      { rootMargin: "-140px 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [listKey]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <style>{CSS}</style>
      <Navbar />

      <header className="relative flex min-h-[380px] sm:min-h-[460px] w-full items-end overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950 via-[#141414] to-[#141414]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(229,9,20,0.30),_transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/50 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-10 pt-28 pb-10 sm:pb-14">
          <nav aria-label="Breadcrumb" className="cs-rise mb-6" style={{ "--d": "0ms" }}>
            <Link
              to="/"
              className={`cs-press cs-link inline-flex items-center gap-2 text-sm text-gray-300 ${FOCUS}`}
            >
              <span aria-hidden="true">&larr;</span>Back to browse
            </Link>
          </nav>
          <div className="cs-rise mb-3 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.14em] text-gray-300" style={{ "--d": "40ms" }}>
            {badge && (
              <span className="rounded border border-white/20 bg-black/40 px-2 py-0.5 text-gray-100">{badge}</span>
            )}
            {year && <span>{year}</span>}
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 normal-case tracking-normal text-gray-200">
              {isEngineer ? "Engineer view" : "Recruiter view"}
            </span>
          </div>
          <h1
            className="cs-rise font-display text-5xl sm:text-8xl leading-[0.95] tracking-wide mb-5 text-balance"
            style={{ "--d": "90ms" }}
          >
            {title}
          </h1>
          {headerLine && (
            <p
              className="cs-rise mb-6 max-w-2xl text-base sm:text-xl leading-relaxed text-gray-200 text-pretty"
              style={{ "--d": "150ms" }}
            >
              {headerLine}
            </p>
          )}
          {hasTags && (
            <div className="cs-rise" style={{ "--d": "210ms" }}>
              <ChipList items={tags} />
            </div>
          )}
        </div>
      </header>

      {list.length > 1 && <SectionNav items={list} activeId={activeId} barRef={barRef} />}

      <main>
        {list.map((s, i) => (
          <Section key={s.id} id={s.id} index={i + 1} title={s.title}>
            {s.body}
          </Section>
        ))}

        <ProfileNote isEngineer={isEngineer} openChooser={openChooser} />
        <PrevNext project={project} />

        {others.length > 0 && (
          <div className="pt-4">
            <Row
              title="More like this"
              items={others}
              onSelect={(item) => navigate(`/work/${item.id}`)}
            />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

function CaseStudy() {
  const { id } = useParams();
  const project = getProject(id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) return <NotFound />;

  // Keyed by id so counters and any per-view state reset when navigating between case studies.
  return <CaseStudyView key={project.id} project={project} />;
}

export default CaseStudy;
