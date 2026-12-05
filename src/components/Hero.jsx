import { Link, useLocation, useNavigate } from "react-router-dom";
import { profile, featured } from "../data/content";
import { scrollToSection } from "../lib/scrollToSection";
import { useMode } from "../context/mode";
import ProfilePhoto from "./ProfilePhoto";

const rise = (i) => ({ "--i": i });

export default function Hero() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { mode } = useMode();
  const variant = profile.variants[mode];
  const featuredVariant = featured.variants[mode];

  return (
    <section
      id="home"
      className="relative flex min-h-[min(88svh,880px)] w-full items-end overflow-hidden pt-[calc(var(--nf-nav-h)+2rem)] text-white"
    >
      {/* Layered backdrop: deep red wash, off-axis glow, side vignette, floor fade into the rows. */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#3a0509] via-[#141414] to-[#141414]" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_12%_8%,rgba(229,9,20,0.30),transparent_65%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(45%_55%_at_82%_55%,rgba(229,9,20,0.14),transparent_70%)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/30" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#141414] via-[#141414]/70 to-transparent" />

      <div className="nf-gutter relative z-10 mx-auto flex w-full max-w-[1500px] items-end justify-between gap-10 pb-24 sm:pb-32">
        <div className="max-w-3xl">
          <ProfilePhoto className="nf-rise mb-6 h-20 w-20 md:hidden" style={rise(0)} />
          <p
            className="nf-rise mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-300 sm:text-sm"
            style={rise(1)}
          >
            <span aria-hidden="true" className="h-0.5 w-8 bg-[var(--nf-red)]" />
            {variant.eyebrow}
          </p>
          <h1
            className="nf-rise font-display mb-5 leading-[0.92] tracking-[0.02em] text-[clamp(3rem,6.4vw,6rem)]"
            style={rise(2)}
          >
            {profile.name}
          </h1>
          <p className="nf-rise mb-6 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg" style={rise(3)}>
            {variant.tagline}
          </p>

          <ul className="nf-rise mb-8 flex flex-wrap items-center gap-2 text-xs sm:text-sm" style={rise(4)}>
            <li className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-semibold text-emerald-400">
              {featuredVariant.match}
            </li>
            <li className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-gray-300">
              {featuredVariant.maturity}
            </li>
          </ul>

          <div className="nf-rise flex flex-wrap gap-3" style={rise(5)}>
            <Link to={`/work/${featured.id}`} className="nf-press nf-btn nf-btn-primary">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M7 4.5v15l13-7.5z" />
              </svg>
              Featured Project
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection("contact", navigate, pathname)}
              className="nf-press nf-btn nf-btn-ghost"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v6M12 7.5v.01" />
              </svg>
              Contact Me
            </button>
          </div>
        </div>

        {/* No wrapper: the image carries its own positioning, so nothing renders when no photo exists. */}
        <ProfilePhoto className="nf-rise hidden shrink-0 md:block h-56 w-56 lg:h-72 lg:w-72 xl:h-80 xl:w-80" style={rise(3)} />
      </div>
    </section>
  );
}
