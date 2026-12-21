import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import {
  PORTFOLIO,
  TECH_CATEGORIES,
  filterTechStack,
  type TechFilter,
  type TechStackItem,
} from '../../data/portfolio';
import {
  SCROLL_VIEWPORT,
  cardVariants,
  scrollSlideLeftVariants,
  scrollSlideRightVariants,
  scrollStaggerContainerVariants,
} from '../../lib/motion';
import { PlaceholderHint } from '../ui/PlaceholderHint';
import { TechIcon } from '../ui/TechIcon';
import { ScrollBand, ScrollDepthColumn } from '../ui/ScrollMotion';

interface AboutSectionProps {
  previewMode: boolean;
}

export function AboutSection({ previewMode }: AboutSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TechFilter>('All');
  const shouldReduceMotion = useReducedMotion();

  const visibleTech = useMemo(
    () => filterTechStack(PORTFOLIO.techStack, activeCategory),
    [activeCategory],
  );

  const useTwoRowLoop = visibleTech.length > 10;
  const [rowOneTech, rowTwoTech] = useMemo(() => {
    const splitIndex = Math.ceil(visibleTech.length / 2);
    return [visibleTech.slice(0, splitIndex), visibleTech.slice(splitIndex)];
  }, [visibleTech]);

  const renderTileInner = (tech: TechStackItem) => (
    <>
      <TechIcon name={tech.id} className="h-[22px] w-[22px] shrink-0" />
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-sm font-medium leading-tight text-text-primary">
          {tech.name}
        </span>
        {tech.primary && (
          <span className="mt-1 inline-flex w-fit items-center gap-1 rounded-md bg-tier-flagship-tint px-1.5 py-0.5 font-mono text-[10px] font-semibold leading-none text-tier-flagship-tint-ink">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-tier-flagship-text"
            />
            <span>Primary</span>
          </span>
        )}
      </div>
    </>
  );

  const getTileClass = (tech: TechStackItem, isLoopTile = false) =>
    `flex min-h-[54px] items-center gap-2.5 rounded-xl border px-3.5 py-2.5 transition-colors ${
      isLoopTile ? 'shrink-0 min-w-[168px]' : ''
    } ${
      tech.primary
        ? 'border-tier-flagship-border bg-tier-flagship-tint/40 hover:border-tier-flagship-bg/60'
        : 'border-border-subtle bg-surface hover:border-border-hover'
    }`;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 overflow-x-clip border-b border-border-subtle py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <ScrollBand travel={28}>
          <div className="mb-10 lg:mb-12">
            <p className="font-mono text-[13px] font-medium uppercase tracking-[0.10em] text-tier-flagship-text">
              About &amp; Technical Stack
            </p>
            <h2
              id="about-heading"
              className="mt-2 text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.025em] text-text-primary lg:text-[2.125rem]"
            >
              Engineering practical software from UM Digos.
            </h2>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <motion.div
              variants={scrollSlideLeftVariants}
              initial={shouldReduceMotion ? 'visible' : 'hidden'}
              whileInView="visible"
              viewport={SCROLL_VIEWPORT}
              className="space-y-4 text-base leading-[1.65] text-text-secondary lg:col-span-7 lg:text-[1.0625rem]"
            >
              {PORTFOLIO.about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-[65ch]">
                  {paragraph}
                </p>
              ))}
            </motion.div>

            <ScrollDepthColumn offset={22} className="lg:col-span-5">
              <motion.aside
                variants={scrollSlideRightVariants}
                initial={shouldReduceMotion ? 'visible' : 'hidden'}
                whileInView="visible"
                viewport={SCROLL_VIEWPORT}
                aria-label="Education and engineering focus"
                className="space-y-5 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-7"
              >
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-subtle text-text-primary">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.015em] text-text-primary">
                    {PORTFOLIO.profile.institution}
                  </h3>
                  <p className="text-sm font-medium text-text-secondary">
                    {PORTFOLIO.profile.yearLevel} · {PORTFOLIO.profile.location}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5 rounded-xl border border-border-subtle bg-canvas/80 p-3.5">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-text-muted">
                  Senior High School Graduate
                </p>
                <p className="text-sm font-semibold text-text-primary">
                  {PORTFOLIO.profile.highSchool}
                </p>
                <p className="font-mono text-[11px] text-text-muted">
                  With Honors · ICT / Computer Systems Servicing
                </p>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[12px] font-medium uppercase tracking-[0.04em] text-text-muted">
                  Focus Pillars
                </p>
                <ul className="flex flex-wrap gap-2">
                  {PORTFOLIO.about.focusPillars.map((pillar) => (
                    <li
                      key={pillar}
                      className="rounded-lg border border-border-subtle bg-subtle px-3 py-1 text-sm font-medium text-text-primary"
                    >
                      {pillar}
                    </li>
                  ))}
                </ul>
              </div>

              {(!PORTFOLIO.about.courseworkIsPlaceholder || !previewMode) && (
                <div
                  className={`space-y-2 rounded-xl border bg-canvas/80 p-4 ${
                    PORTFOLIO.about.courseworkIsPlaceholder
                      ? 'border-dashed border-tier-placeholder-border'
                      : 'border-border-subtle'
                  }`}
                >
                  {PORTFOLIO.about.courseworkIsPlaceholder && (
                    <PlaceholderHint
                      text="Editable coursework note"
                      previewMode={previewMode}
                    />
                  )}
                  <p className="text-sm leading-[1.6] text-text-secondary">
                    {PORTFOLIO.about.courseworkNote}
                  </p>
                </div>
              )}
              </motion.aside>
            </ScrollDepthColumn>
          </div>

          <div className="mt-14 space-y-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
              <div className="min-w-0 max-w-[46ch] space-y-1">
                <div className="flex items-baseline gap-2.5">
                  <h3 className="text-xl font-semibold tracking-[-0.015em] text-text-primary">
                    Tech Stack
                  </h3>
                  <span
                    aria-live="polite"
                    className="font-mono text-[13px] text-text-muted"
                  >
                    {String(visibleTech.length).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-sm leading-[1.6] text-text-secondary">
                  React-first frontend ecosystem backed by full-stack, mobile,
                  database, AI workflow, and QA tooling.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter tech stack by category"
                className="no-scrollbar -mx-1 flex shrink-0 items-center gap-1.5 overflow-x-auto px-1 py-1 sm:flex-wrap sm:overflow-visible"
              >
                {TECH_CATEGORIES.map((category) => {
                  const isSelected = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveCategory(category)}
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

            {useTwoRowLoop ? (
              <div
                aria-label={`${activeCategory} technologies in a 2-row looping showcase`}
                className="space-y-3"
              >
                {[
                  {
                    key: `${activeCategory}-row-1`,
                    items: rowOneTech,
                    directionClass: 'tech-marquee-left',
                    durationSeconds: Math.max(18, Math.round(rowOneTech.length * 2.3)),
                  },
                  {
                    key: `${activeCategory}-row-2`,
                    items: rowTwoTech,
                    directionClass: 'tech-marquee-right',
                    durationSeconds: Math.max(20, Math.round(rowTwoTech.length * 2.4)),
                  },
                ].map((row) => (
                  <div
                    key={row.key}
                    className="tech-marquee-viewport no-scrollbar py-0.5"
                  >
                    <div
                      style={
                        shouldReduceMotion
                          ? undefined
                          : { animationDuration: `${row.durationSeconds}s` }
                      }
                      className={`tech-marquee-track ${row.directionClass}`}
                    >
                      <div className="flex shrink-0 items-stretch gap-3 pr-3">
                        {row.items.map((tech) => (
                          <div
                            key={tech.id}
                            className={getTileClass(tech, true)}
                          >
                            {renderTileInner(tech)}
                          </div>
                        ))}
                      </div>
                      <div
                        aria-hidden="true"
                        className="tech-marquee-duplicate flex shrink-0 items-stretch gap-3 pr-3"
                      >
                        {row.items.map((tech) => (
                          <div
                            key={`${tech.id}-dup`}
                            className={getTileClass(tech, true)}
                          >
                            {renderTileInner(tech)}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <motion.div
                variants={scrollStaggerContainerVariants}
                initial={shouldReduceMotion ? 'visible' : 'hidden'}
                whileInView="visible"
                viewport={SCROLL_VIEWPORT}
                className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
              >
                <AnimatePresence mode="popLayout">
                  {visibleTech.map((tech) => (
                    <motion.div
                      key={tech.id}
                      layout="position"
                      variants={cardVariants}
                      exit="exit"
                      className={getTileClass(tech)}
                    >
                      {renderTileInner(tech)}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </ScrollBand>
      </div>
    </section>
  );
}
