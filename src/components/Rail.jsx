import { useCallback, useEffect, useRef, useState } from "react";

function Chevron({ dir }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === "l" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

export function SectionHead({ index, title }) {
  return (
    <div className="nf-gutter mb-4">
      <div className="nf-label mb-2" aria-hidden="true">
        <span className="nf-label__no">{String(index).padStart(2, "0")}</span>
        <span className="nf-label__rule" />
      </div>
      <h2 className="nf-title">{title}</h2>
    </div>
  );
}

// Horizontally scrolling rail: edge fades and arrow buttons appear only when there is more to scroll.
export default function Rail({ children, as: Tag = "div", label }) {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ l: false, r: false });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({ l: el.scrollLeft > 4, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    measure();
    const el = ref.current;
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    ro?.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const page = (dir) => {
    const el = ref.current;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="nf-rail">
      <span className="nf-rail__fade nf-rail__fade--l" data-on={edge.l} aria-hidden="true" />
      <span className="nf-rail__fade nf-rail__fade--r" data-on={edge.r} aria-hidden="true" />
      <button type="button" className="nf-rail__arrow nf-rail__arrow--l" data-on={edge.l} onClick={() => page(-1)} aria-label={`Scroll ${label} left`} tabIndex={edge.l ? 0 : -1}>
        <Chevron dir="l" />
      </button>
      <button type="button" className="nf-rail__arrow nf-rail__arrow--r" data-on={edge.r} onClick={() => page(1)} aria-label={`Scroll ${label} right`} tabIndex={edge.r ? 0 : -1}>
        <Chevron dir="r" />
      </button>
      <Tag ref={ref} onScroll={measure} className="nf-rail__scroller no-scrollbar">
        {children}
      </Tag>
    </div>
  );
}
