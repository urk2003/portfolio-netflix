import { Link, useLocation, useNavigate } from "react-router-dom";
import { profile, featured } from "../data/content";
import { scrollToSection } from "../lib/scrollToSection";
import { useMode } from "../context/mode";
import ProfilePhoto from "./ProfilePhoto";

export default function Hero() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { mode } = useMode();
  const variant = profile.variants[mode];
  const featuredVariant = featured.variants[mode];

  return (
    <section
      id="home"
      className="relative h-[85vh] min-h-[560px] w-full flex items-end text-white"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-red-950 via-[#141414] to-[#141414]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(180,20,20,0.35),_transparent_60%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/40 to-transparent" />

      {/* No wrapper: the image carries its own positioning, so nothing renders when no photo exists. */}
      <ProfilePhoto className="absolute right-10 bottom-28 z-10 hidden md:block h-56 w-56 lg:h-72 lg:w-72" />

      <div className="relative z-10 px-4 sm:px-10 pb-20 sm:pb-28 max-w-2xl">
        <ProfilePhoto className="mb-5 h-24 w-24 md:hidden" />
        <p className="text-gray-300 text-sm sm:text-base mb-2 tracking-wide">{variant.eyebrow}</p>
        <h1 className="font-display text-5xl sm:text-7xl mb-4 leading-none">{profile.name}</h1>
        <p className="text-gray-200 text-base sm:text-lg mb-6">{variant.tagline}</p>

        <div className="flex items-center gap-2 text-sm sm:text-base mb-3 text-gray-300">
          <span className="text-green-500 font-semibold">{featuredVariant.match}</span>
          <span className="border border-gray-500 px-1 text-xs">{featuredVariant.maturity}</span>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            to={`/work/${featured.id}`}
            className="flex items-center gap-2 bg-white text-black font-semibold px-6 py-2.5 rounded hover:bg-white/80 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            ▶ Featured Project
          </Link>
          <button
            type="button"
            onClick={() => scrollToSection("contact", navigate, pathname)}
            className="flex items-center gap-2 bg-gray-500/40 text-white font-semibold px-6 py-2.5 rounded hover:bg-gray-500/60 transition-colors backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            ⓘ Contact Me
          </button>
        </div>
      </div>
    </section>
  );
}
