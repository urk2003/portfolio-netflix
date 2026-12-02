import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { getProject } from "../data/content";
import TechLogo from "./TechLogo";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function Modal({ item, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const open = Boolean(item);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll("a[href], button:not([disabled])");
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const outside = !dialogRef.current.contains(document.activeElement);
      if (outside || (e.shiftKey && document.activeElement === first)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const opener = document.activeElement;
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      if (opener instanceof HTMLElement && document.contains(opener)) opener.focus();
    };
  }, [open, onClose]);

  if (!item) return null;

  const hasCaseStudy = Boolean(getProject(item.id));

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-zinc-900 rounded-lg overflow-hidden shadow-2xl border border-white/10 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-32 bg-gradient-to-br from-red-900 via-zinc-900 to-zinc-900 relative">
          <button
            ref={closeRef}
            type="button"
            aria-label="Close"
            onClick={onClose}
            className={`absolute top-3 right-3 bg-black/60 hover:bg-black/80 text-white rounded-full w-8 h-8 flex items-center justify-center text-lg ${focusRing}`}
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

          {hasCaseStudy && (
            <Link
              to={`/work/${item.id}`}
              className={`mb-5 inline-flex items-center gap-2 rounded bg-red-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-red-700 ${focusRing}`}
            >
              View full case study →
            </Link>
          )}

          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 text-xs bg-white/10 text-gray-200 px-2 py-1 rounded border border-white/10"
              >
                <TechLogo name={tag} size={14} />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
