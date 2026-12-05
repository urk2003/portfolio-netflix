import { useEffect, useRef, useState } from "react";
import { profile, responsibilities } from "../data/content";

const YEAR = new Date().getFullYear();

const linkCls =
  "nf-press inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm font-medium text-gray-200 [@media(hover:hover)]:hover:border-white/40 [@media(hover:hover)]:hover:text-white";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  // mailto: does nothing on machines without a mail app, so every click also copies the address and says so.
  const onEmailClick = () => {
    navigator.clipboard?.writeText(profile.email).then(
      () => {
        setCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 2500);
      },
      () => {},
    );
  };

  return (
    <footer id="contact" className="nf-gutter relative border-t border-white/10 bg-black pb-10 pt-16 text-gray-400 sm:pt-20">
      <div>
        <div className="mb-14 sm:mb-16">
          <div className="nf-label mb-3" aria-hidden="true">
            <span className="nf-label__no">05</span>
            <span className="nf-label__rule" />
          </div>
          <h2 className="mb-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Get in touch</h2>
          <a
            href={`mailto:${profile.email}`}
            onClick={onEmailClick}
            className="font-display inline-block break-all text-[clamp(1.75rem,5.2vw,3.75rem)] leading-none tracking-[0.03em] text-white underline decoration-[var(--nf-red)] decoration-2 underline-offset-[10px] transition-colors duration-200 [@media(hover:hover)]:hover:text-[var(--nf-red)]"
          >
            {profile.email}
          </a>
          <p role="status" aria-live="polite" className="mt-3 min-h-5 text-sm text-emerald-400">
            {copied ? "Email address copied to clipboard" : ""}
          </p>
          <ul className="mt-5 flex flex-wrap gap-3">
            <li>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
                target="_blank"
                rel="noreferrer"
                className={linkCls}
              >
                Open in Gmail
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className={linkCls}>
                GitHub — urk2003
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className={linkCls}>
                LinkedIn — urk2003
              </a>
            </li>
            <li>
              <a href={`${import.meta.env.BASE_URL}Utkarsh_Khandelwal_Resume.pdf`} download className={linkCls}>
                Resume (PDF)
              </a>
            </li>
          </ul>
        </div>

        <div className="grid gap-10 border-t border-white/10 pt-10 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--nf-red)]">Education</h3>
            <ul className="space-y-4 text-sm">
              {profile.education.map((edu) => (
                <li key={edu.school}>
                  <p className="text-gray-100">{edu.degree}</p>
                  <p>{edu.school}</p>
                  <p className="text-gray-500">
                    {edu.years} · {edu.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--nf-red)]">Leadership</h3>
            <ul className="space-y-4 text-sm">
              {responsibilities.map((r) => (
                <li key={r.id}>
                  <p className="text-gray-100">{r.title}</p>
                  <p className="text-gray-500">{r.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-14 border-t border-white/10 pt-6 text-xs text-gray-500">
          © {YEAR} {profile.name}. Built with React + Tailwind.
        </p>
      </div>
    </footer>
  );
}
