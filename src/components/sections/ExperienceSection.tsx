import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowDownRight, Award, Trophy } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import {
  SCROLL_VIEWPORT,
  scrollStaggerContainerVariants,
  scrollStaggerItemVariants,
} from '../../lib/motion';
import { PlaceholderHint } from '../ui/PlaceholderHint';
import {
  AchievementVisualBanner,
  OrganizationLogo,
} from '../ui/VisualArtwork';
import {
  ScrollBand,
  ScrollCardReveal,
  ScrollDepthColumn,
} from '../ui/ScrollMotion';

interface ExperienceSectionProps {
  previewMode: boolean;
}

export function ExperienceSection({ previewMode }: ExperienceSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const visibleExperience = previewMode
    ? PORTFOLIO.experience.filter((item) => !item.isPlaceholder)
    : PORTFOLIO.experience;

  const visibleAchievements = previewMode
    ? PORTFOLIO.achievements.filter((item) => !item.isPlaceholder)
    : PORTFOLIO.achievements;

  const allHidden =
    visibleExperience.length === 0 && visibleAchievements.length === 0;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 overflow-x-clip border-b border-border-subtle py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <ScrollBand travel={26}>
          <div className="mb-10 lg:mb-12">
            <p className="font-mono text-[13px] font-medium uppercase tracking-[0.10em] text-tier-flagship-text">
              Experience &amp; Honors
            </p>
            <h2
              id="experience-heading"
              className="mt-2 text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.025em] text-text-primary lg:text-[2.125rem]"
            >
              Experience &amp; Achievements
            </h2>
            <p className="mt-2.5 max-w-[62ch] text-base text-text-secondary">
              Timeline slots for internships, campus roles, and academic
              recognition—toggle Preview Mode anytime to inspect the
              recruiter-ready view.
            </p>
          </div>

          {allHidden ? (
            <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-border-subtle bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="space-y-1.5">
                <p className="font-display text-lg font-semibold text-text-primary">
                  Updating for the current UM Digos term
                </p>
                <p className="max-w-[60ch] text-sm leading-[1.6] text-text-secondary">
                  Academic honors and internship experience entries are being
                  updated for the current UM Digos term. Explore shipped
                  engineering work in Projects below.
                </p>
              </div>
              <a
                href="#projects"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg bg-tier-flagship-bg px-4 py-2 text-sm font-semibold text-tier-flagship-ink transition-colors hover:bg-tier-flagship-hover"
              >
                <span>Jump to Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div ref={timelineRef} className="relative lg:col-span-8">
                {/* Base hairline track aligned dot-center to dot-center (x = 6px, starts at first dot y = 30px) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[30px] bottom-[30px] left-[5px] w-[2px] rounded-full bg-gradient-to-b from-border-subtle via-border-subtle to-transparent"
                />
                {/* Scroll-driven Cobalt progress fill */}
                <motion.span
                  aria-hidden="true"
                  style={
                    shouldReduceMotion
                      ? { scaleY: 1, originY: 0 }
                      : { scaleY: lineScaleY, originY: 0 }
                  }
                  className="pointer-events-none absolute top-[30px] bottom-[30px] left-[5px] w-[2px] rounded-full bg-gradient-to-b from-tier-flagship-bg via-tier-flagship-bg to-transparent"
                />

                <motion.ol
                  variants={scrollStaggerContainerVariants}
                  initial={shouldReduceMotion ? 'visible' : 'hidden'}
                  whileInView="visible"
                  viewport={SCROLL_VIEWPORT}
                  className="space-y-6 pl-7 sm:pl-9"
                >
                  {visibleExperience.map((item, index) => (
                    <motion.li
                      key={item.id}
                      variants={scrollStaggerItemVariants}
                      className="relative"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-[24px] -left-[28px] z-10 h-3 w-3 rounded-full ring-4 ring-canvas sm:-left-[36px] ${
                          index === 0
                            ? 'bg-tier-flagship-bg'
                            : 'border-2 border-tier-flagship-text/70 bg-canvas'
                        }`}
                      />
                      <ScrollCardReveal index={index}>
                        <article
                          className={`rounded-2xl border bg-surface p-6 shadow-card transition-colors hover:border-border-hover ${
                            item.isPlaceholder
                              ? 'border-dashed border-tier-placeholder-border'
                              : 'border-border-subtle'
                          }`}
                        >
                        <div className="flex items-start gap-4">
                          <OrganizationLogo
                            id={item.id}
                            organization={item.organization}
                            logoUrl={item.logoUrl}
                          />

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono text-[13px] font-medium text-text-muted">
                                {item.period}
                              </span>
                              <span className="font-mono text-[12px] text-text-muted">
                                {item.location}
                              </span>
                            </div>

                            <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.015em] text-text-primary">
                              {item.role}
                            </h3>
                            <p className="mt-0.5 text-sm font-medium text-tier-flagship-text">
                              {item.organization}
                            </p>
                          </div>
                        </div>

                        <ul className="mt-4 space-y-2 text-[0.9375rem] leading-[1.6] text-text-secondary">
                          {item.bullets.map((bullet) => (
                            <li key={bullet} className="flex gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-text-muted"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        {item.isPlaceholder && (
                          <div className="mt-4">
                            <PlaceholderHint
                              text={`Edit in src/data/portfolio.ts → id: "${item.id}"`}
                              previewMode={previewMode}
                            />
                          </div>
                        )}
                        </article>
                      </ScrollCardReveal>
                    </motion.li>
                  ))}
                </motion.ol>
              </div>

              <ScrollDepthColumn offset={24} className="lg:col-span-4">
                <aside
                  aria-label="Achievements and honors"
                  className="rounded-2xl border border-border-subtle bg-surface p-6"
                >
                <div className="mb-5 flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-tier-featured-border/40 bg-tier-featured-tint text-tier-featured-tint-ink">
                    <Trophy className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold tracking-[-0.015em] text-text-primary">
                    Achievements &amp; Honors
                  </h3>
                </div>

                <motion.ul
                  variants={scrollStaggerContainerVariants}
                  initial={shouldReduceMotion ? 'visible' : 'hidden'}
                  whileInView="visible"
                  viewport={SCROLL_VIEWPORT}
                  className="space-y-4"
                >
                  {visibleAchievements.map((achievement) => (
                    <motion.li
                      key={achievement.id}
                      variants={scrollStaggerItemVariants}
                      className={`rounded-xl border bg-canvas p-4 transition-colors hover:border-border-hover ${
                        achievement.isPlaceholder
                          ? 'border-dashed border-tier-placeholder-border'
                          : 'border-border-subtle'
                      }`}
                    >
                      <AchievementVisualBanner
                        id={achievement.id}
                        title={achievement.title}
                        imageUrl={achievement.imageUrl}
                      />

                      <div className="flex items-start justify-between gap-2">
                        <div className="inline-flex items-center gap-1.5 rounded-md border border-tier-featured-border/40 bg-tier-featured-tint px-2 py-0.5 text-tier-featured-tint-ink">
                          <Award
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="font-mono text-[12px] font-medium">
                            {achievement.year}
                          </span>
                        </div>
                        {achievement.isPlaceholder && (
                          <PlaceholderHint
                            text="Draft"
                            previewMode={previewMode}
                          />
                        )}
                      </div>
                      <h4 className="mt-2 font-display text-[0.9375rem] font-semibold text-text-primary">
                        {achievement.title}
                      </h4>
                      <p className="mt-0.5 text-xs font-medium text-text-muted">
                        {achievement.issuer}
                      </p>
                      <p className="mt-2 text-sm leading-[1.55] text-text-secondary">
                        {achievement.detail}
                      </p>
                    </motion.li>
                  ))}
                </motion.ul>
                </aside>
              </ScrollDepthColumn>
            </div>
          )}
        </ScrollBand>
      </div>
    </section>
  );
}
