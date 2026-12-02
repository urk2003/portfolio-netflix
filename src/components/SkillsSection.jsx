import { skillGenres } from "../data/content";
import TechLogo from "./TechLogo";

export default function SkillsSection() {
  return (
    <section id="skills" className="px-4 sm:px-10 mb-10">
      <h2 className="text-lg sm:text-2xl font-semibold mb-4">Browse by Genre</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {skillGenres.map((group) => (
          <div
            key={group.genre}
            className="bg-zinc-900/70 border border-white/10 rounded-md p-4 hover:border-red-600/50 transition-colors"
          >
            <h3 className="text-red-500 font-semibold text-sm mb-2 uppercase tracking-wide">
              {group.genre}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 text-xs bg-white/5 text-gray-200 px-2 py-1 rounded border border-white/10"
                >
                  <TechLogo name={skill} size={14} />
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
