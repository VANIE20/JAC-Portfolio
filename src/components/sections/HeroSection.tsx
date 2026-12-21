import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Check, Copy } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import {
  DURATIONS,
  EASE_CRISP,
  heroContainerVariants,
  heroItemVariants,
} from '../../lib/motion';
import { TierBadge } from '../ui/TierBadge';
import { PlaceholderHint } from '../ui/PlaceholderHint';

interface HeroSectionProps {
  previewMode: boolean;
  copyStatus: 'idle' | 'copied' | 'error';
  onCopyEmail: () => void;
  onOpenPalette: () => void;
}

export function HeroSection({
  previewMode,
  copyStatus,
  onCopyEmail,
  onOpenPalette,
}: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-border-subtle py-14 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <motion.div
          variants={heroContainerVariants}
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          animate="visible"
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          <div className="space-y-6 lg:col-span-8">
            <motion.div
              variants={heroItemVariants}
              className="flex flex-wrap items-center gap-2.5"
            >
              {PORTFOLIO.profile.availability.active && (
                <TierBadge
                  tier="live"
                  label={PORTFOLIO.profile.availability.label}
                />
              )}
              <PlaceholderHint
                text="Editable in src/data/portfolio.ts"
                previewMode={previewMode}
              />
            </motion.div>

            <motion.h1
              id="hero-heading"
              variants={heroItemVariants}
              className="text-[clamp(2.375rem,5vw,4.25rem)] font-bold leading-[1.06] tracking-[-0.03em] text-text-primary"
            >
              {PORTFOLIO.profile.headline}
            </motion.h1>

            <motion.p
              variants={heroItemVariants}
              className="max-w-[58ch] text-base leading-[1.65] text-text-secondary"
            >
              {PORTFOLIO.profile.subheadline}
            </motion.p>

            <motion.div
              variants={heroItemVariants}
              className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="#work"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-tier-flagship-bg px-5 py-2.5 text-sm font-semibold text-tier-flagship-ink transition-opacity hover:opacity-90"
              >
                <span>Explore Selected Work</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-border-subtle bg-surface px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-border-strong"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copyStatus === 'copied' ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: DURATIONS.micro, ease: EASE_CRISP }}
                      className="inline-flex items-center gap-2 text-tier-live-tint-ink"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Copied!</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: DURATIONS.micro, ease: EASE_CRISP }}
                      className="inline-flex items-center gap-2"
                    >
                      <Copy className="h-4 w-4 text-text-muted" aria-hidden="true" />
                      <span>Copy Email</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <button
                type="button"
                onClick={onOpenPalette}
                className="hidden items-center gap-1.5 px-2 py-1 font-mono text-[13px] text-text-muted transition-colors hover:text-text-primary sm:inline-flex"
              >
                <span>Press</span>
                <kbd className="rounded border border-border-subtle bg-surface px-1.5 py-0.5 text-[12px] text-text-primary">
                  Ctrl+K
                </kbd>
              </button>
            </motion.div>

            <div className="sr-only" aria-live="polite">
              {copyStatus === 'copied'
                ? 'Email address copied to clipboard.'
                : copyStatus === 'error'
                  ? 'Clipboard blocked. Copy the email manually from the contact section.'
                  : ''}
            </div>

            {copyStatus === 'error' && (
              <p className="font-mono text-[13px] text-tier-error-ink">
                Clipboard blocked — copy manually: {PORTFOLIO.profile.email}
              </p>
            )}
          </div>

          <motion.aside
            variants={heroItemVariants}
            aria-label="Current status index"
            className="rounded-lg border border-border-subtle bg-surface p-5 lg:col-span-4"
          >
            <div className="mb-4 flex items-center justify-between border-b border-border-subtle pb-3">
              <span className="font-mono text-[12px] font-medium uppercase tracking-[0.05em] text-text-muted">
                Now / Index
              </span>
              <span className="font-mono text-[12px] text-text-muted">
                {PORTFOLIO.profile.handle}
              </span>
            </div>

            <dl className="grid grid-cols-2 gap-4 lg:grid-cols-1 lg:gap-3.5">
              {PORTFOLIO.profile.nowItems.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col justify-between gap-0.5 border-b border-border-subtle/70 pb-3 last:border-b-0 last:pb-0 lg:flex-row lg:items-baseline"
                >
                  <dt className="font-mono text-[12px] text-text-muted">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-medium text-text-primary lg:text-right">
                    {item.label === 'Shipped' && previewMode
                      ? '4 Shipped Projects'
                      : item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </motion.div>
      </div>
    </section>
  );
}
