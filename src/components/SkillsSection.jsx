import { skillGenres } from "../data/content";
import TechLogo from "./TechLogo";
import { SectionHead } from "./Rail";

export default function SkillsSection({ index }) {
  return (
    <section id="skills" className="mb-16 scroll-mt-20">
      <SectionHead index={index} title="Browse by Genre" />
      <dl className="nf-gutter">
        {skillGenres.map((group) => (
          <div
            key={group.genre}
            className="grid gap-3 border-t border-white/10 py-5 last:border-b md:grid-cols-[14rem_1fr] md:gap-8"
          >
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--nf-red)] md:pt-1.5">
              {group.genre}
            </dt>
            <dd className="m-0 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-gray-200 transition-colors duration-200 [@media(hover:hover)]:hover:border-white/25 [@media(hover:hover)]:hover:bg-white/[0.09]"
                >
                  <TechLogo name={skill} size={14} />
                  {skill}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
