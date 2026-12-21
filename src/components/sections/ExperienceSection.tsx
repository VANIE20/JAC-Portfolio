import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowDownRight,
  Award,
  Images,
  MapPin,
  Trophy,
} from 'lucide-react';
import { PORTFOLIO, type AchievementItem } from '../../data/portfolio';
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
import { ScrollBand, ScrollCardReveal } from '../ui/ScrollMotion';

interface ExperienceSectionProps {
  previewMode: boolean;
  onSelectAchievement?: (
    achievement: AchievementItem,
    photoIndex: number,
    trigger: HTMLElement | null,
  ) => void;
}

export function ExperienceSection({
  previewMode,
  onSelectAchievement,
}: ExperienceSectionProps) {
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
              Enterprise work immersion, hands-on technical support, and
              verified competition honors—toggle Preview Mode anytime for the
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
            <div className="space-y-14 lg:space-y-16">
              {/* Band 1: Full-width Experience Timeline (no sidebar height mismatch) */}
              {visibleExperience.length === 0 ? (
                <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-border-subtle bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
                  <div className="space-y-1.5">
                    <p className="font-display text-lg font-semibold text-text-primary">
                      Experience entries updating for this UM Digos term
                    </p>
                    <p className="max-w-[56ch] text-sm leading-[1.6] text-text-secondary">
                      Internship and campus experience logs are being updated.
                      Explore shipped engineering work in Projects or inspect
                      verified honors below.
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
                <div ref={timelineRef} className="relative">
                  {visibleExperience.length > 1 && (
                    <>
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
                    </>
                  )}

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

                                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                                  <h3 className="text-lg font-semibold tracking-[-0.015em] text-text-primary">
                                    {item.role}
                                  </h3>
                                  {item.badge && (
                                    <span className="inline-flex items-center gap-1.5 rounded-md border border-tier-featured-border/40 bg-tier-featured-tint px-2.5 py-0.5 font-mono text-[11px] font-semibold text-tier-featured-tint-ink">
                                      <Award
                                        className="h-3.5 w-3.5 shrink-0"
                                        aria-hidden="true"
                                      />
                                      <span>{item.badge}</span>
                                    </span>
                                  )}
                                </div>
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

                            {item.gallery && item.gallery.length > 0 && (
                              <div className="mt-5 flex flex-col gap-3 border-t border-border-subtle pt-4 sm:flex-row sm:items-end sm:justify-between">
                                <div className="grid w-full max-w-xl grid-cols-5 gap-2">
                                  {item.gallery.map((photo, photoIdx) => (
                                    <button
                                      key={photo.src}
                                      type="button"
                                      onClick={(event) =>
                                        onSelectAchievement?.(
                                          {
                                            id: item.id,
                                            title: item.role,
                                            issuer: item.organization,
                                            year: item.period,
                                            date: item.period,
                                            venue: item.location,
                                            badge: item.badge ?? item.period,
                                            detail: '',
                                            bullets: item.bullets,
                                            gallery: item.gallery,
                                            isPlaceholder: item.isPlaceholder,
                                          },
                                          photoIdx,
                                          event.currentTarget,
                                        )
                                      }
                                      aria-label={`Inspect ${item.role} photo ${photoIdx + 1}: ${photo.caption}`}
                                      className="aspect-[4/3] overflow-hidden rounded-lg border border-border-subtle bg-canvas transition-all hover:border-tier-flagship-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tier-flagship-bg"
                                    >
                                      <img
                                        src={photo.src}
                                        alt=""
                                        aria-hidden="true"
                                        loading="lazy"
                                        decoding="async"
                                        className="h-full w-full object-cover object-center"
                                      />
                                    </button>
                                  ))}
                                </div>

                                <button
                                  type="button"
                                  onClick={(event) =>
                                    onSelectAchievement?.(
                                      {
                                        id: item.id,
                                        title: item.role,
                                        issuer: item.organization,
                                        year: item.period,
                                        date: item.period,
                                        venue: item.location,
                                        badge: item.badge ?? item.period,
                                        detail: '',
                                        bullets: item.bullets,
                                        gallery: item.gallery,
                                        isPlaceholder: item.isPlaceholder,
                                      },
                                      0,
                                      event.currentTarget,
                                    )
                                  }
                                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-border-subtle bg-canvas px-3 py-1.5 text-xs font-semibold text-text-primary transition-colors hover:border-tier-flagship-bg hover:text-tier-flagship-text"
                                >
                                  <Images className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>View OJT Photos ({item.gallery.length})</span>
                                </button>
                              </div>
                            )}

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
              )}

              {/* Band 2: Full-width Equal-Height Achievements & Honors Grid */}
              {visibleAchievements.length > 0 && (
                <div
                  aria-label="Achievements and honors"
                  className="border-t border-border-subtle pt-12 lg:pt-14"
                >
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-tier-featured-border/40 bg-tier-featured-tint text-tier-featured-tint-ink">
                        <Trophy className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-xl font-semibold tracking-[-0.02em] text-text-primary">
                          Achievements &amp; Honors
                        </h3>
                        <p className="text-sm text-text-secondary">
                          Verified competition wins, immersion distinctions, and
                          recognition awards.
                        </p>
                      </div>
                    </div>

                    <span className="rounded-lg border border-tier-featured-border/40 bg-tier-featured-tint px-3 py-1 font-mono text-xs font-semibold text-tier-featured-tint-ink">
                      {visibleAchievements.length}{' '}
                      {visibleAchievements.length === 1 ? 'Honor' : 'Honors'}
                    </span>
                  </div>

                  <motion.ul
                    variants={scrollStaggerContainerVariants}
                    initial={shouldReduceMotion ? 'visible' : 'hidden'}
                    whileInView="visible"
                    viewport={SCROLL_VIEWPORT}
                    className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
                  >
                    {visibleAchievements.map((achievement, index) => {
                      const hasGallery = Boolean(
                        achievement.gallery && achievement.gallery.length > 0,
                      );
                      return (
                        <motion.li
                          key={achievement.id}
                          variants={scrollStaggerItemVariants}
                          className="h-full"
                        >
                          <ScrollCardReveal index={index} className="h-full">
                            <article
                              className={`group flex h-full flex-col justify-between rounded-2xl border bg-surface p-5 transition-colors hover:border-border-hover ${
                                achievement.isPlaceholder
                                  ? 'border-dashed border-tier-placeholder-border'
                                  : 'border-border-subtle shadow-card'
                              }`}
                            >
                              <div>
                                {hasGallery ? (
                                  <button
                                    type="button"
                                    onClick={(event) =>
                                      onSelectAchievement?.(
                                        achievement,
                                        0,
                                        event.currentTarget,
                                      )
                                    }
                                    aria-label={`Open ${achievement.title} photo gallery (${achievement.gallery?.length ?? 0} photos)`}
                                    className="relative block w-full text-left focus-visible:rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tier-flagship-bg"
                                  >
                                    <AchievementVisualBanner
                                      id={achievement.id}
                                      title={achievement.title}
                                      imageUrl={achievement.imageUrl}
                                      imagePosition={achievement.imagePosition}
                                    />
                                  </button>
                                ) : (
                                  <AchievementVisualBanner
                                    id={achievement.id}
                                    title={achievement.title}
                                    imageUrl={achievement.imageUrl}
                                    imagePosition={achievement.imagePosition}
                                  />
                                )}

                                {hasGallery &&
                                  achievement.gallery &&
                                  achievement.gallery.length > 1 && (
                                    <div
                                      className={`mb-3 grid gap-1.5 ${
                                        achievement.gallery.length === 2
                                          ? 'grid-cols-2'
                                          : achievement.gallery.length === 3
                                            ? 'grid-cols-3'
                                            : achievement.gallery.length === 4
                                              ? 'grid-cols-4'
                                              : 'grid-cols-5'
                                      }`}
                                    >
                                      {achievement.gallery.map((photo, photoIdx) => (
                                        <button
                                          key={photo.src}
                                          type="button"
                                          onClick={(event) =>
                                            onSelectAchievement?.(
                                              achievement,
                                              photoIdx,
                                              event.currentTarget,
                                            )
                                          }
                                          aria-label={`Inspect photo ${photoIdx + 1}: ${photo.caption}`}
                                          className="h-14 overflow-hidden rounded-md border border-border-subtle bg-canvas transition-all hover:border-tier-flagship-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tier-flagship-bg"
                                        >
                                          <img
                                            src={photo.src}
                                            alt=""
                                            aria-hidden="true"
                                            loading="lazy"
                                            decoding="async"
                                            className={`h-full w-full object-cover ${
                                              achievement.imagePosition === 'top'
                                                ? 'object-top'
                                                : 'object-center'
                                            }`}
                                          />
                                        </button>
                                      ))}
                                    </div>
                                  )}

                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="inline-flex items-center gap-1.5 rounded-md border border-tier-featured-border/40 bg-tier-featured-tint px-2 py-0.5 text-tier-featured-tint-ink">
                                    <Award
                                      className="h-3.5 w-3.5 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span className="font-mono text-[11px] font-semibold">
                                      {achievement.badge ?? achievement.year}
                                    </span>
                                  </div>
                                  {achievement.isPlaceholder ? (
                                    <PlaceholderHint
                                      text="Draft"
                                      previewMode={previewMode}
                                    />
                                  ) : (
                                    achievement.date && (
                                      <span className="font-mono text-[11px] text-text-muted">
                                        {achievement.date}
                                      </span>
                                    )
                                  )}
                                </div>

                                <h4 className="mt-2.5 font-display text-base font-semibold leading-[1.3] text-text-primary">
                                  {achievement.title}
                                </h4>
                                <p className="mt-1 text-xs font-medium text-tier-flagship-text">
                                  {achievement.issuer}
                                </p>
                                {achievement.venue && (
                                  <p className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-text-muted">
                                    <MapPin
                                      className="h-3 w-3 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span>{achievement.venue}</span>
                                  </p>
                                )}

                                <p className="mt-2.5 text-sm leading-[1.6] text-text-secondary">
                                  {achievement.detail}
                                </p>

                                {achievement.awards &&
                                  achievement.awards.length > 0 && (
                                    <ul
                                      className="mt-3 flex flex-wrap gap-1.5"
                                      aria-label={`${achievement.title} individual awards`}
                                    >
                                      {achievement.awards.map((awardLabel) => (
                                        <li
                                          key={awardLabel}
                                          className="inline-flex items-center rounded-md border border-border-subtle bg-canvas px-2 py-0.5 font-mono text-[11px] font-medium text-text-secondary"
                                        >
                                          {awardLabel}
                                        </li>
                                      ))}
                                    </ul>
                                  )}

                                {(achievement.team || achievement.coach) && (
                                  <div className="mt-3 space-y-1 border-t border-border-subtle pt-3 text-xs text-text-muted">
                                    {achievement.team && (
                                      <p>
                                        <span className="font-semibold text-text-secondary">
                                          Team:
                                        </span>{' '}
                                        {achievement.team.join(', ')}
                                      </p>
                                    )}
                                    {achievement.coach && (
                                      <p>
                                        <span className="font-semibold text-text-secondary">
                                          Coach:
                                        </span>{' '}
                                        {achievement.coach}
                                      </p>
                                    )}
                                  </div>
                                )}
                              </div>

                              {hasGallery && (
                                <div className="mt-4 border-t border-border-subtle pt-3.5">
                                  <button
                                    type="button"
                                    onClick={(event) =>
                                      onSelectAchievement?.(
                                        achievement,
                                        0,
                                        event.currentTarget,
                                      )
                                    }
                                    className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border border-border-subtle bg-canvas px-3 py-1.5 text-xs font-semibold text-text-primary transition-colors hover:border-tier-flagship-bg hover:text-tier-flagship-text"
                                  >
                                    <Images
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                    <span>
                                      {(achievement.gallery?.length ?? 0) > 1
                                        ? `Open Photo Gallery (${achievement.gallery?.length})`
                                        : 'Inspect Full Photo'}
                                    </span>
                                  </button>
                                </div>
                              )}
                            </article>
                          </ScrollCardReveal>
                        </motion.li>
                      );
                    })}
                  </motion.ul>
                </div>
              )}
            </div>
          )}
        </ScrollBand>
      </div>
    </section>
  );
}
