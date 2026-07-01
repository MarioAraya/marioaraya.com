// Home: composes hero + skills + projects. All Server Components; the page
// stays fully static (output: 'export').
import Hero from "@/components/Hero";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-6">
      <Hero />
      <SkillsSection />
      <ProjectsSection />
    </div>
  );
}
