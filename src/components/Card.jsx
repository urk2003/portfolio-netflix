export default function Card({ item, onSelect }) {
  return (
    <button
      onClick={() => onSelect(item)}
      className="group relative flex-shrink-0 w-[260px] sm:w-[300px] h-[160px] sm:h-[170px] rounded-md overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/10 text-left transition-transform duration-300 hover:scale-105 hover:z-10 hover:shadow-2xl hover:border-red-600/60 snap-start"
    >
      <div className="absolute top-2 right-2 bg-black/60 text-[10px] tracking-wide text-gray-200 px-2 py-0.5 rounded">
        {item.badge}
      </div>
      <div className="h-full w-full flex flex-col justify-end p-4">
        <h3 className="font-semibold text-sm sm:text-base text-white leading-tight mb-1 line-clamp-2">
          {item.title}
        </h3>
        <p className="text-xs text-gray-400">{item.year}</p>
        <div className="mt-2 flex flex-wrap gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {item.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="text-[10px] bg-white/10 text-gray-200 px-1.5 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}
