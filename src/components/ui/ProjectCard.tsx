import type { MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../../data/portfolio';
import { cardVariants } from '../../lib/motion';
import { TierBadge } from './TierBadge';
import { PlaceholderHint } from './PlaceholderHint';

interface ProjectCardProps {
  project: ProjectItem;
  previewMode: boolean;
  onSelect: (project: ProjectItem, trigger: HTMLElement | null) => void;
  className?: string;
  featuredLayout?: boolean;
}

function handlePointerMove(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  event.currentTarget.style.setProperty('--mx', `${x}px`);
  event.currentTarget.style.setProperty('--my', `${y}px`);
}

function FlagshipBracketPreview({ project }: { project: ProjectItem }) {
  return (
    <div
      className="flex flex-col justify-between rounded-md border border-border-subtle bg-canvas p-4 sm:p-5"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between border-b border-border-subtle pb-3 font-mono text-[12px] text-text-muted">
        <span>RIVALRY // BRACKET ENGINE</span>
        <span>9 FORMATS · {project.year}</span>
      </div>

      <svg
        viewBox="0 0 360 176"
        className="my-4 h-auto w-full text-text-primary"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Round 1 Nodes */}
        <rect
          x="6"
          y="14"
          width="96"
          height="30"
          rx="4"
          className="fill-surface stroke-border-subtle"
          strokeWidth="1.2"
        />
        <text
          x="16"
          y="33"
          className="fill-text-primary font-mono text-[10px]"
        >
          01 UM DIGOS A
        </text>

        <rect
          x="6"
          y="54"
          width="96"
          height="30"
          rx="4"
          className="fill-surface stroke-border-subtle"
          strokeWidth="1.2"
        />
        <text
          x="16"
          y="73"
          className="fill-text-muted font-mono text-[10px]"
        >
          04 MATANAO V
        </text>

        <rect
          x="6"
          y="96"
          width="96"
          height="30"
          rx="4"
          className="fill-surface stroke-border-subtle"
          strokeWidth="1.2"
        />
        <text
          x="16"
          y="115"
          className="fill-text-primary font-mono text-[10px]"
        >
          02 BRGY MANGA
        </text>

        <rect
          x="6"
          y="136"
          width="96"
          height="30"
          rx="4"
          className="fill-surface stroke-border-subtle"
          strokeWidth="1.2"
        />
        <text
          x="16"
          y="155"
          className="fill-text-muted font-mono text-[10px]"
        >
          03 CAMPUS IX
        </text>

        {/* Connectors Round 1 -> Semi */}
        <path
          d="M102 29 H122 V49 H142 M102 69 H122 V49"
          className="stroke-border-subtle"
          strokeWidth="1.2"
        />
        <path
          d="M102 111 H122 V131 H142 M102 151 H122 V131"
          className="stroke-border-subtle"
          strokeWidth="1.2"
        />

        {/* Semifinal Nodes */}
        <rect
          x="142"
          y="34"
          width="92"
          height="30"
          rx="4"
          className="fill-surface stroke-border-strong"
          strokeWidth="1.2"
        />
        <text
          x="152"
          y="53"
          className="fill-text-primary font-mono text-[10px]"
        >
          UM DIGOS A
        </text>

        <rect
          x="142"
          y="116"
          width="92"
          height="30"
          rx="4"
          className="fill-surface stroke-border-subtle"
          strokeWidth="1.2"
        />
        <text
          x="152"
          y="135"
          className="fill-text-primary font-mono text-[10px]"
        >
          BRGY MANGA
        </text>

        {/* Connectors Semi -> Final */}
        <path
          d="M234 49 H252 V90 H268 M234 131 H252 V90"
          className="stroke-tier-flagship-bg"
          strokeWidth="1.4"
        />

        {/* Final Node */}
        <rect
          x="268"
          y="74"
          width="86"
          height="32"
          rx="4"
          className="fill-tier-flagship-tint stroke-tier-flagship-bg"
          strokeWidth="1.4"
        />
        <text
          x="278"
          y="94"
          className="fill-tier-flagship-tint-ink font-mono text-[10px]"
        >
          GRAND FINAL
        </text>
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3 font-mono text-[12px] text-text-muted">
        <span>{project.role}</span>
        <span>Versioned Local Persistence</span>
      </div>
    </div>
  );
}

export function ProjectCard({
  project,
  previewMode,
  onSelect,
  className = '',
  featuredLayout = false,
}: ProjectCardProps) {
  const isPlaceholder = Boolean(project.isPlaceholder);

  return (
    <motion.article
      layout="position"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onMouseMove={handlePointerMove}
      className={`spotlight-card group relative flex flex-col justify-between rounded-lg border bg-surface p-6 transition-colors duration-150 ${
        isPlaceholder
          ? 'border-dashed border-tier-placeholder-border'
          : 'border-border-subtle hover:border-border-strong/40'
      } ${className}`}
    >
      <div
        className={
          featuredLayout
            ? 'grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch'
            : 'flex h-full flex-col justify-between gap-5'
        }
      >
        <div
          className={
            featuredLayout
              ? 'flex flex-col justify-between gap-5 lg:col-span-7'
              : 'flex flex-col gap-4'
          }
        >
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <TierBadge tier={project.tier} />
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
                  className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-tier-flagship-bg"
                >
                  {project.title}
                </button>
              </h3>
              <p className="mt-1 text-[0.9375rem] font-medium text-text-secondary">
                {project.tagline}
              </p>
            </div>

            <p className="max-w-[65ch] text-[0.9375rem] leading-[1.6] text-text-secondary">
              {project.summary}
            </p>

            {project.placeholderHint && (
              <PlaceholderHint
                text={project.placeholderHint}
                previewMode={previewMode}
              />
            )}
          </div>

          <div className="space-y-4">
            <ul
              className="flex flex-wrap gap-1.5"
              aria-label={`${project.title} technology stack`}
            >
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md bg-subtle px-2.5 py-1 font-mono text-[12px] font-medium text-text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between border-t border-border-subtle pt-4">
              <span className="font-mono text-[12px] text-text-muted">
                {project.role}
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-text-primary transition-transform duration-150 group-hover:translate-x-0.5">
                <span>Read Case Study</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>

        {featuredLayout && (
          <div className="lg:col-span-5">
            <FlagshipBracketPreview project={project} />
          </div>
        )}
      </div>
    </motion.article>
  );
}
