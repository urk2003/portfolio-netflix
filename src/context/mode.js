import { createContext, useContext } from "react";

export const MODES = ["recruiter", "engineer"];

export const PROFILES = [
  {
    id: "recruiter",
    label: "Recruiter",
    blurb: "Impact, outcomes and results at a glance",
  },
  {
    id: "engineer",
    label: "Engineer",
    blurb: "Architecture, stack and design decisions in depth",
  },
];

export const ModeContext = createContext({
  mode: "recruiter",
  setMode: () => {},
  isEngineer: false,
  chooserOpen: false,
  openChooser: () => {},
  chooseProfile: () => {},
});

export function useMode() {
  return useContext(ModeContext);
}
