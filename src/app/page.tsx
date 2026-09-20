import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ObsiLoomSection from "@/components/ObsiLoomSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import BuildsSection from "@/components/BuildsSection";
import NebulaCaseStudy from "@/components/NebulaCaseStudy";
import ProjectGrid from "@/components/ProjectGrid";
import TechStack from "@/components/TechStack";
import Achievements from "@/components/Achievements";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />

      <main id="main" tabIndex={-1}>
        <Hero />
        <BuildsSection />
        <NebulaCaseStudy />
        <ProjectGrid />
        <ObsiLoomSection />
        <ExperienceTimeline />
        <TechStack />
        <Achievements />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
