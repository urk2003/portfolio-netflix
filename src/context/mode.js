import { createContext, useContext } from "react";

export const MODES = ["recruiter", "engineer"];

export const ModeContext = createContext({
  mode: "recruiter",
  setMode: () => {},
  isEngineer: false,
});

export function useMode() {
  return useContext(ModeContext);
}
