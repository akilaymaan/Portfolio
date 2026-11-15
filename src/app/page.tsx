import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import FeaturedProjects from "@/components/FeaturedProjects";
import ProjectGrid from "@/components/ProjectGrid";
import ObsiLoomSection from "@/components/ObsiLoomSection";
import Achievements from "@/components/Achievements";
import Community from "@/components/Community";
import TechStack from "@/components/TechStack";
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
        <ExperienceTimeline />
        <FeaturedProjects />
        <ProjectGrid />
        <ObsiLoomSection />
        <Achievements />
        <Community />
        <TechStack />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
