import { useCallback, useEffect, useState } from 'react';
import { portfolio, type Project } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { StackSection } from './components/StackSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';

const PROJECT_HASH_PREFIX = '#project/';

function getProjectFromHash(): Project | null {
  const hash = window.location.hash;
  if (!hash.startsWith(PROJECT_HASH_PREFIX)) return null;
  const slug = hash.slice(PROJECT_HASH_PREFIX.length);
  return portfolio.projects.find((p) => p.slug === slug) ?? null;
}

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(() =>
    getProjectFromHash(),
  );

  useEffect(() => {
    const handleHashChange = () => {
      setSelectedProject(getProjectFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectProject = useCallback((project: Project) => {
    setSelectedProject(project);
    window.history.pushState(null, '', `${PROJECT_HASH_PREFIX}${project.slug}`);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    if (window.location.hash.startsWith(PROJECT_HASH_PREFIX)) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Navbar meta={portfolio.meta} nav={portfolio.nav} />

      <main className="mx-auto max-w-4xl px-5 sm:px-6">
        <Hero meta={portfolio.meta} hero={portfolio.hero} />
        <ProjectsSection
          projects={portfolio.projects}
          onSelectProject={handleSelectProject}
        />
        <StackSection stack={portfolio.stack} />
        <AboutSection about={portfolio.about} />
        <Footer meta={portfolio.meta} />
      </main>

      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </div>
  );
}

export default App;
