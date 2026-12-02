import { profile, responsibilities } from "../data/content";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer id="contact" className="bg-black border-t border-white/10 px-4 sm:px-10 py-12 text-gray-400">
      <div className="max-w-5xl mx-auto grid gap-10 sm:grid-cols-3">
        <div>
          <h3 className="text-white font-semibold mb-3">Get in touch</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={`mailto:${profile.email}`} className="hover:text-white">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-white">
                GitHub — urk2003
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
                LinkedIn — urk2003
              </a>
            </li>
            <li>
              <a href={`${import.meta.env.BASE_URL}Utkarsh_Khandelwal_Resume.pdf`} download className="hover:text-white">
                Resume (PDF)
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Education</h3>
          <ul className="space-y-3 text-sm">
            {profile.education.map((edu) => (
              <li key={edu.school}>
                <p className="text-gray-200">{edu.degree}</p>
                <p>{edu.school}</p>
                <p className="text-gray-500">
                  {edu.years} · {edu.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Leadership</h3>
          <ul className="space-y-2 text-sm">
            {responsibilities.map((r) => (
              <li key={r.id}>
                <p className="text-gray-200">{r.title}</p>
                <p className="text-gray-500">{r.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="text-center text-xs text-gray-600 mt-10">
        © {YEAR} {profile.name}. Built with React + Tailwind.
      </p>
    </footer>
  );
}
