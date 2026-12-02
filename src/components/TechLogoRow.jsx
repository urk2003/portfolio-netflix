import TechLogo from "./TechLogo";
import { FEATURED_TECH } from "../data/techIcons";

export default function TechLogoRow() {
  return (
    <div className="mb-10">
      <h2 className="text-lg sm:text-2xl font-semibold px-4 sm:px-10 mb-3">Tech I Work With</h2>
      <ul className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar px-4 sm:px-10 scroll-pl-4 sm:scroll-pl-10 pb-2 snap-x">
        {FEATURED_TECH.map((name) => (
          <li
            key={name}
            className="snap-start shrink-0 w-[112px] sm:w-[128px] h-[104px] sm:h-[116px] rounded-md border border-white/10 bg-gradient-to-br from-zinc-800 to-zinc-900 flex flex-col items-center justify-center gap-3 px-2 transition-transform duration-300 hover:scale-105 hover:border-red-600/60"
          >
            <TechLogo name={name} size={40} />
            <span className="text-[11px] sm:text-xs text-center text-gray-300 leading-tight line-clamp-2">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
