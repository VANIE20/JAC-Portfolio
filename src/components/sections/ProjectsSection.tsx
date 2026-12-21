import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  PORTFOLIO,
  PROJECT_CATEGORIES,
  filterProjects,
  type ProjectFilter,
  type ProjectItem,
} from '../../data/portfolio';
import { sectionRevealVariants } from '../../lib/motion';
import { ProjectCard } from '../ui/ProjectCard';

interface ProjectsSectionProps {
  previewMode: boolean;
  onSelectProject: (project: ProjectItem, trigger: HTMLElement | null) => void;
}

export function ProjectsSection({
  previewMode,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const shouldReduceMotion = useReducedMotion();

  // Auto-reset Drafts tab when Preview Mode turns ON.
  useEffect(() => {
    if (previewMode && activeFilter === 'Drafts') {
      setActiveFilter('All');
    }
  }, [previewMode, activeFilter]);

  const availableCategories = useMemo(
    () =>
      previewMode
        ? PROJECT_CATEGORIES.filter((cat) => cat !== 'Drafts')
        : PROJECT_CATEGORIES,
    [previewMode],
  );

  const visibleProjects = useMemo(
    () => filterProjects(PORTFOLIO.projects, activeFilter, previewMode),
    [activeFilter, previewMode],
  );

  const countLabel = String(visibleProjects.length).padStart(2, '0');
  const isBentoAll = activeFilter === 'All';

  const getBentoSpanClass = (project: ProjectItem): string => {
    if (!isBentoAll) return '';
    if (project.id === 'rivalry') return 'lg:col-span-7';
    if (project.id === 'terrain-lab') return 'lg:col-span-5';
    if (project.id === 'perf-diagnostics-monitor') return 'lg:col-span-5';
    if (project.id === 'sk-tourna') return 'lg:col-span-7';
    return 'lg:col-span-6';
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-b border-border-subtle py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <motion.div
          variants={sectionRevealVariants}
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <div className="mb-10 flex flex-col gap-6 lg:mb-12 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-pastel-sky-ink">
                Selected Builds
              </p>
              <div className="flex items-baseline gap-3">
                <h2
                  id="projects-heading"
                  className="text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.025em] text-text-primary lg:text-[2.125rem]"
                >
                  Projects
                </h2>
                <span
                  aria-live="polite"
                  className="font-mono text-[13px] font-medium text-text-muted"
                >
                  {countLabel}
                </span>
              </div>
              <p className="max-w-[60ch] text-base text-text-secondary">
                Shipped React web platforms, procedural 3D tooling, and
                hardware-safe Windows utilities—plus editable draft slots.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 py-1"
            >
              {availableCategories.map((category) => {
                const isSelected = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(category)}
                    className={`inline-flex min-h-[40px] shrink-0 items-center rounded-full border px-3.5 text-sm font-medium transition-colors ${
                      isSelected
                        ? 'border-tier-flagship-bg bg-tier-flagship-bg text-tier-flagship-ink'
                        : 'border-border-subtle bg-surface text-text-secondary hover:border-border-hover hover:text-text-primary'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {visibleProjects.length === 0 ? (
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-8 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="font-display text-lg font-semibold text-text-primary">
                  No projects match {activeFilter}.
                </p>
                <p className="text-sm text-text-secondary">
                  Switch back to all categories to view every shipped build.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveFilter('All')}
                className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg bg-tier-flagship-bg px-4 py-2 text-sm font-semibold text-tier-flagship-ink transition-colors hover:bg-tier-flagship-hover"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div
              className={
                isBentoAll
                  ? 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12'
                  : 'grid grid-cols-1 gap-6 md:grid-cols-2'
              }
            >
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    previewMode={previewMode}
                    onSelect={onSelectProject}
                    className={getBentoSpanClass(project)}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
