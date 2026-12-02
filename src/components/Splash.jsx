import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "portfolio.splashSeen";
const DURATION_MS = 3000;

const U_PATH = "M30 14 V92 A30 30 0 0 0 90 92 V14";

function shouldSkip() {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  } catch {
    // matchMedia unavailable: fall through and play
  }
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // storage unavailable: splash may replay on reload, which is harmless
  }
}

const STYLES = `
  .splash-overlay { animation: splash-fade 600ms ease-in 2400ms forwards; }
  .splash-stage { animation: splash-zoom 1100ms cubic-bezier(0.55, 0, 0.9, 0.4) 1900ms both; transform-origin: 50% 46%; }
  .splash-glow { animation: splash-glow 1700ms ease-out 700ms both; }
  .splash-draw { stroke-dasharray: 1 1; animation: splash-draw 1000ms cubic-bezier(0.65, 0, 0.35, 1) 250ms both; }
  .splash-draw-shade { stroke-dasharray: 1 1; animation: splash-draw 1000ms cubic-bezier(0.65, 0, 0.35, 1) 400ms both; }
  .splash-sheen { animation: splash-sheen 900ms ease-in-out 1250ms both; }
  .splash-flash { animation: splash-flash 700ms ease-out 1250ms both; }

  @keyframes splash-draw {
    from { stroke-dashoffset: 1; }
    to { stroke-dashoffset: 0; }
  }
  @keyframes splash-glow {
    0% { opacity: 0; transform: scale(0.6); }
    35% { opacity: 1; transform: scale(1); }
    100% { opacity: 0.55; transform: scale(1.1); }
  }
  @keyframes splash-sheen {
    from { transform: translateX(-70px) skewX(-18deg); }
    to { transform: translateX(150px) skewX(-18deg); }
  }
  @keyframes splash-flash {
    0% { opacity: 0; }
    30% { opacity: 0.85; }
    100% { opacity: 0; }
  }
  @keyframes splash-zoom {
    from { transform: scale(1); opacity: 1; }
    to { transform: scale(22); opacity: 0; }
  }
  @keyframes splash-fade {
    from { opacity: 1; }
    to { opacity: 0; }
  }
`;

export default function Splash({ onDone }) {
  const [visible, setVisible] = useState(() => !shouldSkip());
  const doneRef = useRef(false);
  const skipRef = useRef(null);
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  // Notify the parent exactly once (ref survives StrictMode's effect re-run).
  const notifyDone = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDoneRef.current?.();
  }, []);

  // Exit path for a played splash (timer, key, click): remember, hide, notify.
  const finish = useCallback(() => {
    markSeen();
    setVisible(false);
    notifyDone();
  }, [notifyDone]);

  // Already seen or reduced motion: nothing is rendered, report done right away.
  useEffect(() => {
    if (!visible) notifyDone();
  }, [visible, notifyDone]);

  // While visible: timer, skip listeners, and body scroll lock (all cleaned up).
  useEffect(() => {
    if (!visible) return undefined;
    const timer = setTimeout(finish, DURATION_MS);
    window.addEventListener("keydown", finish);
    skipRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", finish);
      document.body.style.overflow = previousOverflow;
    };
  }, [visible, finish]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Intro"
      onClick={finish}
      className="splash-overlay fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black cursor-pointer"
    >
      <style>{STYLES}</style>

      <div
        aria-hidden="true"
        className="splash-glow pointer-events-none absolute h-[70vmin] w-[70vmin] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(229,9,20,0.38) 0%, rgba(229,9,20,0) 62%)" }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 120 160"
        className="splash-stage relative h-[44vh] max-h-[340px] w-auto overflow-visible"
      >
        <defs>
          <filter id="splash-blur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <linearGradient id="splash-sheen-gradient" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.75" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="splash-u-mask" maskUnits="userSpaceOnUse" x="-20" y="-20" width="160" height="200">
            <path d={U_PATH} fill="none" stroke="#fff" strokeWidth="26" strokeLinecap="butt" strokeLinejoin="round" />
          </mask>
        </defs>

        <path
          d={U_PATH}
          pathLength="1"
          fill="none"
          stroke="#e50914"
          strokeWidth="26"
          strokeLinecap="butt"
          filter="url(#splash-blur)"
          className="splash-draw"
          opacity="0.55"
        />
        <path
          d={U_PATH}
          pathLength="1"
          fill="none"
          stroke="#6b0008"
          strokeWidth="26"
          strokeLinecap="butt"
          className="splash-draw-shade"
          transform="translate(5 3)"
        />
        <path
          d={U_PATH}
          pathLength="1"
          fill="none"
          stroke="#e50914"
          strokeWidth="26"
          strokeLinecap="butt"
          className="splash-draw"
        />
        <path
          d={U_PATH}
          pathLength="1"
          fill="none"
          stroke="#ff4d57"
          strokeWidth="5"
          strokeLinecap="butt"
          className="splash-draw"
          transform="translate(-8 0)"
          opacity="0.7"
        />

        <g mask="url(#splash-u-mask)">
          <rect className="splash-sheen" x="0" y="-10" width="46" height="180" fill="url(#splash-sheen-gradient)" />
        </g>
        <path
          d={U_PATH}
          fill="none"
          stroke="#fff"
          strokeWidth="26"
          strokeLinecap="butt"
          className="splash-flash"
        />
      </svg>

      <button
        ref={skipRef}
        type="button"
        onClick={finish}
        className="absolute bottom-6 right-6 text-sm text-gray-300 hover:text-white border border-gray-600 rounded px-3 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Skip
      </button>
    </div>
  );
}
