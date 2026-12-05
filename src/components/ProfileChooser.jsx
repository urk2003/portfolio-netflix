import { useEffect, useRef } from "react";
import ProfileAvatar from "./ProfileAvatar";
import { PROFILES, useMode } from "../context/mode";

export default function ProfileChooser({ ready }) {
  const { mode, chooserOpen, chooseProfile } = useMode();
  const listRef = useRef(null);

  useEffect(() => {
    if (!chooserOpen || !ready) return undefined;
    const buttons = () => [...listRef.current.querySelectorAll("button")];
    const current = buttons().find((b) => b.dataset.profile === mode) ?? buttons()[0];
    current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") {
        chooseProfile(mode);
        return;
      }
      if (e.key !== "Tab") return;
      const items = buttons();
      const first = items[0];
      const last = items[items.length - 1];
      const outside = !items.includes(document.activeElement);
      if (outside || (e.shiftKey && document.activeElement === first)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [chooserOpen, ready, mode, chooseProfile]);

  if (!chooserOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Choose a profile"
      className="fixed inset-0 z-[90] flex overflow-y-auto bg-[#141414] px-4 py-10"
    >
      {ready && (
        // m-auto (not items-center on the parent) centres while it fits, and stays scrollable from the top when it doesn't.
        <div className="chooser-in m-auto flex flex-col items-center">
          <h1 className="mb-10 text-center text-3xl font-medium text-white sm:text-5xl">
            Who&rsquo;s watching?
          </h1>
          <ul ref={listRef} className="flex flex-wrap justify-center gap-6 sm:gap-10">
            {PROFILES.map((profile) => (
              <li key={profile.id}>
                <button
                  type="button"
                  data-profile={profile.id}
                  onClick={() => chooseProfile(profile.id)}
                  className="nf-press group flex w-40 flex-col items-center gap-3 rounded-md p-2 text-center sm:w-48"
                >
                  <ProfileAvatar
                    id={profile.id}
                    className="h-28 w-28 border-4 border-transparent transition-[transform,border-color] duration-200 ease-[var(--nf-ease-out)] group-focus-visible:scale-105 group-focus-visible:border-white [@media(hover:hover)]:group-hover:scale-105 [@media(hover:hover)]:group-hover:border-white sm:h-36 sm:w-36"
                    glyphClassName="h-12 w-12 sm:h-16 sm:w-16"
                  />
                  <span className="text-lg text-gray-400 transition-colors group-focus-visible:text-white [@media(hover:hover)]:group-hover:text-white sm:text-xl">
                    {profile.label}
                  </span>
                  <span className="text-xs text-gray-500">{profile.blurb}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-center text-xs text-gray-500">
            You can switch profiles any time from the avatar at the top right.
          </p>
        </div>
      )}
    </div>
  );
}
