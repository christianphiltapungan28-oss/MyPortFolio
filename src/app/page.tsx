import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { personalInfo, projects } from "@/data/portfolio";
import { publicAssetExists } from "@/lib/assets";

export default function HomePage() {
  const portraitExists = publicAssetExists(personalInfo.portraitPath);

  const screenshotAvailability = Object.fromEntries(
    projects.map((project) => [
      project.id,
      publicAssetExists(project.screenshot),
    ])
  );

  return (
    <div className="flex min-h-screen flex-col bg-page text-body">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero portraitExists={portraitExists} />
        <About />
        <Skills />
        <Projects
          projects={projects}
          screenshotAvailability={screenshotAvailability}
        />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
