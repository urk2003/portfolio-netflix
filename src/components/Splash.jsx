import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "portfolio.splashSeen";
const DURATION_MS = 3000;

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

// Everything animates transform or opacity only, so it runs on the compositor
// and stays smooth while the page renders on the main thread underneath.
const STYLES = `
  .splash-overlay { animation: splash-fade 600ms ease-in 2400ms forwards; }
  .splash-stage { will-change: transform, opacity; transform-origin: 50% 42%; animation: splash-zoom 1000ms cubic-bezier(0.55, 0, 0.9, 0.4) 1900ms both; }
  .splash-glow { will-change: transform, opacity; animation: splash-glow 1700ms ease-out 700ms both; }

  .splash-u { --u: clamp(1.4px, 0.235vh, 2.2px); position: relative; width: calc(86 * var(--u)); height: calc(121 * var(--u)); }
  .splash-layer { position: absolute; inset: 0; }
  .splash-layer--shade { --c: #6b0008; --d: 120ms; transform: translate(calc(5 * var(--u)), calc(3 * var(--u))); }
  .splash-layer--main { --c: #e50914; --d: 0ms; }
  .splash-layer--flash { --c: #ffffff; --d: 0ms; will-change: opacity; animation: splash-flash 700ms ease-out 1300ms both; }

  .splash-bar { position: absolute; top: 0; width: calc(26 * var(--u)); height: calc(79 * var(--u)); background: var(--c); will-change: transform; }
  .splash-bar--left { left: 0; transform-origin: 50% 0; animation: splash-bar 380ms cubic-bezier(0.3, 0.7, 0.2, 1) calc(250ms + var(--d)) both; }
  .splash-bar--right { left: calc(60 * var(--u)); transform-origin: 50% 100%; animation: splash-bar 380ms cubic-bezier(0.3, 0.7, 0.2, 1) calc(950ms + var(--d)) both; }
  .splash-curve-clip { position: absolute; left: 0; top: calc(78 * var(--u)); width: calc(86 * var(--u)); height: calc(43 * var(--u)); overflow: hidden; will-change: transform; animation: splash-wipe-out 420ms ease-in-out calc(600ms + var(--d)) both; }
  .splash-curve { width: 100%; height: 100%; box-sizing: border-box; border: calc(26 * var(--u)) solid var(--c); border-top: 0; border-radius: 0 0 calc(43 * var(--u)) calc(43 * var(--u)); will-change: transform; animation: splash-wipe-in 420ms ease-in-out calc(600ms + var(--d)) both; }

  @keyframes splash-bar { from { transform: scaleY(0); } to { transform: scaleY(1); } }
  @keyframes splash-wipe-out { from { transform: translateX(-100%); } to { transform: none; } }
  @keyframes splash-wipe-in { from { transform: translateX(100%); } to { transform: none; } }
  @keyframes splash-glow {
    0% { opacity: 0; transform: scale(0.6); }
    35% { opacity: 1; transform: scale(1); }
    100% { opacity: 0.55; transform: scale(1.1); }
  }
  @keyframes splash-flash {
    0% { opacity: 0; }
    30% { opacity: 0.85; }
    100% { opacity: 0; }
  }
  @keyframes splash-zoom {
    from { transform: scale(1); opacity: 1; }
    to { transform: scale(9); opacity: 0; }
  }
  @keyframes splash-fade {
    from { opacity: 1; }
    to { opacity: 0; }
  }
`;

function Layer({ tone }) {
  return (
    <div className={`splash-layer splash-layer--${tone}`}>
      <div className="splash-bar splash-bar--left" />
      <div className="splash-curve-clip">
        <div className="splash-curve" />
      </div>
      <div className="splash-bar splash-bar--right" />
    </div>
  );
}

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

      <div aria-hidden="true" className="splash-stage relative">
        <div className="splash-u">
          <Layer tone="shade" />
          <Layer tone="main" />
          <Layer tone="flash" />
        </div>
      </div>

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
