import TechLogo from "./TechLogo";
import Rail, { SectionHead } from "./Rail";
import { FEATURED_TECH } from "../data/techIcons";

export default function TechLogoRow({ index }) {
  return (
    <div className="mb-14 sm:mb-16">
      <SectionHead index={index} title="Tech I Work With" />
      <Rail as="ul" label="Tech I Work With">
        {FEATURED_TECH.map((name) => (
          <li
            key={name}
            className="shrink-0 snap-start w-[112px] sm:w-[128px] h-[104px] sm:h-[116px] rounded-lg border border-white/10 bg-gradient-to-br from-[#242424] to-[#181818] flex flex-col items-center justify-center gap-3 px-2"
          >
            <TechLogo name={name} size={36} />
            <span className="text-[11px] sm:text-xs text-center text-gray-300 leading-tight line-clamp-2">
              {name}
            </span>
          </li>
        ))}
      </Rail>
    </div>
  );
}
