import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, GitBranch, Lock, MapPin, Users, X } from 'lucide-react';
import { resolveTechIconKey, type ProjectItem } from '../../data/portfolio';
import { DURATIONS, EASE_CRISP } from '../../lib/motion';
import { TierBadge } from './TierBadge';
import { PlaceholderHint } from './PlaceholderHint';
import { TechIcon } from './TechIcon';
import { ProjectVisualCover } from './VisualArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  previewMode: boolean;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectModal({
  project,
  previewMode,
  onClose,
}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="presentation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.1 : 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 10, scale: 0.98 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.98 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.1 : DURATIONS.ui,
              ease: EASE_CRISP,
            }}
            style={{ boxShadow: 'var(--shadow-modal)' }}
            className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <TierBadge
                    tier={project.tier}
                    label={project.tier === 'live' ? 'Live' : undefined}
                  />
                  <span className="font-mono text-[13px] text-text-muted">
                    {project.category} · {project.year}
                  </span>
                </div>
                <h2
                  id="project-modal-title"
                  className="text-2xl font-semibold tracking-[-0.02em] text-text-primary"
                >
                  {project.title}
                </h2>
                <p className="text-sm font-medium text-text-secondary">
                  {project.tagline}
                </p>
                {project.deployedAt && (
                  <p className="inline-flex items-center gap-1.5 rounded-md border border-tier-live-border/40 bg-tier-live-tint px-2.5 py-0.5 font-mono text-[12px] font-semibold text-tier-live-tint-ink">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Deployed at {project.deployedAt}</span>
                  </p>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project case study"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-canvas text-text-primary transition-colors hover:border-border-hover"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div className="overflow-hidden rounded-xl border border-border-subtle">
                <ProjectVisualCover
                  projectId={project.id}
                  title={project.title}
                  coverImage={project.coverImage}
                  coverFit={project.coverFit}
                  coverBg={project.coverBg}
                  logoUrl={project.logoUrl}
                  isFlagship={project.tier === 'flagship'}
                  isPlaceholder={Boolean(project.isPlaceholder)}
                  previewMode={previewMode}
                  compact
                />
              </div>

              {project.placeholderHint && (
                <PlaceholderHint
                  text={project.placeholderHint}
                  previewMode={previewMode}
                />
              )}

              <p className="text-base leading-[1.65] text-text-secondary">
                {project.summary}
              </p>

              <div className="space-y-3">
                <h3 className="font-mono text-[13px] font-medium uppercase tracking-[0.04em] text-text-muted">
                  Key Outcomes &amp; Capabilities
                </h3>
                <ul className="space-y-2.5 text-[0.9375rem] text-text-primary">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-tier-flagship-bg"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-tier-flagship-border bg-tier-flagship-tint/40 p-4">
                <h3 className="font-mono text-[12px] font-medium uppercase tracking-[0.04em] text-tier-flagship-tint-ink">
                  Architecture Note
                </h3>
                <p className="mt-1.5 text-[0.9375rem] leading-[1.6] text-text-secondary">
                  {project.architectureNote}
                </p>
              </div>

              {project.team && project.team.length > 0 && (
                <div className="space-y-2.5 rounded-xl border border-border-subtle bg-canvas p-4">
                  <h3 className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-text-muted">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Project Team</span>
                  </h3>
                  <ul className="space-y-1.5 text-sm text-text-secondary">
                    {project.team.map((member) => (
                      <li
                        key={member.name}
                        className="flex flex-wrap items-baseline justify-between gap-2"
                      >
                        <span className="font-semibold text-text-primary">
                          {member.name}
                        </span>
                        <span className="font-mono text-xs text-text-muted">
                          {member.role}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2.5">
                <h3 className="font-mono text-[13px] font-medium uppercase tracking-[0.04em] text-text-muted">
                  Stack &amp; Environment
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => {
                    const iconKey = resolveTechIconKey(tech);
                    return (
                      <li
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-canvas px-2.5 py-1 font-mono text-[13px] font-medium text-text-secondary"
                      >
                        {iconKey && (
                          <TechIcon name={iconKey} className="h-3.5 w-3.5" />
                        )}
                        <span>{tech}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-5">
                <span className="font-mono text-[13px] text-text-muted">
                  Role: {project.role}
                </span>

                <div className="flex flex-wrap items-center gap-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-tier-flagship-bg px-4 py-2 text-sm font-semibold text-tier-flagship-ink transition-colors hover:bg-tier-flagship-hover"
                    >
                      <span>Open Live Build</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-subtle bg-canvas px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-border-hover"
                    >
                      <GitBranch className="h-4 w-4" aria-hidden="true" />
                      <span>Source</span>
                    </a>
                  )}
                  {!project.liveUrl && !project.repoUrl && (
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-subtle px-3 py-2 font-mono text-[13px] text-text-muted">
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Private / Local Build</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
