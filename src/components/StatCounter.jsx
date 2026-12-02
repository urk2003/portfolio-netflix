import { useEffect, useRef, useState } from "react";

const DURATION_MS = 1200;

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

function decimalsOf(value) {
  const fraction = String(value).split(".")[1];
  return fraction ? fraction.length : 0;
}

function format(value, decimals) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

// One number that counts up from 0 to `value` the first time it scrolls into view.
function Counter({ value, prefix = "", suffix = "", unit = "", className = "" }) {
  const ref = useRef(null);
  const [reduced] = useState(prefersReducedMotion);
  const [current, setCurrent] = useState(0);
  const decimals = decimalsOf(value);

  useEffect(() => {
    if (reduced) return undefined;

    const el = ref.current;
    let frame = 0;
    let observer;

    const run = () => {
      const startedAt = performance.now();
      const tick = (now) => {
        const t = Math.min((now - startedAt) / DURATION_MS, 1);
        // Land on the exact target on the final frame to avoid float drift.
        setCurrent(t >= 1 ? value : value * easeOutCubic(t));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === "undefined") {
      run();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer.disconnect();
            run();
          }
        },
        { threshold: 0.3 }
      );
      observer.observe(el);
    }

    return () => {
      if (observer) observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, reduced]);

  const shown = reduced ? value : current;
  const finalText = `${prefix}${format(value, decimals)}${suffix}${unit ? ` ${unit}` : ""}`;

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{finalText}</span>
      <span aria-hidden="true" className="tabular-nums">
        {prefix}
        {format(shown, decimals)}
        {suffix}
      </span>
      {unit && (
        <span aria-hidden="true" className="ml-1.5 text-base sm:text-lg font-sans font-medium tracking-normal">
          {unit}
        </span>
      )}
    </span>
  );
}

export default function StatCounter({ stat }) {
  if (stat.kind === "beforeAfter") {
    const { label, before, after } = stat;
    return (
      <div className="flex flex-col gap-3">
        <p className="text-sm sm:text-base text-gray-300">{label}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Counter
            value={before.value}
            prefix={before.prefix}
            unit={before.unit}
            className="font-display text-4xl sm:text-5xl tracking-wide text-gray-500 line-through decoration-gray-600"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-6 w-6 shrink-0 text-gray-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
          <Counter
            value={after.value}
            prefix={after.prefix}
            unit={after.unit}
            className="font-display text-4xl sm:text-5xl tracking-wide text-red-600"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <Counter
        value={stat.value}
        prefix={stat.prefix}
        suffix={stat.suffix}
        className="font-display text-5xl sm:text-6xl tracking-wide text-red-600"
      />
      <p className="text-sm sm:text-base text-gray-300">{stat.label}</p>
    </div>
  );
}
