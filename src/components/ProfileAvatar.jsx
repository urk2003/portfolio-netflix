const TILES = {
  recruiter: "bg-sky-500",
  engineer: "bg-emerald-500",
};

const GLYPH_PROPS = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

function Glyph({ id, className }) {
  if (id === "engineer") {
    return (
      <svg {...GLYPH_PROPS} className={className}>
        <path d="m8 7-5 5 5 5" />
        <path d="m16 7 5 5-5 5" />
        <path d="m14 4-4 16" />
      </svg>
    );
  }
  return (
    <svg {...GLYPH_PROPS} className={className}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
      <path d="M3 13h18" />
    </svg>
  );
}

export default function ProfileAvatar({ id, className = "h-8 w-8", glyphClassName = "h-4 w-4" }) {
  return (
    <span
      aria-hidden="true"
      className={`flex items-center justify-center rounded-md text-white ${TILES[id]} ${className}`}
    >
      <Glyph id={id} className={glyphClassName} />
    </span>
  );
}
