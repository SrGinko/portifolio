import { Footer } from "./components/Footer";
import { AboutSection } from "./components/AboutSection";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { ProjectsSection } from "./components/ProjectsSection";
import { TechStackSection } from "./components/TechStackSection";
import { useHomeContent } from "./hooks/useHomeContent";

export default function Home() {
  const content = useHomeContent();

  return (
    <main className="min-h-screen text-white">
      <Navbar items={content.navItems} contactMethods={content.contactMethods} />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-10 lg:px-8">
        <div className="grid gap-10 xl:grid-cols-[1.4fr_1fr]">
          <HeroSection
            title={content.hero.title}
            subtitle={content.hero.subtitle}
            description={content.hero.description}
          />
          <TechStackSection areas={content.stackAreas} focusItems={content.focusItems} />
        </div>

        <AboutSection about={content.about} currentTechs={content.currentTechs} />

        <ProjectsSection />
      </div>

      <Footer />
    </main>
  );
}
