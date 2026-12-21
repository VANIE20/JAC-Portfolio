import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Check, Copy, Mail } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import {
  DURATIONS,
  EASE_CRISP,
  heroContainerVariants,
  heroItemVariants,
} from '../../lib/motion';
import { TierBadge } from '../ui/TierBadge';
import { ProfilePortrait } from '../ui/ProfilePortrait';

interface HeroSectionProps {
  previewMode: boolean;
  copyStatus: 'idle' | 'copied' | 'error';
  onCopyEmail: () => void;
}

export function HeroSection({
  previewMode,
  copyStatus,
  onCopyEmail,
}: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="scroll-mt-20 border-b border-border-subtle pt-12 pb-20 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <motion.div
          variants={heroContainerVariants}
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          animate="visible"
          className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12"
        >
          <div className="space-y-6 md:col-span-7">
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
            </motion.div>

            <motion.h1
              id="hero-heading"
              variants={heroItemVariants}
              className="text-[2.25rem] font-bold leading-[1.08] tracking-[-0.03em] text-text-primary sm:text-[2.75rem] lg:text-[3.5rem]"
            >
              {PORTFOLIO.profile.headline}
            </motion.h1>

            <motion.p
              variants={heroItemVariants}
              className="max-w-[56ch] text-base leading-[1.65] text-text-secondary lg:text-[1.0625rem]"
            >
              {PORTFOLIO.profile.subheadline}
            </motion.p>

            <motion.div
              variants={heroItemVariants}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-tier-flagship-bg px-5 py-2.5 text-sm font-semibold text-tier-flagship-ink transition-colors hover:bg-tier-flagship-hover"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contacts"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border-subtle bg-surface px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-border-hover"
              >
                <Mail className="h-4 w-4 text-text-muted" aria-hidden="true" />
                <span>Get in Touch</span>
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:bg-subtle hover:text-text-primary"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copyStatus === 'copied' ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: DURATIONS.micro,
                        ease: EASE_CRISP,
                      }}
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
                      transition={{
                        duration: DURATIONS.micro,
                        ease: EASE_CRISP,
                      }}
                      className="inline-flex items-center gap-2"
                    >
                      <Copy className="h-4 w-4 text-text-muted" aria-hidden="true" />
                      <span>Copy Email</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>

            <div className="sr-only" aria-live="polite">
              {copyStatus === 'copied'
                ? 'Email address copied to clipboard.'
                : copyStatus === 'error'
                  ? 'Clipboard blocked. Copy the email manually from the contacts section.'
                  : ''}
            </div>

            {copyStatus === 'error' && (
              <p className="rounded-lg border border-tier-error-border/40 bg-tier-error-tint px-3 py-1.5 font-mono text-[13px] text-tier-error-ink">
                Clipboard blocked — copy manually: {PORTFOLIO.profile.email}
              </p>
            )}

            <motion.dl
              variants={heroItemVariants}
              className="mt-8 grid grid-cols-3 gap-4 border-t border-border-subtle pt-6"
            >
              {PORTFOLIO.profile.factStrip.map((fact) => (
                <div key={fact.label} className="space-y-1">
                  <dt className="font-mono text-[12px] uppercase tracking-[0.04em] text-text-muted">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-semibold text-text-primary sm:text-[0.9375rem]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div variants={heroItemVariants} className="md:col-span-5">
            <ProfilePortrait previewMode={previewMode} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
