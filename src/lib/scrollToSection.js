const NAVBAR_OFFSET = 72;
const MAX_FRAMES = 60;

function scrollToElement(id) {
  const el = document.getElementById(id);
  if (!el) return false;
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET);
  window.scrollTo({ top: id === "home" ? 0 : top, behavior: reduce ? "auto" : "smooth" });
  return true;
}

// Waits (frame by frame, bounded) for the Home page to render after a route change.
// "home" exists only on Home, so a same-id element (e.g. the case-study footer's
// "contact") on the outgoing page is never mistaken for the target.
function scrollWhenRendered(id) {
  let frames = 0;
  const tick = () => {
    if ((document.getElementById("home") && scrollToElement(id)) || ++frames >= MAX_FRAMES) return;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function scrollToSection(id, navigate, pathname) {
  if (pathname === "/") {
    scrollToElement(id);
    return;
  }
  navigate("/");
  scrollWhenRendered(id);
}
