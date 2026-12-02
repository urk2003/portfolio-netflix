import { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Row from "../components/Row";
import SkillsSection from "../components/SkillsSection";
import Modal from "../components/Modal";
import Footer from "../components/Footer";
import { experienceRow, projectsRow, featured } from "../data/content";

function Home() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />
      <Hero onMoreInfo={() => setSelected({ ...featured, badge: "Investec", bullets: [
        "Refactored prompts into reusable schema-injected templates",
        "Adopted async database sessions",
        "Containerised the stack with Podman Compose, shipped via Azure DevOps CI/CD",
      ] })} />

      <main className="relative z-10 -mt-10 sm:-mt-16">
        <section id="experience">
          <Row title="Continue Building: Investec Projects" items={experienceRow} onSelect={setSelected} />
        </section>
        <section id="projects">
          <Row title="My Projects" items={projectsRow} onSelect={setSelected} />
        </section>
        <SkillsSection />
      </main>

      <Footer />
      <Modal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

export default Home;
