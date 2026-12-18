import { useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { NAV_LINKS, ProjectItem } from './data/portfolioData';

const TRACKED_SECTION_IDS = NAV_LINKS.map((link) => link.href.replace('#', ''));

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const programmaticScrollUntilRef = useRef<number>(0);

  useEffect(() => {
    const resolveVisibleSection = (): string => {
      if (window.scrollY < 100) {
        return 'inicio';
      }

      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 40) {
        return 'contato';
      }

      const triggerOffset = 140;
      let current = 'inicio';

      for (const id of TRACKED_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= triggerOffset) {
          current = id;
        }
      }

      return current;
    };

    const syncSectionAndHash = () => {
      if (Date.now() < programmaticScrollUntilRef.current) {
        return;
      }

      const nextSection = resolveVisibleSection();
      setActiveSection(nextSection);

      const targetHash = `#${nextSection}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
    };

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      rafId = window.requestAnimationFrame(syncSectionAndHash);
    };

    // Sincroniza após o carregamento inicial caso o navegador esteja no topo ou em uma âncora
    const initTimer = window.setTimeout(syncSectionAndHash, 120);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('hashchange', handleScroll);

    return () => {
      window.clearTimeout(initTimer);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleScroll);
    };
  }, []);

  const handleNavigateSection = (sectionId: string) => {
    programmaticScrollUntilRef.current = Date.now() + 750;
    setActiveSection(sectionId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7F3] text-[#111815]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#1E7A50] focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
      >
        Ir para o conteúdo principal
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
      />

      <main id="conteudo-principal" className="flex-1">
        <HeroSection onOpenResume={() => setIsResumeOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
