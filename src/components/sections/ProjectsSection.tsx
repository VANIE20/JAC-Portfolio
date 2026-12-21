import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  PORTFOLIO,
  PROJECT_CATEGORIES,
  filterProjects,
  type ProjectFilter,
  type ProjectItem,
} from '../../data/portfolio';
import { ProjectCard } from '../ui/ProjectCard';
import { ScrollBand } from '../ui/ScrollMotion';

interface ProjectsSectionProps {
  previewMode: boolean;
  onSelectProject: (
    project: ProjectItem,
    trigger: HTMLElement | null,
    photoIndex?: number,
  ) => void;
}

export function ProjectsSection({
  previewMode,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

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

  const deployedProjects = useMemo(
    () => visibleProjects.filter((project) => project.group === 'deployed'),
    [visibleProjects],
  );

  const personalSchoolProjects = useMemo(
    () =>
      visibleProjects.filter((project) => project.group === 'personal-school'),
    [visibleProjects],
  );

  const countLabel = String(visibleProjects.length).padStart(2, '0');

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 overflow-x-clip border-b border-border-subtle py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <ScrollBand travel={24}>
          <div className="mb-8 flex flex-col gap-6 lg:mb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <div className="min-w-0 max-w-[50ch] space-y-2">
              <p className="font-mono text-[13px] font-medium uppercase tracking-[0.10em] text-tier-flagship-text">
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
              <p className="text-base text-text-secondary">
                Live deployed systems alongside personal and school builds—click
                any project to open the full case study.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="no-scrollbar -mx-1 flex shrink-0 items-center gap-1.5 overflow-x-auto px-1 py-1 sm:flex-wrap sm:overflow-visible"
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
                        ? 'border-border-strong bg-border-strong text-text-inverse'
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
                className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg border border-border-strong bg-border-strong px-4 py-2 text-sm font-semibold text-text-inverse transition-colors hover:opacity-90"
              >
                Show All Projects
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {deployedProjects.length > 0 && (
                <div aria-labelledby="deployed-projects-heading">
                  <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-border-subtle pb-3.5">
                    <div>
                      <h3
                        id="deployed-projects-heading"
                        className="text-xl font-semibold tracking-[-0.02em] text-text-primary"
                      >
                        Deployed Projects
                      </h3>
                      <p className="mt-1 text-sm text-text-secondary">
                        Live production systems actively deployed for real
                        organizations.
                      </p>
                    </div>
                    <span className="rounded-md border border-tier-live-border/40 bg-tier-live-tint px-2.5 py-0.5 font-mono text-xs font-semibold text-tier-live-tint-ink">
                      {deployedProjects.length}{' '}
                      {deployedProjects.length === 1 ? 'Deployed' : 'Entries'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <AnimatePresence mode="popLayout">
                      {deployedProjects.map((project, index) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          index={index}
                          previewMode={previewMode}
                          onSelect={onSelectProject}
                          horizontal={deployedProjects.length === 1}
                          className={
                            deployedProjects.length === 1 ? 'md:col-span-2' : ''
                          }
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              )}

              {personalSchoolProjects.length > 0 && (
                <div aria-labelledby="personal-school-projects-heading">
                  <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-border-subtle pb-3.5">
                    <div>
                      <h3
                        id="personal-school-projects-heading"
                        className="text-xl font-semibold tracking-[-0.02em] text-text-primary"
                      >
                        Personal &amp; School Projects
                      </h3>
                      <p className="mt-1 text-sm text-text-secondary">
                        Full-stack web &amp; mobile apps, community prototypes,
                        system utilities, and UM Digos academic builds.
                      </p>
                    </div>
                    <span className="font-mono text-xs font-medium text-text-muted">
                      {personalSchoolProjects.length}{' '}
                      {personalSchoolProjects.length === 1
                        ? 'Project'
                        : 'Projects'}
                    </span>
                  </div>

                  <div
                    className={`grid grid-cols-1 gap-5 ${
                      personalSchoolProjects.length === 3
                        ? 'md:grid-cols-2 lg:grid-cols-3'
                        : 'md:grid-cols-2'
                    }`}
                  >
                    <AnimatePresence mode="popLayout">
                      {personalSchoolProjects.map((project, index) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          index={index}
                          previewMode={previewMode}
                          onSelect={onSelectProject}
                          horizontal={personalSchoolProjects.length === 1}
                          className={
                            personalSchoolProjects.length === 1
                              ? 'md:col-span-2'
                              : ''
                          }
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              )}
            </div>
          )}
        </ScrollBand>
      </div>
    </section>
  );
}
