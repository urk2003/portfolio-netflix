import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import StatCounter from "../components/StatCounter";
import TechLogo from "../components/TechLogo";
import ArchitectureDiagram from "../components/ArchitectureDiagram";
import Row from "../components/Row";
import Footer from "../components/Footer";
import NotFound from "./NotFound";
import { getProject, projects } from "../data/content";
import { useMode } from "../context/mode";

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function Section({ title, children }) {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 sm:px-10 py-8 sm:py-10">
      <h2 className="font-display text-3xl sm:text-4xl tracking-wide mb-5">{title}</h2>
      {children}
    </section>
  );
}

function Chip({ children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded bg-white/10 px-2.5 py-1 text-xs sm:text-sm text-gray-200">
      <TechLogo name={children} size={16} />
      {children}
    </span>
  );
}

function ModeNotice({ setMode }) {
  return (
    <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 rounded border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-300">
      <span>Viewing as Recruiter - switch to Engineer for architecture and stack detail</span>
      <button
        type="button"
        onClick={() => setMode("engineer")}
        className={`rounded bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700 ${FOCUS}`}
      >
        Switch to Engineer
      </button>
    </p>
  );
}

function CaseStudyView({ project }) {
  const navigate = useNavigate();
  const { isEngineer, setMode } = useMode();

  const { title, badge, year, tagline, tags, description, bullets, stats, stack, diagram } =
    project;
  const hasStats = Array.isArray(stats) && stats.length > 0;
  const hasBullets = Array.isArray(bullets) && bullets.length > 0;
  const hasOverview = Boolean(description) || hasBullets;
  const hasTags = Array.isArray(tags) && tags.length > 0;
  const hasStack = Array.isArray(stack) && stack.length > 0;
  const hasDiagram = Boolean(diagram);
  const others = projects.filter((p) => p.id !== project.id);
  const showNotice = !isEngineer && (hasDiagram || hasStack);
  const showTech = isEngineer ? hasStack : hasTags;

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Navbar />

      <header className="relative flex min-h-[420px] w-full items-end">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950 via-[#141414] to-[#141414]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(180,20,20,0.35),_transparent_60%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/40 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-10 pt-28 pb-10 sm:pb-14">
          <Link
            to="/"
            className={`mb-6 inline-block text-sm text-gray-300 hover:text-white ${FOCUS}`}
          >
            <span aria-hidden="true">&larr; </span>Back to browse
          </Link>
          <h1 className="font-display text-5xl sm:text-7xl leading-none tracking-wide mb-4">
            {title}
          </h1>
          <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-gray-300">
            {badge && (
              <span className="rounded bg-black/60 px-2 py-0.5 text-xs tracking-wide text-gray-200">
                {badge}
              </span>
            )}
            {year && <span>{year}</span>}
          </div>
          {tagline && <p className="mb-5 max-w-2xl text-base sm:text-lg text-gray-200">{tagline}</p>}
          {hasTags && (
            <ul className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li key={tag}>
                  <Chip>{tag}</Chip>
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>

      <main>
        {hasStats && (
          <Section title="Impact">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {stats.map((stat) => (
                <StatCounter key={stat.label} stat={stat} />
              ))}
            </div>
          </Section>
        )}

        {hasOverview && (
          <Section title="Overview">
            {description && (
              <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-gray-200">
                {description}
              </p>
            )}
            {hasBullets && (
              <ul className="mt-5 max-w-3xl list-disc space-y-2 pl-5 text-gray-300 marker:text-red-600">
                {bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </Section>
        )}

        {isEngineer && hasDiagram && (
          <Section title="Architecture">
            <ArchitectureDiagram diagram={diagram} title={title} />
          </Section>
        )}

        {(showTech || showNotice) && (
          <Section title="Tech stack">
            {showTech && isEngineer && (
              <div className="space-y-5">
                {stack.map((entry) => (
                  <div key={entry.group}>
                    <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-400">
                      {entry.group}
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {entry.items.map((item) => (
                        <li key={item}>
                          <Chip>{item}</Chip>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            {showTech && !isEngineer && (
              <ul className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li key={tag}>
                    <Chip>{tag}</Chip>
                  </li>
                ))}
              </ul>
            )}
            {showNotice && <ModeNotice setMode={setMode} />}
          </Section>
        )}

        {others.length > 0 && (
          <div className="pt-8">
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
