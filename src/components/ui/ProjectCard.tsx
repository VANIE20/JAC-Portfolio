import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Images, MapPin } from 'lucide-react';
import { resolveTechIconKey, type ProjectItem } from '../../data/portfolio';
import { cardVariants } from '../../lib/motion';
import { TierBadge } from './TierBadge';
import { PlaceholderHint } from './PlaceholderHint';
import { TechIcon } from './TechIcon';
import { ProjectVisualCover } from './VisualArtwork';

interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
  previewMode: boolean;
  onSelect: (
    project: ProjectItem,
    trigger: HTMLElement | null,
    photoIndex?: number,
  ) => void;
  horizontal?: boolean;
  className?: string;
}

export function ProjectCard({
  project,
  index = 0,
  previewMode,
  onSelect,
  horizontal = false,
  className = '',
}: ProjectCardProps) {
  const isPlaceholder = Boolean(project.isPlaceholder);
  const isFlagship = project.tier === 'flagship';
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 96%', 'start 56%'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    mass: 0.4,
  });
  const startY = 22 + (index % 2) * 10;
  const scrollY = useTransform(smoothScroll, [0, 1], [startY, 0]);
  const scrollScale = useTransform(smoothScroll, [0, 1], [0.975, 1]);

  return (
    <motion.article
      ref={cardRef}
      layout="position"
      variants={cardVariants}
      initial={shouldReduceMotion ? 'visible' : 'hidden'}
      animate="visible"
      exit="exit"
      style={
        shouldReduceMotion ? undefined : { y: scrollY, scale: scrollScale }
      }
      className={`group relative overflow-hidden rounded-2xl border bg-surface shadow-card transition-colors duration-150 will-change-transform ${
        horizontal
          ? 'grid grid-cols-1 md:grid-cols-12'
          : 'flex h-full flex-col justify-between'
      } ${
        isPlaceholder
          ? 'border-dashed border-tier-placeholder-border'
          : isFlagship
            ? 'border-tier-flagship-border/70 hover:border-tier-flagship-bg/60'
            : 'border-border-subtle hover:border-border-hover'
      } ${className}`}
    >
      {/* Crisp top Cobalt accent bar for Flagship project only */}
      {isFlagship && !horizontal && (
        <div aria-hidden="true" className="h-1 w-full bg-tier-flagship-bg" />
      )}

      {/* Bespoke Studio Visual Cover & Project Brand Logo */}
      <div className={horizontal ? 'md:col-span-5' : undefined}>
        <ProjectVisualCover
          projectId={project.id}
          title={project.title}
          coverImage={project.coverImage}
          coverFit={project.coverFit}
          coverBg={project.coverBg}
          logoUrl={project.logoUrl}
          isFlagship={isFlagship}
          isPlaceholder={isPlaceholder}
          previewMode={previewMode}
          horizontal={horizontal}
        />
      </div>

      <div
        className={`flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6 ${
          horizontal ? 'md:col-span-7' : ''
        }`}
      >
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <TierBadge
                tier={project.tier}
                label={project.tier === 'live' ? 'Live' : undefined}
              />
              <span className="font-mono text-[12px] text-text-muted">
                {project.category}
              </span>
            </div>
            <span className="font-mono text-[13px] text-text-muted">
              {project.year}
            </span>
          </div>

          <div>
            <h3 className="text-[1.125rem] font-semibold tracking-[-0.015em] text-text-primary sm:text-[1.25rem]">
              <button
                type="button"
                onClick={(event) => onSelect(project, event.currentTarget)}
                className="cursor-pointer text-left after:absolute after:inset-0 after:z-[1] after:content-[''] focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-tier-flagship-bg"
              >
                {project.title}
              </button>
            </h3>
            <p className="mt-1 text-[0.9375rem] font-medium text-text-secondary">
              {project.tagline}
            </p>
            {project.deployedAt && (
              <p className="mt-2 inline-flex flex-wrap items-center gap-1.5 rounded-md border border-tier-live-border/40 bg-tier-live-tint px-2.5 py-0.5 font-mono text-[11px] font-semibold text-tier-live-tint-ink">
                <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>
                  Deployed at {project.deployedAt}
                  {project.deployedDate ? ` · ${project.deployedDate}` : ''}
                </span>
              </p>
            )}
          </div>

          <p className="max-w-[65ch] text-justify text-[0.9375rem] leading-[1.65] hyphens-auto text-text-secondary">
            {project.summary}
          </p>

          {project.gallery && project.gallery.length > 0 && (
            <div className="space-y-2 pt-0.5">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-text-muted">
                <Images className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {project.galleryLabel ?? 'Deployment Photos'} (
                  {project.gallery.length})
                </span>
              </p>
              <div className="grid grid-cols-4 gap-2">
                {project.gallery.slice(0, 4).map((photo, photoIdx) => {
                  const extraCount =
                    photoIdx === 3 && project.gallery
                      ? project.gallery.length - 4
                      : 0;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        onSelect(project, event.currentTarget, photoIdx + 1);
                      }}
                      aria-label={`View ${project.title} photo ${photoIdx + 1}: ${photo.caption}`}
                      className="group/thumb relative z-10 h-14 cursor-pointer overflow-hidden rounded-lg border border-border-subtle bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tier-flagship-bg"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/thumb:scale-105 motion-reduce:transition-none"
                      />
                      {extraCount > 0 && (
                        <span className="absolute inset-0 flex items-center justify-center bg-black/55 font-mono text-xs font-semibold text-white backdrop-blur-[1px]">
                          +{extraCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {project.placeholderHint && (
            <PlaceholderHint
              text={project.placeholderHint}
              previewMode={previewMode}
            />
          )}
        </div>

        <div className="space-y-4">
          {project.languages && project.languages.length > 0 ? (
            <div
              className="space-y-2.5"
              aria-label={`${project.title} languages breakdown`}
            >
              <div
                className="flex h-2 w-full overflow-hidden rounded-full bg-subtle"
                role="img"
                aria-label={project.languages
                  .map((lang) => `${lang.name} ${lang.percentage}%`)
                  .join(', ')}
              >
                {project.languages.map((lang, langIdx) => (
                  <span
                    key={lang.name}
                    title={`${lang.name} ${lang.percentage}%`}
                    style={{
                      width: `${lang.percentage}%`,
                      minWidth: lang.percentage > 0 ? '4px' : undefined,
                      backgroundColor: lang.color,
                    }}
                    className={
                      langIdx > 0 ? 'border-l border-surface' : undefined
                    }
                  />
                ))}
              </div>
              <ul className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
                {project.languages.map((lang) => (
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
          ) : (
            <ul
              className="flex flex-wrap gap-2"
              aria-label={`${project.title} technology stack`}
            >
              {project.stack.map((tech) => {
                const iconKey = resolveTechIconKey(tech);
                return (
                  <li
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-canvas px-2.5 py-1 font-mono text-[12px] font-medium text-text-secondary"
                  >
                    {iconKey && (
                      <TechIcon name={iconKey} className="h-3.5 w-3.5" />
                    )}
                    <span>{tech}</span>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="flex items-center justify-between gap-3 border-t border-border-subtle pt-4">
            <span className="min-w-0 truncate font-mono text-[12px] text-text-muted">
              {project.role}
            </span>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onSelect(project, event.currentTarget);
              }}
              className="relative z-10 inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-md px-1 py-0.5 text-sm font-semibold text-tier-flagship-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tier-flagship-bg motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-reduce:transition-none"
            >
              <span>Open Case Study</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
