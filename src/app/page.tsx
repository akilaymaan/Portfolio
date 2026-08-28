import PageLoader from "@/components/PageLoader";
import Cursor from "@/components/Cursor";
import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BuildsSection from "@/components/BuildsSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import NebulaCaseStudy from "@/components/NebulaCaseStudy";
import ProjectGrid from "@/components/ProjectGrid";
import ObsiLoomSection from "@/components/ObsiLoomSection";
import TechStack from "@/components/TechStack";
import Achievements from "@/components/Achievements";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <PageLoader />
      <Background />
      <Cursor />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />

      <main id="main">
        {/* AI → Automation → Products → Web3 → ZK → Infrastructure */}
        <Hero />
        <BuildsSection />
        <ExperienceTimeline />
        <ObsiLoomSection />
        <NebulaCaseStudy />
        <ProjectGrid />
        <TechStack />
        <Achievements />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
