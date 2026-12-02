import { useCallback, useMemo, useState } from "react";
import { ModeContext, MODES } from "./mode";

const STORAGE_KEY = "portfolio.mode";
const CHOSEN_KEY = "portfolio.profileChosen";
const DEFAULT_MODE = "recruiter";

function readStoredMode() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return MODES.includes(stored) ? stored : DEFAULT_MODE;
  } catch {
    return DEFAULT_MODE;
  }
}

function hasChosenThisSession() {
  try {
    return window.sessionStorage.getItem(CHOSEN_KEY) === "1";
  } catch {
    return false;
  }
}

function ModeProvider({ children }) {
  const [mode, setModeState] = useState(readStoredMode);
  const [chooserOpen, setChooserOpen] = useState(() => !hasChosenThisSession());

  const setMode = useCallback((next) => {
    if (!MODES.includes(next)) return;
    setModeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private mode, blocked): mode still works for this session.
    }
  }, []);

  const openChooser = useCallback(() => setChooserOpen(true), []);

  const chooseProfile = useCallback(
    (next) => {
      setMode(next);
      try {
        window.sessionStorage.setItem(CHOSEN_KEY, "1");
      } catch {
        // Storage unavailable: the chooser may reappear on reload, which is harmless.
      }
      setChooserOpen(false);
    },
    [setMode],
  );

  const value = useMemo(
    () => ({ mode, setMode, isEngineer: mode === "engineer", chooserOpen, openChooser, chooseProfile }),
    [mode, setMode, chooserOpen, openChooser, chooseProfile],
  );

  return <ModeContext.Provider value={value}>{children}</ModeContext.Provider>;
}

export default ModeProvider;
