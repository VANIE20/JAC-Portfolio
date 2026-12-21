import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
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
import { TechIcon } from '../ui/TechIcon';
import { ScrollBand } from '../ui/ScrollMotion';

interface AboutSectionProps {
  previewMode: boolean;
}

export function AboutSection({ previewMode: _previewMode }: AboutSectionProps) {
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
      className="scroll-mt-20 overflow-x-clip border-b border-border-subtle py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <ScrollBand travel={28}>
          <div className="mb-8 lg:mb-10">
            <p className="font-mono text-[13px] font-medium uppercase tracking-[0.10em] text-tier-flagship-text">
              About Me
            </p>
            <h2
              id="about-heading"
              className="mt-2 max-w-[26ch] text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.025em] text-text-primary lg:text-[2.125rem]"
            >
              Building practical web, mobile, and networked systems.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
            <motion.article
              variants={scrollSlideLeftVariants}
              initial={shouldReduceMotion ? 'visible' : 'hidden'}
              whileInView="visible"
              viewport={SCROLL_VIEWPORT}
              className="rounded-2xl border border-border-subtle bg-surface/70 p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border-subtle pb-4">
                <h3 className="text-lg font-semibold tracking-[-0.015em] text-text-primary sm:text-xl">
                  Who I Am
                </h3>
                <span className="font-mono text-xs font-medium text-tier-flagship-text">
                  01
                </span>
              </div>
              <p className="mt-4 text-justify text-base leading-[1.72] hyphens-auto text-text-secondary lg:text-[1.03125rem]">
                {PORTFOLIO.about.whoIAm}
              </p>
            </motion.article>

            <motion.article
              variants={scrollSlideRightVariants}
              initial={shouldReduceMotion ? 'visible' : 'hidden'}
              whileInView="visible"
              viewport={SCROLL_VIEWPORT}
              className="rounded-2xl border border-border-subtle bg-surface/70 p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border-subtle pb-4">
                <h3 className="text-lg font-semibold tracking-[-0.015em] text-text-primary sm:text-xl">
                  My Approach
                </h3>
                <span className="font-mono text-xs font-medium text-tier-live-dot">
                  02
                </span>
              </div>
              <p className="mt-4 text-justify text-base leading-[1.72] hyphens-auto text-text-secondary lg:text-[1.03125rem]">
                {PORTFOLIO.about.approach}
              </p>
            </motion.article>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-y border-border-subtle py-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <div className="max-w-[30ch] shrink-0 space-y-0.5">
              <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-text-muted">
                Focus Pillars
              </p>
              <p className="text-sm text-text-secondary">
                Core areas across software and networking.
              </p>
            </div>
            <ul
              aria-label="Core engineering focus pillars"
              className="flex flex-wrap gap-2 lg:justify-end"
            >
              {PORTFOLIO.about.focusPillars.map((pillar, idx) => (
                <li
                  key={pillar}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-border-subtle bg-surface px-3 py-2 text-sm font-medium text-text-primary transition-colors hover:border-tier-flagship-border"
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      idx === 0
                        ? 'bg-tier-flagship-text'
                        : idx === 1
                          ? 'bg-tier-live-dot'
                          : idx === 2
                            ? 'bg-tier-featured-tint-ink'
                            : 'bg-text-muted'
                    }`}
                  />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 space-y-6">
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
