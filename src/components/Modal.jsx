import { useEffect } from "react";

export default function Modal({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-zinc-900 rounded-lg overflow-hidden shadow-2xl border border-white/10 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-32 bg-gradient-to-br from-red-900 via-zinc-900 to-zinc-900 relative">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 text-white rounded-full w-8 h-8 flex items-center justify-center text-lg"
          >
            ✕
          </button>
          <div className="absolute bottom-3 left-6 text-xs text-gray-300 bg-black/50 px-2 py-0.5 rounded">
            {item.badge}
          </div>
        </div>

        <div className="p-6">
          <h2 className="text-2xl font-bold text-white mb-1">{item.title}</h2>
          <p className="text-sm text-gray-400 mb-4">{item.year}</p>
          <p className="text-gray-200 mb-4 leading-relaxed">{item.description}</p>

          {item.bullets?.length > 0 && (
            <ul className="list-disc list-inside text-gray-300 space-y-1 mb-4 text-sm">
              {item.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-white/10 text-gray-200 px-2 py-1 rounded border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
