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

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between gap-3 px-4 sm:px-10 py-4 transition-colors duration-300 ${
        scrolled ? "bg-black" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="flex items-center gap-8">
        <Link
          to="/"
          aria-label="UtkarshFlix home"
          className={`font-display text-red-600 text-2xl sm:text-3xl tracking-wider ${focusRing}`}
        >
          UTKARSH<span className="text-white">FLIX</span>
        </Link>
        <nav aria-label="Sections" className="hidden md:flex gap-5 text-sm text-gray-300">
          {LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id, navigate, pathname)}
              className={`hover:text-white transition-colors ${focusRing}`}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <ProfileMenu />
        <a
          href={`${import.meta.env.BASE_URL}Utkarsh_Khandelwal_Resume.pdf`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Resume (PDF, opens in a new tab)"
          className={`bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-3 sm:px-4 py-1.5 rounded transition-colors ${focusRing}`}
        >
          Resume
        </a>
      </div>
    </header>
  );
}
