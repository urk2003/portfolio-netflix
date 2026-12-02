import { useCallback, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Row from "../components/Row";
import SkillsSection from "../components/SkillsSection";
import TechLogoRow from "../components/TechLogoRow";
import Modal from "../components/Modal";
import Footer from "../components/Footer";
import { experienceRow, projectsRow } from "../data/content";

function Home() {
  const [selected, setSelected] = useState(null);
  const handleClose = useCallback(() => setSelected(null), []);

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />
      <Hero />

      <main className="relative z-10 -mt-10 sm:-mt-16">
        <section id="experience">
          <Row title="Continue Building: Investec Projects" items={experienceRow} onSelect={setSelected} />
        </section>
        <section id="projects">
          <Row title="My Projects" items={projectsRow} onSelect={setSelected} />
        </section>
        <TechLogoRow />
        <SkillsSection />
      </main>

      <Footer />
      <Modal item={selected} onClose={handleClose} />
    </div>
  );
}

export default Home;
