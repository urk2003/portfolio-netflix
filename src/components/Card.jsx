import { useMode } from "../context/mode";

export default function Card({ item, onSelect }) {
  const { isEngineer } = useMode();
  const hasRank = typeof item.rank === "number";

  const card = (
    <button
      onClick={() => onSelect(item)}
      className={`group relative flex-shrink-0 w-[260px] sm:w-[300px] h-[160px] sm:h-[170px] rounded-md overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/10 text-left transition-transform duration-300 hover:scale-105 hover:z-10 hover:shadow-2xl hover:border-red-600/60 snap-start${hasRank ? " -ml-5 sm:-ml-6" : ""}`}
    >
      {hasRank && <span className="sr-only">{`Number ${item.rank} at Investec. `}</span>}
      <div className="absolute top-2 right-2 bg-black/60 text-[10px] tracking-wide text-gray-200 px-2 py-0.5 rounded">
        {item.badge}
      </div>
      <div className="h-full w-full flex flex-col justify-end p-4">
        <h3 className="font-semibold text-sm sm:text-base text-white leading-tight mb-1 line-clamp-2">
          {item.title}
        </h3>
        <p className="text-xs text-gray-400">{item.year}</p>
        {isEngineer ? (
          <div className="mt-2 flex flex-wrap gap-1 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
            {(item.tags ?? []).slice(0, 2).map((tag) => (
              <span key={tag} className="text-[10px] bg-white/10 text-gray-200 px-1.5 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        ) : (
          item.recruiter?.headline && (
            <p className="mt-2 text-[11px] leading-snug text-gray-200 line-clamp-2 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
              {item.recruiter.headline}
            </p>
          )
        )}
      </div>
    </button>
  );

  if (!hasRank) return card;

  // The numeral lives in the same flex item as the card (not absolutely positioned outside it),
  // so the Row's overflow-x-auto cannot clip it, including on the first and last cards.
  // It sits behind the opaque card, whose left edge overlaps its right side.
  return (
    <div className="flex flex-shrink-0 items-end snap-start">
      <span
        aria-hidden="true"
        className="font-display select-none pointer-events-none shrink-0 w-[72px] sm:w-[84px] text-center text-[130px] sm:text-[150px] leading-[0.8] pb-1 text-transparent [-webkit-text-stroke:3px_rgba(255,255,255,0.55)]"
      >
        {item.rank}
      </span>
      {card}
    </div>
  );
}
