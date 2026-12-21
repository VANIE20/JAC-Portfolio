import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  PORTFOLIO,
  PROJECT_CATEGORIES,
  filterProjects,
  type ProjectFilter,
  type ProjectItem,
} from '../../data/portfolio';
import { SPRING_TIGHT } from '../../lib/motion';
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

  const visibleProjects = useMemo(
    () => filterProjects(PORTFOLIO.projects, activeFilter, previewMode),
    [activeFilter, previewMode],
  );

  const countLabel = String(visibleProjects.length).padStart(2, '0');
  const isBentoAll = activeFilter === 'All';

  const getBentoSpanClass = (project: ProjectItem): string => {
    if (!isBentoAll) return '';
    if (project.id === 'rivalry') return 'md:col-span-2 lg:col-span-12';
    if (project.id === 'terrain-lab') return 'lg:col-span-7';
    if (project.id === 'sk-tourna') return 'lg:col-span-5';
    if (project.id === 'perf-diagnostics-monitor') {
      return previewMode
        ? 'md:col-span-2 lg:col-span-12'
        : 'md:col-span-2 lg:col-span-6';
    }
    return 'lg:col-span-3';
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-border-subtle py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <div className="flex items-baseline gap-3">
              <h2
                id="work-heading"
                className="text-[1.5rem] font-semibold leading-[1.2] tracking-[-0.02em] text-text-primary md:text-[1.875rem]"
              >
                Selected Work
              </h2>
              <span
                aria-live="polite"
                className="font-mono text-[13px] font-medium text-text-muted"
              >
                {countLabel}
              </span>
            </div>
            <p className="max-w-[60ch] text-base text-text-secondary">
              Shipped web platforms, procedural 3D tooling, and Windows systems
              utilities—plus editable draft slots ready for upcoming builds.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="no-scrollbar -mx-1 flex items-center gap-1 overflow-x-auto px-1 py-1"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className={`relative inline-flex min-h-[44px] shrink-0 items-center rounded-md px-3.5 text-sm font-medium transition-colors md:min-h-[36px] ${
                    isSelected
                      ? 'text-text-inverse'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-tab"
                      transition={SPRING_TIGHT}
                      className="absolute inset-0 rounded-md bg-text-primary"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8">
          {visibleProjects.length === 0 ? (
            <div className="flex flex-col items-start justify-between gap-4 rounded-lg border border-border-subtle bg-surface p-8 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="font-display text-lg font-semibold text-text-primary">
                  No projects match {activeFilter}
                  {previewMode ? ' in Preview Mode' : ''}.
                </p>
                <p className="text-sm text-text-secondary">
                  {previewMode
                    ? 'Editable draft slots are hidden while Preview Mode is active.'
                    : 'Try switching back to all categories to view every project.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveFilter('All')}
                className="inline-flex min-h-[44px] shrink-0 items-center rounded-md bg-tier-flagship-bg px-4 py-2 text-sm font-semibold text-tier-flagship-ink transition-opacity hover:opacity-90"
              >
                Show All Projects
              </button>
            </div>
          ) : (
            <div
              className={
                isBentoAll
                  ? 'grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12'
                  : 'grid grid-cols-1 gap-5 md:grid-cols-2'
              }
            >
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    previewMode={previewMode}
                    onSelect={onSelectProject}
                    featuredLayout={isBentoAll && project.id === 'rivalry'}
                    className={getBentoSpanClass(project)}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
