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

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />
      <Hero />

      <main className="relative z-10 -mt-10 sm:-mt-16">
        {isEngineer && <TechLogoRow />}
        <section id="experience">
          <Row title={titles.experience} items={experienceRow} onSelect={setSelected} />
        </section>
        <section id="projects">
          <Row title={titles.projects} items={projectsRow} onSelect={setSelected} />
        </section>
        {!isEngineer && <TechLogoRow />}
        <SkillsSection />
      </main>

      <Footer />
      <Modal item={selected} onClose={handleClose} />
    </div>
  );
}

export default Home;
