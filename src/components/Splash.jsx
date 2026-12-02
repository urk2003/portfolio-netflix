import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "portfolio.splashSeen";
const DURATION_MS = 2000;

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
      className="splash-overlay fixed inset-0 z-[100] flex items-center justify-center bg-black cursor-pointer"
    >
      <style>{`
        @keyframes splash-overlay-fade {
          0%, 85% { opacity: 1; }
          100% { opacity: 0; }
        }
        @keyframes splash-wordmark {
          0% { opacity: 0; transform: scale(0.85); }
          25% { opacity: 1; }
          85% { opacity: 1; transform: scale(1.15); }
          100% { opacity: 0; transform: scale(1.3); }
        }
        .splash-overlay { animation: splash-overlay-fade ${DURATION_MS}ms ease-in forwards; }
        .splash-wordmark { animation: splash-wordmark ${DURATION_MS}ms cubic-bezier(0.2, 0.7, 0.2, 1) forwards; }
      `}</style>
      <span className="splash-wordmark font-display text-red-600 text-6xl sm:text-8xl tracking-wider select-none">
        UTKARSH<span className="text-white">FLIX</span>
      </span>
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
