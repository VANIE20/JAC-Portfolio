import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  NAV_SECTIONS,
  PORTFOLIO,
  type AchievementItem,
  type CertificationItem,
  type ProjectItem,
} from './data/portfolio';
import { useTheme } from './lib/useTheme';
import { useActiveSection } from './lib/useActiveSection';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { CertificationsSection } from './components/sections/CertificationsSection';
import { ContributionsSection } from './components/sections/ContributionsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ContactSection } from './components/sections/ContactSection';
import { ProjectModal } from './components/ui/ProjectModal';
import { CertificationModal } from './components/ui/CertificationModal';
import { AchievementModal } from './components/ui/AchievementModal';
import { PersonalInfoModal } from './components/ui/PersonalInfoModal';
import { CommandPalette } from './components/ui/CommandPalette';

const NAV_SECTION_IDS = NAV_SECTIONS.map((section) => section.id);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(NAV_SECTION_IDS);
  const [previewMode, setPreviewMode] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeProjectPhotoIndex, setActiveProjectPhotoIndex] = useState(0);
  const [activeCertification, setActiveCertification] =
    useState<CertificationItem | null>(null);
  const [activeAchievement, setActiveAchievement] =
    useState<AchievementItem | null>(null);
  const [activeAchievementPhotoIndex, setActiveAchievementPhotoIndex] =
    useState(0);
  const [personalInfoOpen, setPersonalInfoOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle',
  );

  const modalTriggerRef = useRef<HTMLElement | null>(null);
  const paletteTriggerRef = useRef<HTMLElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const restoreFocus = useCallback((trigger: HTMLElement | null) => {
    if (trigger && trigger.isConnected) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const handleOpenProject = useCallback(
    (
      project: ProjectItem,
      trigger?: HTMLElement | null,
      photoIndex = 0,
    ) => {
      modalTriggerRef.current =
        trigger !== undefined
          ? trigger
          : document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
      setActiveCertification(null);
      setActiveAchievement(null);
      setPersonalInfoOpen(false);
      setActiveProjectPhotoIndex(photoIndex);
      setActiveProject(project);
    },
    [],
  );

  const handleCloseProject = useCallback(() => {
    setActiveProject(null);
    const trigger = modalTriggerRef.current;
    modalTriggerRef.current = null;
    restoreFocus(trigger);
  }, [restoreFocus]);

  const handleOpenCertification = useCallback(
    (cert: CertificationItem, trigger?: HTMLElement | null) => {
      modalTriggerRef.current =
        trigger !== undefined
          ? trigger
          : document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
      setActiveProject(null);
      setActiveAchievement(null);
      setPersonalInfoOpen(false);
      setActiveCertification(cert);
    },
    [],
  );

  const handleCloseCertification = useCallback(() => {
    setActiveCertification(null);
    const trigger = modalTriggerRef.current;
    modalTriggerRef.current = null;
    restoreFocus(trigger);
  }, [restoreFocus]);

  const handleOpenAchievement = useCallback(
    (
      achievement: AchievementItem,
      photoIndex = 0,
      trigger?: HTMLElement | null,
    ) => {
      modalTriggerRef.current =
        trigger !== undefined
          ? trigger
          : document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
      setActiveProject(null);
      setActiveCertification(null);
      setPersonalInfoOpen(false);
      setActiveAchievementPhotoIndex(photoIndex);
      setActiveAchievement(achievement);
    },
    [],
  );

  const handleCloseAchievement = useCallback(() => {
    setActiveAchievement(null);
    const trigger = modalTriggerRef.current;
    modalTriggerRef.current = null;
    restoreFocus(trigger);
  }, [restoreFocus]);

  const handleOpenPersonalInfo = useCallback(
    (trigger?: HTMLElement | null) => {
      modalTriggerRef.current =
        trigger !== undefined
          ? trigger
          : document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
      setActiveProject(null);
      setActiveCertification(null);
      setActiveAchievement(null);
      setPersonalInfoOpen(true);
    },
    [],
  );

  const handleClosePersonalInfo = useCallback(() => {
    setPersonalInfoOpen(false);
    const trigger = modalTriggerRef.current;
    modalTriggerRef.current = null;
    restoreFocus(trigger);
  }, [restoreFocus]);

  const handleOpenPalette = useCallback(() => {
    const inheritedTrigger = modalTriggerRef.current;
    modalTriggerRef.current = null;
    paletteTriggerRef.current =
      inheritedTrigger ??
      (document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null);
    setActiveProject(null);
    setActiveCertification(null);
    setActiveAchievement(null);
    setPersonalInfoOpen(false);
    setPaletteOpen(true);
  }, []);

  const handleClosePalette = useCallback(() => {
    setPaletteOpen(false);
    const trigger = paletteTriggerRef.current;
    paletteTriggerRef.current = null;
    restoreFocus(trigger);
  }, [restoreFocus]);

  const handleOpenProjectFromPalette = useCallback(
    (project: ProjectItem) => {
      const trigger = paletteTriggerRef.current;
      paletteTriggerRef.current = null;
      setPaletteOpen(false);
      handleOpenProject(project, trigger);
    },
    [handleOpenProject],
  );

  const handleOpenCertificationFromPalette = useCallback(
    (cert: CertificationItem) => {
      const trigger = paletteTriggerRef.current;
      paletteTriggerRef.current = null;
      setPaletteOpen(false);
      handleOpenCertification(cert, trigger);
    },
    [handleOpenCertification],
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

  useLayoutEffect(() => {
    // The intro delays mounting anchor targets until after the browser's initial scroll.
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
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
        activeSection={activeSection}
        onToggleTheme={toggleTheme}
        onTogglePreview={() => setPreviewMode((prev) => !prev)}
        onOpenPalette={handleOpenPalette}
      />

      <main id="main-content">
        <HeroSection
          previewMode={previewMode}
          copyStatus={copyStatus}
          onCopyEmail={handleCopyEmail}
          onOpenPersonalInfo={handleOpenPersonalInfo}
        />

        <AboutSection previewMode={previewMode} />

        <ExperienceSection
          previewMode={previewMode}
          onSelectAchievement={handleOpenAchievement}
        />

        <CertificationsSection
          previewMode={previewMode}
          onSelectCertification={handleOpenCertification}
        />

        <ContributionsSection
          previewMode={previewMode}
          onSelectContribution={handleOpenAchievement}
        />

        <ProjectsSection
          previewMode={previewMode}
          onSelectProject={handleOpenProject}
        />

        <ContactSection
          previewMode={previewMode}
          copyStatus={copyStatus}
          onCopyEmail={handleCopyEmail}
        />
      </main>

      <Footer />

      <ProjectModal
        project={activeProject}
        initialPhotoIndex={activeProjectPhotoIndex}
        previewMode={previewMode}
        onClose={handleCloseProject}
      />

      <CertificationModal
        certification={activeCertification}
        previewMode={previewMode}
        onClose={handleCloseCertification}
      />

      <AchievementModal
        achievement={activeAchievement}
        initialPhotoIndex={activeAchievementPhotoIndex}
        onClose={handleCloseAchievement}
      />

      <PersonalInfoModal
        open={personalInfoOpen}
        previewMode={previewMode}
        copyStatus={copyStatus}
        onCopyEmail={handleCopyEmail}
        onClose={handleClosePersonalInfo}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={handleClosePalette}
        projects={PORTFOLIO.projects}
        certifications={PORTFOLIO.certifications}
        theme={theme}
        previewMode={previewMode}
        onToggleTheme={toggleTheme}
        onTogglePreview={() => setPreviewMode((prev) => !prev)}
        onCopyEmail={handleCopyEmail}
        onNavigateSection={handleNavigateSection}
        onOpenProject={handleOpenProjectFromPalette}
        onOpenCertification={handleOpenCertificationFromPalette}
      />
    </div>
  );
}

export default App;
