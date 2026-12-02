import { useCallback, useMemo, useState } from "react";
import { ModeContext, MODES } from "./mode";

const STORAGE_KEY = "portfolio.mode";
const DEFAULT_MODE = "recruiter";

function readStoredMode() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return MODES.includes(stored) ? stored : DEFAULT_MODE;
  } catch {
    return DEFAULT_MODE;
  }
}

function ModeProvider({ children }) {
  const [mode, setModeState] = useState(readStoredMode);

  const setMode = useCallback((next) => {
    if (!MODES.includes(next)) return;
    setModeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private mode, blocked): mode still works for this session.
    }
  }, []);

  const value = useMemo(
    () => ({ mode, setMode, isEngineer: mode === "engineer" }),
    [mode, setMode],
  );

  return <ModeContext.Provider value={value}>{children}</ModeContext.Provider>;
}

export default ModeProvider;
