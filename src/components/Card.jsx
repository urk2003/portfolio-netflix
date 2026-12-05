import { useMode } from "../context/mode";

export default function Card({ item, onSelect }) {
  const { isEngineer } = useMode();
  const hasRank = typeof item.rank === "number";

  const card = (
    <button type="button" onClick={() => onSelect(item)} className={`nf-card group${hasRank ? " -ml-5 sm:-ml-6" : ""}`}>
      {hasRank && <span className="sr-only">{`Number ${item.rank} at Investec. `}</span>}
      <span className="absolute top-3 right-3 rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-gray-200">
        {item.badge}
      </span>
      <span className="flex h-full w-full flex-col justify-end p-4">
        <span className="mb-1 line-clamp-2 text-sm font-semibold leading-tight text-white sm:text-base">{item.title}</span>
        <span className="text-xs text-gray-400">{item.year}</span>
        <span className="nf-card__detail mt-2 block min-h-[2.25rem]">
          {isEngineer ? (
            <span className="flex flex-wrap gap-1">
              {(item.tags ?? []).slice(0, 2).map((tag) => (
                <span key={tag} className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-gray-200">
                  {tag}
                </span>
              ))}
            </span>
          ) : (
            item.recruiter?.headline && (
              <span className="line-clamp-2 text-[11px] leading-snug text-gray-200">{item.recruiter.headline}</span>
            )
          )}
        </span>
      </span>
    </button>
  );

  if (!hasRank) return card;

  // The numeral lives in the same flex item as the card (not absolutely positioned outside it),
  // so the rail's overflow-x cannot clip it, including on the first and last cards.
  // It sits behind the opaque card, whose left edge overlaps its right side.
  return (
    <div className="flex flex-shrink-0 items-end snap-start">
      <span
        aria-hidden="true"
        className="font-display select-none pointer-events-none shrink-0 w-[72px] sm:w-[84px] text-center text-[130px] sm:text-[150px] leading-[0.8] pb-1 text-transparent [-webkit-text-stroke:3px_rgba(255,255,255,0.5)]"
      >
        {item.rank}
      </span>
      {card}
    </div>
  );
}
