import { getTechLogo } from "../data/techIcons";

function readableColor(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance < 0.3 ? "#e5e5e5" : hex;
}

export default function TechLogo({ name, size = 16, className = "" }) {
  const logo = getTechLogo(name);
  if (!logo) return null;

  if (logo.kind === "img") {
    return (
      <img
        src={logo.src}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        loading="lazy"
        className={`shrink-0 ${className}`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      fill={readableColor(logo.hex)}
    >
      <path d={logo.path} />
    </svg>
  );
}
