import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ProfileMenu from "./ProfileMenu";
import { scrollToSection } from "../lib/scrollToSection";

const LINKS = [
  { label: "Home", id: "home" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const onHome = pathname === "/";

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      if (!onHome) {
        setActive(null);
        return;
      }
      const line = window.innerHeight * 0.4;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = LINKS[0].id;
      for (const { id } of LINKS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(atBottom ? "contact" : current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [onHome]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 border-b ${
        scrolled
          ? "bg-[rgba(20,20,20,0.78)] backdrop-blur-xl backdrop-saturate-150 border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
          : "bg-gradient-to-b from-black/80 to-transparent border-transparent"
      }`}
    >
      <div className="nf-gutter flex h-[var(--nf-nav-h)] items-center justify-between gap-3">
        <div className="flex items-center gap-8 lg:gap-10">
          <Link
            to="/"
            aria-label="Utkarsh home"
            className="nf-press font-display text-2xl sm:text-3xl tracking-[0.08em] text-[var(--nf-red)] leading-none"
          >
            UTKARSH
          </Link>
          <nav aria-label="Sections" className="hidden md:flex items-center gap-1 text-sm">
            {LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id, navigate, pathname)}
                  aria-current={isActive ? "location" : undefined}
                  className={`nf-press relative rounded px-3 py-2 font-medium ${
                    isActive ? "text-white" : "text-gray-400 [@media(hover:hover)]:hover:text-white"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 -bottom-px h-0.5 origin-left bg-[var(--nf-red)] transition-transform duration-300 ease-[var(--nf-ease-out)] ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <ProfileMenu />
          <a
            href={`${import.meta.env.BASE_URL}Utkarsh_Khandelwal_Resume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume (PDF, opens in a new tab)"
            className="nf-press nf-btn nf-btn-red !min-h-9 !px-4 !py-2 !text-sm"
          >
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}
