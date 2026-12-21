import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Images, MapPin } from 'lucide-react';
import {
  PORTFOLIO,
  type AchievementItem,
  type ContributionItem,
} from '../../data/portfolio';
import {
  SCROLL_VIEWPORT,
  scrollStaggerContainerVariants,
  scrollStaggerItemVariants,
} from '../../lib/motion';
import { PlaceholderHint } from '../ui/PlaceholderHint';
import { ScrollBand } from '../ui/ScrollMotion';

interface ContributionsSectionProps {
  previewMode: boolean;
  onSelectContribution?: (
    showcase: AchievementItem,
    photoIndex?: number,
    trigger?: HTMLElement | null,
  ) => void;
}

function toGalleryShowcase(item: ContributionItem): AchievementItem {
  return {
    id: item.id,
    title: item.title,
    issuer: item.target,
    year: item.year,
    date: item.year,
    venue: item.venue,
    badge: `${item.category} · ${item.year}`,
    detail: item.summary,
    bullets: item.bullets,
    languages: item.languages,
    gallery: item.gallery,
    isPlaceholder: item.isPlaceholder,
  };
}

export function ContributionsSection({
  previewMode,
  onSelectContribution,
}: ContributionsSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const visibleContributions = previewMode
    ? PORTFOLIO.contributions.filter((item) => !item.isPlaceholder)
    : PORTFOLIO.contributions;

  return (
    <section
      id="contributions"
      aria-labelledby="contributions-heading"
      className="scroll-mt-20 overflow-x-clip border-b border-border-subtle py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <ScrollBand travel={28}>
          <div className="mb-8 lg:mb-10">
            <p className="font-mono text-[13px] font-medium uppercase tracking-[0.10em] text-tier-flagship-text">
              Open Source &amp; Community
            </p>
            <h2
              id="contributions-heading"
              className="mt-2 text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.025em] text-text-primary lg:text-[2.125rem]"
            >
              Contributions
            </h2>
            <p className="mt-2.5 max-w-[60ch] text-base text-text-secondary">
              Civic event software deployments, open-source pull requests,
              starter tooling, and local tech community work.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-card">
            {visibleContributions.length === 0 ? (
              <div className="p-6 sm:p-8">
                <p className="text-sm leading-[1.6] text-text-secondary">
                  Open-source and campus contribution logs are currently being
                  curated.
                </p>
              </div>
            ) : (
              <motion.ul
                variants={scrollStaggerContainerVariants}
                initial={shouldReduceMotion ? 'visible' : 'hidden'}
                whileInView="visible"
                viewport={SCROLL_VIEWPORT}
                className="divide-y divide-border-subtle"
              >
                {visibleContributions.map((item) => {
                  const hasGallery = Boolean(
                    item.gallery && item.gallery.length > 0,
                  );

                  return (
                    <motion.li
                      key={item.id}
                      variants={scrollStaggerItemVariants}
                      className="flex flex-col gap-4 p-6 transition-colors hover:bg-subtle/40 md:flex-row md:items-start md:justify-between"
                    >
                      <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                          <h3 className="text-base font-semibold tracking-[-0.015em] text-text-primary sm:text-[1.0625rem]">
                            {hasGallery ? (
                              <button
                                type="button"
                                onClick={(event) =>
                                  onSelectContribution?.(
                                    toGalleryShowcase(item),
                                    0,
                                    event.currentTarget,
                                  )
                                }
                                className="text-left transition-colors hover:text-tier-flagship-text focus-visible:outline-none focus-visible:underline"
                              >
                                {item.title}
                              </button>
                            ) : (
                              item.title
                            )}
                          </h3>
                          <span className="font-mono text-[12px] text-tier-flagship-text">
                            {item.target}
                          </span>
                        </div>
                        {item.venue && (
                          <p className="inline-flex items-center gap-1 font-mono text-[11px] text-text-muted">
                            <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                            <span>{item.venue}</span>
                          </p>
                        )}
                        <p className="max-w-[65ch] text-justify text-sm leading-[1.65] hyphens-auto text-text-secondary">
                          {item.summary}
                        </p>

                        {hasGallery && item.gallery && (
                          <div
                            className={`mt-3 grid gap-2 pt-1 ${
                              item.gallery.length >= 4
                                ? 'max-w-xl grid-cols-2 sm:grid-cols-5'
                                : 'max-w-md grid-cols-3'
                            }`}
                          >
                            {item.gallery.slice(0, 5).map((photo, photoIdx) => {
                              const extraCount =
                                photoIdx === 4 && item.gallery
                                  ? item.gallery.length - 5
                                  : 0;
                              return (
                                <button
                                  key={photo.src}
                                  type="button"
                                  onClick={(event) =>
                                    onSelectContribution?.(
                                      toGalleryShowcase(item),
                                      photoIdx,
                                      event.currentTarget,
                                    )
                                  }
                                  aria-label={`Inspect ${item.title} photo ${photoIdx + 1}: ${photo.caption}`}
                                  className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border-subtle bg-canvas transition-all hover:border-tier-flagship-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tier-flagship-bg"
                                >
                                  <img
                                    src={photo.src}
                                    alt=""
                                    aria-hidden="true"
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover object-center"
                                  />
                                  {extraCount > 0 && (
                                    <span className="absolute inset-0 flex items-center justify-center bg-black/55 font-mono text-xs font-semibold text-white backdrop-blur-[1px]">
                                      +{extraCount} more
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {item.languages && item.languages.length > 0 && (
                          <div
                            className="max-w-xl space-y-2 pt-2.5"
                            aria-label={`${item.title} languages breakdown`}
                          >
                            <div
                              className="flex h-2 w-full overflow-hidden rounded-full bg-subtle"
                              role="img"
                              aria-label={item.languages
                                .map((lang) => `${lang.name} ${lang.percentage}%`)
                                .join(', ')}
                            >
                              {item.languages.map((lang, langIdx) => (
                                <span
                                  key={lang.name}
                                  title={`${lang.name} ${lang.percentage}%`}
                                  style={{
                                    width: `${lang.percentage}%`,
                                    minWidth:
                                      lang.percentage > 0 ? '4px' : undefined,
                                    backgroundColor: lang.color,
                                  }}
                                  className={
                                    langIdx > 0
                                      ? 'border-l border-surface'
                                      : undefined
                                  }
                                />
                              ))}
                            </div>
                            <ul className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
                              {item.languages.map((lang) => (
                                <li
                                  key={lang.name}
                                  className="inline-flex items-center gap-1.5 text-[12px]"
                                >
                                  <span
                                    aria-hidden="true"
                                    style={{ backgroundColor: lang.color }}
                                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                                  />
                                  <span className="font-medium text-text-primary">
                                    {lang.name}
                                  </span>
                                  <span className="font-mono tabular-nums text-text-muted">
                                    {lang.percentage}%
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 md:shrink-0">
                        <span className="rounded-lg border border-border-subtle bg-subtle px-2.5 py-0.5 font-mono text-[12px] font-medium text-text-secondary">
                          {item.category}
                        </span>
                        <span className="font-mono text-[13px] text-text-muted">
                          {item.year}
                        </span>
                        {hasGallery && (
                          <button
                            type="button"
                            onClick={(event) =>
                              onSelectContribution?.(
                                toGalleryShowcase(item),
                                0,
                                event.currentTarget,
                              )
                            }
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-border-subtle bg-canvas px-3 text-xs font-semibold text-text-primary transition-colors hover:border-tier-flagship-bg hover:text-tier-flagship-text"
                          >
                            <Images className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>View Photos ({item.gallery?.length})</span>
                          </button>
                        )}
                        {item.href && !item.isPlaceholder && (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`View ${item.title} repository`}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-border-subtle bg-canvas px-2.5 text-xs font-semibold text-text-primary transition-colors hover:border-border-hover"
                          >
                            <span>Repo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                        {!hasGallery && (!item.href || item.isPlaceholder) && (
                          <PlaceholderHint
                            text="Draft"
                            previewMode={previewMode}
                          />
                        )}
                      </div>
                    </motion.li>
                  );
                })}
              </motion.ul>
            )}
          </div>
        </ScrollBand>
      </div>
    </section>
  );
}
