import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Copy,
  Eye,
  FolderKanban,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import {
  NAV_SECTIONS,
  PORTFOLIO,
  type CertificationItem,
  type ProjectItem,
} from '../../data/portfolio';
import type { Theme } from '../../lib/theme';
import { DURATIONS, EASE_CRISP } from '../../lib/motion';

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Projects' | 'Certifications' | 'Actions';
  label: string;
  hint: string;
  keywords: string;
  onSelect: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  projects: readonly ProjectItem[];
  certifications: readonly CertificationItem[];
  theme: Theme;
  previewMode: boolean;
  onToggleTheme: () => void;
  onTogglePreview: () => void;
  onCopyEmail: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenProject: (project: ProjectItem) => void;
  onOpenCertification: (cert: CertificationItem) => void;
}

export function CommandPalette({
  open,
  onClose,
  projects,
  certifications,
  theme,
  previewMode,
  onToggleTheme,
  onTogglePreview,
  onCopyEmail,
  onNavigateSection,
  onOpenProject,
  onOpenCertification,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const commands = useMemo<CommandItem[]>(() => {
    const visibleProjects = previewMode
      ? projects.filter((project) => !project.isPlaceholder)
      : projects;

    const visibleCertifications = previewMode
      ? certifications.filter((cert) => !cert.isPlaceholder)
      : certifications;

    const navKeywords: Record<string, string> = {
      home: 'hero top intro profile portrait',
      about: 'bio education um digos tech stack react skills',
      experience: 'timeline work internships achievements honors',
      certifications: 'certificates credentials awards badges',
      contributions: 'open source community pull requests docs',
      projects: 'work portfolio sigla gymko rivalry sk tourna diagnostics',
      contacts: 'contact email form manila clock github linkedin resume',
    };

    const navCommands: CommandItem[] = NAV_SECTIONS.map((section) => ({
      id: `nav-${section.id}`,
      group: 'Navigation',
      label: `Jump to ${section.label}`,
      hint: `#${section.id}`,
      keywords: `${section.label} ${section.id} ${navKeywords[section.id] ?? ''}`,
      onSelect: () => onNavigateSection(section.id),
    }));

    const projectCommands: CommandItem[] = visibleProjects.map((project) => ({
      id: `project-${project.id}`,
      group: 'Projects',
      label: project.title,
      hint: project.category,
      keywords: `${project.title} ${project.tagline} ${project.category} ${project.stack.join(' ')}`,
      onSelect: () => onOpenProject(project),
    }));

    const certCommands: CommandItem[] = visibleCertifications.map((cert) => ({
      id: `cert-${cert.id}`,
      group: 'Certifications',
      label: cert.title,
      hint: cert.date,
      keywords: `${cert.title} ${cert.issuer} ${cert.credentialId} ${cert.category ?? ''} ${cert.skills.join(' ')} ${(cert.topics ?? []).join(' ')}`,
      onSelect: () => onOpenCertification(cert),
    }));

    const hidePlaceholderEmail =
      previewMode && PORTFOLIO.profile.emailIsPlaceholder;

    const actionCommands: CommandItem[] = [
      {
        id: 'action-theme',
        group: 'Actions',
        label:
          theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme',
        hint: theme === 'dark' ? 'Light' : 'Dark',
        keywords: 'theme dark light mode appearance toggle',
        onSelect: onToggleTheme,
      },
      {
        id: 'action-preview',
        group: 'Actions',
        label: previewMode
          ? 'Disable Preview Mode (Show Drafts & Hints)'
          : 'Enable Preview Mode (Hide Placeholders)',
        hint: previewMode ? 'ON' : 'OFF',
        keywords: 'preview recruiter hide drafts placeholders hints',
        onSelect: onTogglePreview,
      },
      ...(hidePlaceholderEmail
        ? []
        : [
            {
              id: 'action-copy-email',
              group: 'Actions' as const,
              label: 'Copy Contact Email',
              hint: 'Clipboard',
              keywords: 'copy email contact clipboard',
              onSelect: onCopyEmail,
            },
          ]),
    ];

    return [
      ...projectCommands,
      ...navCommands,
      ...certCommands,
      ...actionCommands,
    ];
  }, [
    projects,
    certifications,
    theme,
    previewMode,
    onNavigateSection,
    onOpenProject,
    onOpenCertification,
    onToggleTheme,
    onTogglePreview,
    onCopyEmail,
  ]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(normalized) ||
        item.hint.toLowerCase().includes(normalized) ||
        item.keywords.toLowerCase().includes(normalized),
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const executeItem = (item: CommandItem) => {
    // Run onSelect before onClose so modal-opening commands can claim the palette trigger before focus restore.
    item.onSelect();
    onClose();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
      return;
    }

    if (event.key === 'Enter' && filtered[activeIndex]) {
      event.preventDefault();
      executeItem(filtered[activeIndex]);
    }
  };

  const activeItem = filtered[activeIndex];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          role="presentation"
          onKeyDown={handleKeyDown}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.1 : 0.14 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98, y: -6 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98, y: -6 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.1 : DURATIONS.micro,
              ease: EASE_CRISP,
            }}
            style={{ boxShadow: 'var(--shadow-modal)' }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-border-subtle bg-surface"
          >
            <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3">
              <Search
                className="h-4 w-4 shrink-0 text-text-muted"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search sections, projects, or certifications..."
                aria-label="Search sections, projects, and commands"
                aria-controls="command-palette-list"
                aria-activedescendant={
                  activeItem ? `cmd-option-${activeItem.id}` : undefined
                }
                className="w-full bg-transparent text-base text-text-primary placeholder:text-text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-subtle hover:text-text-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
                  <p className="text-sm text-text-secondary">
                    No matching sections, projects, or actions.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      inputRef.current?.focus();
                    }}
                    className="inline-flex min-h-[40px] items-center rounded-lg border border-border-subtle bg-canvas px-3.5 py-1.5 text-sm font-medium text-text-primary transition-colors hover:border-border-hover"
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                <ul
                  id="command-palette-list"
                  role="listbox"
                  aria-label="Available commands"
                  className="space-y-1"
                >
                  {filtered.map((item, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <li
                        key={item.id}
                        id={`cmd-option-${item.id}`}
                        role="option"
                        aria-selected={isActive}
                      >
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={() => executeItem(item)}
                          className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                            isActive
                              ? 'bg-subtle text-text-primary'
                              : 'text-text-secondary hover:bg-subtle/70'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            {item.group === 'Projects' && (
                              <FolderKanban
                                className="h-4 w-4 shrink-0 opacity-75"
                                aria-hidden="true"
                              />
                            )}
                            {item.group === 'Certifications' && (
                              <Award
                                className="h-4 w-4 shrink-0 opacity-75"
                                aria-hidden="true"
                              />
                            )}
                            {item.group === 'Navigation' && (
                              <ArrowRight
                                className="h-4 w-4 shrink-0 opacity-75"
                                aria-hidden="true"
                              />
                            )}
                            {item.id === 'action-theme' &&
                              (theme === 'dark' ? (
                                <Sun
                                  className="h-4 w-4 shrink-0 opacity-75"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Moon
                                  className="h-4 w-4 shrink-0 opacity-75"
                                  aria-hidden="true"
                                />
                              ))}
                            {item.id === 'action-preview' && (
                              <Eye
                                className="h-4 w-4 shrink-0 opacity-75"
                                aria-hidden="true"
                              />
                            )}
                            {item.id === 'action-copy-email' && (
                              <Copy
                                className="h-4 w-4 shrink-0 opacity-75"
                                aria-hidden="true"
                              />
                            )}
                            <span className="truncate font-medium">
                              {item.label}
                            </span>
                          </span>
                          <span className="shrink-0 font-mono text-[12px] opacity-75">
                            {item.hint}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border-subtle bg-canvas px-4 py-2 font-mono text-[12px] text-text-muted">
              <span>↑↓ navigate · ↵ select</span>
              <span>ESC close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
