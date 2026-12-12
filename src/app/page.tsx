import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ExploreSection } from "@/components/ExploreSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceEducationSection } from "@/components/ExperienceEducationSection";
import { SkillsCredentialsSection } from "@/components/SkillsCredentialsSection";
import { CareerMapSection } from "@/components/CareerMapSection";
import { ContactSection } from "@/components/ContactSection";
import { fetchGitHubProfileData } from "@/lib/github";

export default async function HomePage() {
  const initialGitHub = await fetchGitHubProfileData();

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ExploreSection />
        <ProjectsSection initialGitHub={initialGitHub} />
        <ExperienceEducationSection />
        <SkillsCredentialsSection />
        <CareerMapSection />
      </main>
      <ContactSection />
    </div>
  );
}
