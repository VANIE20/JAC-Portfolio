import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import {
  DURATIONS,
  EASE_CRISP,
  heroContainerVariants,
  heroItemVariants,
} from '../../lib/motion';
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
  const hidePlaceholderEmail =
    previewMode && PORTFOLIO.profile.emailIsPlaceholder;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="scroll-mt-16 overflow-x-clip border-b border-border-subtle pt-10 pb-0 lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-end lg:pt-12"
    >
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <motion.div
          variants={heroContainerVariants}
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          animate="visible"
          className="grid grid-cols-1 items-end gap-10 md:grid-cols-12 md:gap-8 lg:gap-12"
        >
          <div className="space-y-6 pb-4 md:col-span-7 md:pb-14 lg:pb-20">
            {PORTFOLIO.profile.availability.active && (
              <motion.div variants={heroItemVariants}>
                <span className="inline-flex items-center gap-2 font-mono text-[12px] text-text-muted">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-tier-live-dot"
                    aria-hidden="true"
                  />
                  <span>{PORTFOLIO.profile.availability.label}</span>
                </span>
              </motion.div>
            )}

            <motion.div variants={heroItemVariants} className="space-y-3">
              <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.22em] text-text-muted sm:text-[13px]">
                {PORTFOLIO.profile.heroEyebrow}
              </p>
              <h1
                id="hero-heading"
                className="font-sans text-[2.625rem] font-extrabold uppercase leading-[0.96] tracking-[-0.03em] text-text-primary sm:text-[3.5rem] md:text-[3.25rem] lg:text-[4.5rem]"
              >
                {PORTFOLIO.profile.heroLine1}
                <br />
                {PORTFOLIO.profile.heroLine2}
                <span className="text-tier-flagship-text">.</span>
              </h1>
            </motion.div>

            <motion.p
              variants={heroItemVariants}
              className="max-w-[54ch] text-[0.9375rem] leading-[1.7] text-text-secondary sm:text-base"
            >
              {PORTFOLIO.profile.subheadline}
            </motion.p>

            <motion.div
              variants={heroItemVariants}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border-[1.5px] border-border-strong/85 px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-text-primary transition-colors hover:border-border-strong hover:bg-border-strong hover:text-text-inverse"
              >
                VIEW MY PROJECTS
              </a>

              <a
                href="#contacts"
                className="inline-flex min-h-[44px] items-center px-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
              >
                Get in Touch
              </a>

              {!hidePlaceholderEmail && (
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex min-h-[44px] items-center gap-2 px-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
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
                        className="inline-flex items-center gap-1.5 text-tier-live-tint-ink"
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
                        className="inline-flex items-center gap-1.5"
                      >
                        <Copy
                          className="h-4 w-4 text-text-muted"
                          aria-hidden="true"
                        />
                        <span>Copy Email</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              )}
            </motion.div>

            <div className="sr-only" aria-live="polite">
              {copyStatus === 'copied'
                ? 'Email address copied to clipboard.'
                : copyStatus === 'error'
                  ? 'Clipboard blocked. Copy the email manually from the contacts section.'
                  : ''}
            </div>

            {!hidePlaceholderEmail && copyStatus === 'error' && (
              <p className="rounded-lg border border-tier-error-border/40 bg-tier-error-tint px-3 py-1.5 font-mono text-[13px] text-tier-error-ink">
                Clipboard blocked — copy manually: {PORTFOLIO.profile.email}
              </p>
            )}

            <motion.dl
              variants={heroItemVariants}
              className="mt-10 grid grid-cols-3 gap-4 border-t border-border-subtle pt-5"
            >
              {PORTFOLIO.profile.factStrip.map((fact) => (
                <div key={fact.label} className="space-y-1">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-muted">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-semibold text-text-primary">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            variants={heroItemVariants}
            className="self-end md:col-span-5"
          >
            <ProfilePortrait previewMode={previewMode} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
