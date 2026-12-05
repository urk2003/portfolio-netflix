import { useCallback, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Row from "../components/Row";
import SkillsSection from "../components/SkillsSection";
import TechLogoRow from "../components/TechLogoRow";
import Modal from "../components/Modal";
import Footer from "../components/Footer";
import { experienceRow, projectsRow, rowTitles } from "../data/content";
import { useMode } from "../context/mode";

function Home() {
  const [selected, setSelected] = useState(null);
  const handleClose = useCallback(() => setSelected(null), []);
  const { mode, isEngineer } = useMode();
  const titles = rowTitles[mode];

  // Section numbers follow the on-screen order, which differs per mode.
  const tech = isEngineer ? 1 : 3;
  const experience = isEngineer ? 2 : 1;
  const projects = isEngineer ? 3 : 2;

  return (
    <div className="min-h-screen bg-[var(--nf-bg)]">
      <Navbar />
      <Hero />

      <main className="relative z-10 -mt-12 sm:-mt-20">
        {isEngineer && <TechLogoRow index={tech} />}
        <section id="experience" className="scroll-mt-20">
          <Row index={experience} title={titles.experience} items={experienceRow} onSelect={setSelected} />
        </section>
        <section id="projects" className="scroll-mt-20">
          <Row index={projects} title={titles.projects} items={projectsRow} onSelect={setSelected} />
        </section>
        {!isEngineer && <TechLogoRow index={tech} />}
        <SkillsSection index={4} />
      </main>

      <Footer />
      <Modal item={selected} onClose={handleClose} />
    </div>
  );
}

export default Home;
