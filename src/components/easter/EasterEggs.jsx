import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import CommandPalette from "./CommandPalette";
import Overlay from "./Overlay";
import { useMode } from "../../context/mode";
import { featured, profile } from "../../data/content";
import "./easter.css";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
const SUDO = "sudo hire utkarsh";

const SHORTCUTS = [
  [["Ctrl", "K"], "Open command palette (also /)"],
  [["?"], "Show this cheat sheet"],
  [["Esc"], "Close any panel"],
  [["↑", "↓", "↵"], "Navigate and run in the palette"],
  [["↑↑↓↓←→←→", "B", "A"], "A small surprise"],
];

let greeted = false;
function greet() {
  if (greeted) return;
  greeted = true;
  const red = "color:#E50914;font:700 22px/1.2 'Courier New',monospace;letter-spacing:2px";
  const dim = "color:#9ca3af;font:12px/1.6 'Courier New',monospace";
  console.log("%cUTKARSH", red);
  console.log(`%c${profile.title}\nCurious how it's built? Have a look around. Press ? for shortcuts, Ctrl/Cmd+K for the command palette.`, dim);
}

function isTyping(el) {
  return !!el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));
}

export default function EasterEggs() {
  const [view, setView] = useState(null); // "palette" | "shortcuts" | "whoami" | null
  const [toast, setToast] = useState(null);
  const { chooserOpen } = useMode();
  const navigate = useNavigate();
  const viewRef = useRef(null);
  const buffer = useRef({ keys: [], text: "" });
  const blocked = useRef(false);

  useEffect(() => {
    viewRef.current = view;
    blocked.current = chooserOpen;
  }, [view, chooserOpen]);

  const close = useCallback(() => setView(null), []);
  const showShortcuts = useCallback(() => setTimeout(() => setView("shortcuts"), 0), []);
  const notify = useCallback((t) => setToast(t), []);

  useEffect(greet, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (blocked.current) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setView((v) => (v === "palette" ? null : "palette"));
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target) || viewRef.current) return;
      if (e.key === "/") {
        e.preventDefault();
        setView("palette");
        return;
      }
      if (e.key === "?") {
        setView("shortcuts");
        return;
      }
      const b = buffer.current;
      b.keys = [...b.keys, e.key].slice(-KONAMI.length);
      if (KONAMI.every((k, i) => b.keys[i]?.toLowerCase() === k.toLowerCase())) {
        b.keys = [];
        setView("whoami");
        return;
      }
      if (e.key.length === 1) {
        b.text = (b.text + e.key.toLowerCase()).slice(-SUDO.length);
        if (b.text === SUDO) {
          b.text = "";
          setToast({ text: "[sudo] hire utkarsh: permission granted. Say hello:", href: `mailto:${profile.email}`, link: profile.email });
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 8000);
    const onEsc = (e) => e.key === "Escape" && setToast(null);
    window.addEventListener("keydown", onEsc);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onEsc);
    };
  }, [toast]);

  return (
    <>
      {view === "palette" && <CommandPalette onClose={close} onNotify={notify} onShortcuts={showShortcuts} />}
      {view === "shortcuts" && (
        <Overlay label="Keyboard shortcuts" onClose={close} className="egg-sheet">
          <h2 className="egg-title">Keyboard shortcuts</h2>
          <dl className="egg-keys">
            {SHORTCUTS.map(([keys, desc]) => (
              <div key={desc} className="egg-key-row">
                <dt>{keys.map((k) => <kbd key={k}>{k}</kbd>)}</dt>
                <dd>{desc}</dd>
              </div>
            ))}
          </dl>
          <button type="button" className="egg-btn" onClick={close}>Close</button>
        </Overlay>
      )}
      {view === "whoami" && (
        <Overlay label="whoami" onClose={close} className="egg-term">
          <pre className="egg-pre">
{`$ whoami
${profile.name}

$ cat role.txt
${profile.title}

$ cat education.txt
${profile.education.map((e) => `${e.degree} (${e.years})`).join("\n")}

$ cat contact.txt
${profile.email}
${profile.github}
`}<span className="egg-caret" aria-hidden="true">_</span>
          </pre>
          <div className="egg-actions">
            <button type="button" className="egg-btn egg-btn-primary" onClick={close}>Skip Intro</button>
            <button
              type="button"
              className="egg-btn"
              onClick={() => {
                close();
                navigate(`/work/${featured.id}`);
              }}
            >
              Next Episode
            </button>
          </div>
        </Overlay>
      )}
      {toast && (
        <div className="egg-toast" role="status">
          <span>{toast.text}</span>
          {toast.href && <a href={toast.href}>{toast.link || toast.text}</a>}
          <button type="button" aria-label="Dismiss" onClick={() => setToast(null)}>×</button>
        </div>
      )}
    </>
  );
}
