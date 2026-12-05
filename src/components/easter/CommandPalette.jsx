import { useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Overlay from "./Overlay";
import { useMode } from "../../context/mode";
import { profile, projects } from "../../data/content";
import { scrollToSection } from "../../lib/scrollToSection";

// Subsequence fuzzy score: higher is better, -1 means no match.
function score(query, text) {
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  if (!q) return 0;
  const at = t.indexOf(q);
  if (at >= 0) return 1000 - at;
  let ti = 0;
  let s = 0;
  for (const ch of q) {
    const found = t.indexOf(ch, ti);
    if (found < 0) return -1;
    s += found === ti ? 3 : 1;
    ti = found + 1;
  }
  return s;
}

export default function CommandPalette({ onClose, onNotify, onShortcuts }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { mode, setMode } = useMode();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);

  const commands = useMemo(() => {
    const go = (id) => () => scrollToSection(id, navigate, pathname);
    const open = (url) => () => window.open(url, "_blank", "noopener,noreferrer");
    return [
      { id: "s-home", label: "Go to Home", group: "Go to", run: go("home") },
      { id: "s-exp", label: "Go to Experience", group: "Go to", run: go("experience") },
      { id: "s-proj", label: "Go to Projects", group: "Go to", run: go("projects") },
      { id: "s-skills", label: "Go to Skills", group: "Go to", run: go("skills") },
      { id: "s-contact", label: "Go to Contact", group: "Go to", run: go("contact") },
      ...projects.map((p) => ({
        id: `p-${p.id}`,
        label: p.title,
        group: "Project",
        keywords: (p.tags || []).join(" "),
        run: () => navigate(`/work/${p.id}`),
      })),
      {
        id: "m-toggle",
        label: `Switch to ${mode === "engineer" ? "Recruiter" : "Engineer"} mode`,
        group: "Action",
        run: () => setMode(mode === "engineer" ? "recruiter" : "engineer"),
      },
      { id: "a-resume", label: "Open resume (PDF)", group: "Action", run: open(`${import.meta.env.BASE_URL}Utkarsh_Khandelwal_Resume.pdf`) },
      {
        id: "a-email",
        label: "Copy email address",
        group: "Action",
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            onNotify({ text: `Copied ${profile.email}` });
          } catch {
            onNotify({ text: profile.email, href: `mailto:${profile.email}` });
          }
        },
      },
      { id: "a-github", label: "Open GitHub", group: "Link", run: open(profile.github) },
      { id: "a-linkedin", label: "Open LinkedIn", group: "Link", run: open(profile.linkedin) },
      { id: "a-keys", label: "Keyboard shortcuts", group: "Help", run: onShortcuts },
    ];
  }, [navigate, pathname, mode, setMode, onNotify, onShortcuts]);

  const results = useMemo(() => {
    if (!query.trim()) return commands;
    return commands
      .map((c) => ({ c, s: Math.max(score(query, c.label), score(query, c.keywords || "") - 500) }))
      .filter((r) => r.s >= 0)
      .sort((a, b) => b.s - a.s)
      .map((r) => r.c);
  }, [commands, query]);

  const current = Math.min(active, results.length - 1);

  const choose = (cmd) => {
    if (!cmd) return;
    onClose();
    cmd.run();
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((current + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((current - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(results[current]);
    } else if (e.key === "Tab") {
      e.preventDefault();
    }
  };

  return (
    <Overlay label="Command palette" onClose={onClose} className="egg-palette" initialFocus={inputRef}>
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-expanded="true"
        aria-controls="egg-listbox"
        aria-activedescendant={results[current] ? `egg-opt-${results[current].id}` : undefined}
        aria-autocomplete="list"
        aria-label="Search projects, sections and actions"
        placeholder="Jump to a project, section or action"
        autoComplete="off"
        spellCheck="false"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
        }}
        onKeyDown={onKeyDown}
        className="egg-input"
      />
      <ul
        id="egg-listbox"
        role="listbox"
        aria-label="Results"
        className="egg-list"
        ref={(el) => el?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" })}
      >
        {results.map((c, i) => (
          <li
            key={c.id}
            id={`egg-opt-${c.id}`}
            role="option"
            aria-selected={i === current}
            className="egg-opt"
            onMouseMove={() => i !== current && setActive(i)}
            onClick={() => choose(c)}
          >
            <span className="egg-opt-label">{c.label}</span>
            <span className="egg-opt-group">{c.group}</span>
          </li>
        ))}
        {!results.length && <li className="egg-empty" role="presentation">No matches</li>}
      </ul>
      <div className="egg-foot" aria-hidden="true">
        <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
        <span><kbd>↵</kbd> select</span>
        <span><kbd>Esc</kbd> close</span>
      </div>
    </Overlay>
  );
}
