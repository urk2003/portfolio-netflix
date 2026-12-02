import { useEffect } from "react";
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

function BulletList({ items }) {
  return (
    <ul className="max-w-3xl list-disc space-y-2 pl-5 text-base sm:text-lg text-gray-200 marker:text-red-600">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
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

function DiagramStages({ diagram, title }) {
  if (!Array.isArray(diagram)) return <ArchitectureDiagram diagram={diagram} title={title} />;
  return (
    <div className="space-y-8">
      {diagram.map((stage, index) => (
        <div key={stage.title}>
          <h3 className="mb-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-wide text-gray-400">
            <span
              aria-hidden="true"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-xs text-white"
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
        </div>
      ))}
    </div>
  );
}

function ProfileNote({ isEngineer, openChooser }) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 sm:px-10 pb-10">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-300">
        <span>
          {isEngineer
            ? "You are viewing the Engineer profile. Switch to Recruiter for the impact-first summary."
            : "You are viewing the Recruiter profile. Switch to Engineer for the deep architecture, stack and design decisions."}
        </span>
        <button
          type="button"
          onClick={openChooser}
          className={`rounded bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700 ${FOCUS}`}
        >
          Switch profile
        </button>
      </p>
    </div>
  );
}

function CaseStudyView({ project }) {
  const navigate = useNavigate();
  const { isEngineer, openChooser } = useMode();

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
          {headerLine && <p className="mb-5 max-w-2xl text-base sm:text-lg text-gray-200">{headerLine}</p>}
          {hasTags && <ChipList items={tags} />}
        </div>
      </header>

      <main>
        {isEngineer ? (
          <>
            {eng?.highlights?.length > 0 ? (
              <Section title="Under the hood">
                <BulletList items={eng.highlights} />
              </Section>
            ) : (
              hasOverview && (
                <Section title="Overview">
                  {description && (
                    <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-gray-200">{description}</p>
                  )}
                  {bullets?.length > 0 && <BulletList items={bullets} />}
                </Section>
              )
            )}

            {project.paper && (
              <Section title="The research paper">
                <PaperSection paper={project.paper} isEngineer />
              </Section>
            )}

            {activeDiagram && (
              <Section title="Architecture">
                <DiagramStages diagram={activeDiagram} title={title} />
              </Section>
            )}

            {hasStack && (
              <Section title="Tech stack">
                <div className="space-y-5">
                  {stack.map((entry) => (
                    <div key={entry.group}>
                      <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-400">
                        {entry.group}
                      </h3>
                      <ChipList items={entry.items} />
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {hasStats && (
              <Section title="By the numbers">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {stats.map((stat) => (
                    <StatCounter key={stat.label} stat={stat} />
                  ))}
                </div>
              </Section>
            )}

            {eng?.bars?.map((chart) => (
              <Section key={chart.title} title={chart.title}>
                <BarChart chart={chart} />
              </Section>
            ))}

            {eng?.tables?.map((table) => (
              <Section key={table.title} title={table.title}>
                <DataTable table={table} />
              </Section>
            ))}

            {eng?.decisions?.length > 0 && (
              <Section title="Design decisions">
                <dl className="max-w-3xl space-y-5">
                  {eng.decisions.map((decision) => (
                    <div key={decision.title}>
                      <dt className="font-semibold text-white">{decision.title}</dt>
                      <dd className="mt-1 text-gray-300">{decision.body}</dd>
                    </div>
                  ))}
                </dl>
              </Section>
            )}

            {eng?.limits?.length > 0 && (
              <Section title="Limitations & next steps">
                <BulletList items={eng.limits} />
              </Section>
            )}
          </>
        ) : (
          <>
            {hasStats && (
              <Section title="Impact">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {stats.map((stat) => (
                    <StatCounter key={stat.label} stat={stat} />
                  ))}
                </div>
              </Section>
            )}

            {rec?.value?.length > 0 && (
              <Section title={badge === "Investec" ? "Why it was worth it" : "Why it matters"}>
                <ValueCards items={rec.value} />
              </Section>
            )}

            {rec?.points?.length > 0 ? (
              <Section title="What I built">
                <BulletList items={rec.points} />
              </Section>
            ) : (
              hasOverview && (
                <Section title="Overview">
                  {description && (
                    <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-gray-200">{description}</p>
                  )}
                  {bullets?.length > 0 && <BulletList items={bullets} />}
                </Section>
              )
            )}

            {project.paper && (
              <Section title="The research paper">
                <PaperSection paper={project.paper} isEngineer={false} />
              </Section>
            )}

            {activeDiagram && (
              <Section title="How it works">
                <ArchitectureDiagram diagram={activeDiagram} title={title} />
              </Section>
            )}

            {hasTags && (
              <Section title="Built with">
                <ChipList items={tags} />
              </Section>
            )}
          </>
        )}

        <ProfileNote isEngineer={isEngineer} openChooser={openChooser} />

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
