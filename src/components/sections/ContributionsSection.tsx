import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  GitPullRequest,
  Users,
} from 'lucide-react';
import { PORTFOLIO, type ContributionItem } from '../../data/portfolio';
import { sectionRevealVariants } from '../../lib/motion';
import { PlaceholderHint } from '../ui/PlaceholderHint';

interface ContributionsSectionProps {
  previewMode: boolean;
}

function ContributionIcon({
  category,
}: {
  category: ContributionItem['category'];
}) {
  switch (category) {
    case 'Frontend':
      return <GitPullRequest className="h-4 w-4" aria-hidden="true" />;
    case 'Tooling':
      return <Code2 className="h-4 w-4" aria-hidden="true" />;
    case 'Docs':
      return <BookOpen className="h-4 w-4" aria-hidden="true" />;
    case 'Community':
      return <Users className="h-4 w-4" aria-hidden="true" />;
  }
}

export function ContributionsSection({
  previewMode,
}: ContributionsSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const visibleContributions = previewMode
    ? PORTFOLIO.contributions.filter((item) => !item.isPlaceholder)
    : PORTFOLIO.contributions;

  return (
    <section
      id="contributions"
      aria-labelledby="contributions-heading"
      className="scroll-mt-20 border-b border-border-subtle py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <motion.div
          variants={sectionRevealVariants}
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="mb-10 lg:mb-12">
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
              Ledger of open-source pull requests, starter tooling, technical
              documentation, and UM Digos developer community work.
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
              <ul className="divide-y divide-border-subtle">
                {visibleContributions.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col gap-4 p-6 transition-colors hover:bg-subtle/40 md:flex-row md:items-center md:justify-between"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-subtle text-text-primary">
                        <ContributionIcon category={item.category} />
                      </span>
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                          <h3 className="text-base font-semibold tracking-[-0.015em] text-text-primary sm:text-[1.0625rem]">
                            {item.title}
                          </h3>
                          <span className="font-mono text-[12px] text-text-muted">
                            {item.target}
                          </span>
                        </div>
                        <p className="max-w-[65ch] text-sm leading-[1.6] text-text-secondary">
                          {item.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pl-12 md:shrink-0 md:pl-0">
                      <span className="rounded-lg border border-border-subtle bg-subtle px-2.5 py-0.5 font-mono text-[12px] font-medium text-text-secondary">
                        {item.category}
                      </span>
                      <span className="font-mono text-[13px] text-text-muted">
                        {item.year}
                      </span>
                      {item.href && !item.isPlaceholder ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${item.title}`}
                          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-border-subtle bg-canvas px-2.5 text-xs font-semibold text-text-primary transition-colors hover:border-border-hover"
                        >
                          <span>View</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <PlaceholderHint
                          text="Draft"
                          previewMode={previewMode}
                        />
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
