import ProfileAvatar from "./ProfileAvatar";
import { PROFILES, useMode } from "../context/mode";

export default function ProfileMenu() {
  const { mode, openChooser } = useMode();
  const label = PROFILES.find((p) => p.id === mode)?.label ?? "Profile";

  return (
    <button
      type="button"
      onClick={openChooser}
      aria-label={`Profile: ${label}. Switch profile`}
      title="Switch profile"
      className="flex items-center gap-2 rounded-md p-0.5 text-xs font-medium text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <ProfileAvatar id={mode} className="h-8 w-8" />
      <span className="hidden sm:inline">{label}</span>
      <svg viewBox="0 0 12 12" className="hidden h-3 w-3 sm:block" fill="currentColor" aria-hidden="true">
        <path d="M2 4l4 4 4-4z" />
      </svg>
    </button>
  );
}
