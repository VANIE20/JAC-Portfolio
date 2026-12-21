import { useCallback, useEffect, useRef, useState } from 'react';
import { PORTFOLIO, type ProjectItem } from './data/portfolio';
import { useTheme } from './lib/useTheme';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { ProjectModal } from './components/ui/ProjectModal';
import { CommandPalette } from './components/ui/CommandPalette';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [previewMode, setPreviewMode] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle',
  );

  const modalTriggerRef = useRef<HTMLElement | null>(null);
  const paletteTriggerRef = useRef<HTMLElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const handleOpenProject = useCallback(
    (project: ProjectItem, trigger?: HTMLElement | null) => {
      modalTriggerRef.current =
        trigger !== undefined
          ? trigger
          : document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
      setActiveProject(project);
    },
    [],
  );

  const handleCloseProject = useCallback(() => {
    setActiveProject(null);
    const trigger = modalTriggerRef.current;
    modalTriggerRef.current = null;
    if (trigger && trigger.isConnected) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const handleOpenPalette = useCallback(() => {
    const inheritedTrigger = modalTriggerRef.current;
    modalTriggerRef.current = null;
    paletteTriggerRef.current =
      inheritedTrigger ??
      (document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null);
    setActiveProject(null);
    setPaletteOpen(true);
  }, []);

  const handleClosePalette = useCallback(() => {
    setPaletteOpen(false);
    const trigger = paletteTriggerRef.current;
    paletteTriggerRef.current = null;
    if (trigger && trigger.isConnected) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const handleOpenProjectFromPalette = useCallback(
    (project: ProjectItem) => {
      const trigger = paletteTriggerRef.current;
      paletteTriggerRef.current = null;
      setPaletteOpen(false);
      handleOpenProject(project, trigger);
    },
    [handleOpenProject],
  );

  const handleCopyEmail = useCallback(async () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(PORTFOLIO.profile.email);
      setCopyStatus('copied');
      copyTimerRef.current = window.setTimeout(() => {
        setCopyStatus('idle');
      }, 2200);
    } catch {
      setCopyStatus('error');
      copyTimerRef.current = window.setTimeout(() => {
        setCopyStatus('idle');
      }, 4000);
    }
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        !event.altKey &&
        event.key.toLowerCase() === 'k'
      ) {
        event.preventDefault();
        if (paletteOpen) {
          handleClosePalette();
        } else {
          handleOpenPalette();
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [paletteOpen, handleOpenPalette, handleClosePalette]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-text-primary">
      <Header
        theme={theme}
        previewMode={previewMode}
        onToggleTheme={toggleTheme}
        onTogglePreview={() => setPreviewMode((prev) => !prev)}
        onOpenPalette={handleOpenPalette}
      />

      <main id="main-content">
        <HeroSection
          previewMode={previewMode}
          copyStatus={copyStatus}
          onCopyEmail={handleCopyEmail}
          onOpenPalette={handleOpenPalette}
        />

        <ProjectsSection
          previewMode={previewMode}
          onSelectProject={handleOpenProject}
        />

        <SkillsSection />

        <AboutSection previewMode={previewMode} />

        <ContactSection
          previewMode={previewMode}
          copyStatus={copyStatus}
          onCopyEmail={handleCopyEmail}
        />
      </main>

      <Footer />

      <ProjectModal
        project={activeProject}
        previewMode={previewMode}
        onClose={handleCloseProject}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={handleClosePalette}
        projects={PORTFOLIO.projects}
        theme={theme}
        previewMode={previewMode}
        onToggleTheme={toggleTheme}
        onTogglePreview={() => setPreviewMode((prev) => !prev)}
        onCopyEmail={handleCopyEmail}
        onNavigateSection={handleNavigateSection}
        onOpenProject={handleOpenProjectFromPalette}
      />
    </div>
  );
}

export default App;
