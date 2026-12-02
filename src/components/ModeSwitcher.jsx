import { useMode } from "../context/mode";

const OPTIONS = [
  {
    id: "recruiter",
    label: "Recruiter",
    tile: "bg-sky-500",
    glyph: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
        <path d="M3 13h18" />
      </svg>
    ),
  },
  {
    id: "engineer",
    label: "Engineer",
    tile: "bg-emerald-500",
    glyph: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m8 7-5 5 5 5" />
        <path d="m16 7 5 5-5 5" />
        <path d="m14 4-4 16" />
      </svg>
    ),
  },
];

function ModeSwitcher() {
  const { mode, setMode } = useMode();

  return (
    <div role="group" aria-label="Viewing mode" className="flex items-center gap-1 sm:gap-2">
      {OPTIONS.map((opt) => {
        const active = mode === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            aria-label={opt.label}
            title={opt.label}
            onClick={() => setMode(opt.id)}
            className={`group flex items-center gap-2 rounded-md p-0.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:pr-2.5 ${
              active ? "text-white" : "text-white/50 hover:text-white/80"
            }`}
          >
            <span
              aria-hidden="true"
              className={`flex h-7 w-7 items-center justify-center rounded text-white transition ${opt.tile} ${
                active
                  ? "opacity-100 ring-2 ring-white"
                  : "opacity-50 group-hover:opacity-80"
              }`}
            >
              {opt.glyph}
            </span>
            <span className="hidden sm:inline">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default ModeSwitcher;
