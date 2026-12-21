import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import {
  DURATIONS,
  EASE_CRISP,
  SCROLL_VIEWPORT,
  scrollSlideLeftVariants,
  scrollSlideRightVariants,
  scrollStaggerItemVariants,
} from '../../lib/motion';
import { PlaceholderHint } from '../ui/PlaceholderHint';
import { ScrollBand } from '../ui/ScrollMotion';
import { SocialIcon } from '../ui/SocialIcon';

interface ContactSectionProps {
  previewMode: boolean;
  copyStatus: 'idle' | 'copied' | 'error';
  onCopyEmail: () => void;
}

function formatManilaTime(timezone: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'UTC+8 (PH)';
  }
}

export function ContactSection({
  previewMode,
  copyStatus,
  onCopyEmail,
}: ContactSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const hidePlaceholderEmail =
    previewMode && PORTFOLIO.profile.emailIsPlaceholder;
  const visibleSocials = previewMode
    ? PORTFOLIO.profile.socials.filter((social) => !social.isPlaceholder)
    : PORTFOLIO.profile.socials;
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [manilaTime, setManilaTime] = useState(() =>
    formatManilaTime(PORTFOLIO.profile.timezone),
  );

  useEffect(() => {
    const tick = () =>
      setManilaTime(formatManilaTime(PORTFOLIO.profile.timezone));
    tick();
    const intervalId = window.setInterval(tick, 30_000);
    return () => window.clearInterval(intervalId);
  }, []);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard?.writeText(
        PORTFOLIO.profile.phone.replace(/\s+/g, ''),
      );
      setPhoneCopied(true);
      window.setTimeout(() => setPhoneCopied(false), 2000);
    } catch {
      setPhoneCopied(false);
    }
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PORTFOLIO.profile.email)}`;

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-heading"
      className="scroll-mt-20 overflow-x-clip py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <ScrollBand travel={26}>
          <div className="mb-10 flex flex-col gap-5 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[13px] font-medium uppercase tracking-[0.10em] text-tier-flagship-text">
                Get in Touch
              </p>
              <h2
                id="contacts-heading"
                className="mt-2 text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.025em] text-text-primary lg:text-[2.125rem]"
              >
                Let&apos;s build something practical.
              </h2>
              <p className="mt-2.5 max-w-[58ch] text-base text-text-secondary">
                Reach out directly via email, mobile call or text, or any of my
                social channels below.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-3 rounded-2xl border border-border-subtle bg-surface px-4 py-3 shadow-card">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary">
                <Clock
                  className="h-4 w-4 shrink-0 text-tier-flagship-text"
                  aria-hidden="true"
                />
                <span>{PORTFOLIO.profile.location} (UTC+8)</span>
              </span>
              <span
                aria-hidden="true"
                className="h-4 w-px bg-border-subtle"
              />
              <span className="font-mono text-sm font-semibold tabular-nums text-text-primary">
                {manilaTime}
              </span>
            </div>
          </div>

          <div className="space-y-6 rounded-3xl border border-border-subtle bg-surface p-6 shadow-card sm:p-8 lg:p-10">
            {/* Primary Direct Contacts: 50/50 Balanced Row */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {/* Direct Email */}
              <motion.div
                variants={scrollSlideLeftVariants}
                initial={shouldReduceMotion ? 'visible' : 'hidden'}
                whileInView="visible"
                viewport={SCROLL_VIEWPORT}
                className="flex flex-col justify-between gap-5 rounded-2xl border border-border-subtle bg-canvas p-6"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-text-muted">
                      <Mail className="h-3.5 w-3.5 text-tier-flagship-text" aria-hidden="true" />
                      <span>Direct Email</span>
                    </span>
                    {PORTFOLIO.profile.emailIsPlaceholder && (
                      <PlaceholderHint
                        text="Replace in portfolio.ts"
                        previewMode={previewMode}
                      />
                    )}
                  </div>

                  {hidePlaceholderEmail ? (
                    <p className="text-sm leading-[1.6] text-text-secondary">
                      Direct email will be published once contact details are
                      finalized.
                    </p>
                  ) : (
                    <>
                      <p className="break-all font-mono text-base font-semibold text-text-primary sm:text-lg">
                        {PORTFOLIO.profile.email}
                      </p>
                      <p className="text-xs text-text-muted">
                        Fastest channel for project inquiries, internships, and
                        collaboration.
                      </p>
                    </>
                  )}
                </div>

                {!hidePlaceholderEmail && (
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={onCopyEmail}
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-tier-flagship-bg px-4 py-2 text-sm font-semibold text-tier-flagship-ink transition-colors hover:bg-tier-flagship-hover"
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
                              className="inline-flex items-center gap-2"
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
                              <Copy className="h-4 w-4" aria-hidden="true" />
                              <span>Copy Email</span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>

                      <a
                        href={gmailComposeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-border-hover"
                      >
                        <span>Open Gmail</span>
                        <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
                      </a>

                      <a
                        href={`mailto:${PORTFOLIO.profile.email}`}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-sm font-medium text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
                      >
                        <span>Mail App</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
                      </a>
                    </div>

                    {copyStatus === 'error' && (
                      <p className="rounded-lg border border-tier-error-border/40 bg-tier-error-tint px-3 py-1.5 font-mono text-[12px] text-tier-error-ink">
                        Clipboard blocked — copy the email address above manually.
                      </p>
                    )}
                  </div>
                )}
              </motion.div>

              {/* Mobile Number */}
              <motion.div
                variants={scrollSlideRightVariants}
                initial={shouldReduceMotion ? 'visible' : 'hidden'}
                whileInView="visible"
                viewport={SCROLL_VIEWPORT}
                className="flex flex-col justify-between gap-5 rounded-2xl border border-border-subtle bg-canvas p-6"
              >
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-text-muted">
                    <Phone className="h-3.5 w-3.5 text-tier-live-dot" aria-hidden="true" />
                    <span>Mobile Number</span>
                  </span>
                  <p className="font-mono text-base font-semibold text-text-primary sm:text-lg">
                    {PORTFOLIO.profile.phone}
                  </p>
                  <p className="text-xs text-text-muted">
                    Philippines (+63) · Available for direct SMS text or voice
                    calls.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={PORTFOLIO.profile.smsHref}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-border-strong px-4 py-2 text-sm font-semibold text-text-inverse transition-opacity hover:opacity-90"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>Text</span>
                  </a>

                  <a
                    href={PORTFOLIO.profile.phoneHref}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-border-hover"
                  >
                    <Phone className="h-4 w-4 text-text-muted" aria-hidden="true" />
                    <span>Call</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
                  >
                    {phoneCopied ? (
                      <>
                        <Check className="h-4 w-4 text-tier-live-dot" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Number</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Social & Developer Channels: Symmetrical 3x2 Showcase */}
            <div className="space-y-3.5 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-text-muted">
                  Social &amp; Developer Channels
                </span>
                {PORTFOLIO.profile.socials.some((item) => item.isPlaceholder) && (
                  <PlaceholderHint
                    text="Update URLs in portfolio.ts"
                    previewMode={previewMode}
                  />
                )}
              </div>

              {visibleSocials.length === 0 ? (
                <p className="rounded-xl border border-border-subtle bg-canvas/70 p-4 text-sm leading-[1.6] text-text-secondary">
                  Public social profiles and resume link are being finalized.
                </p>
              ) : (
                <motion.div
                  variants={{
                    hidden: { opacity: 1 },
                    visible: {
                      opacity: 1,
                      transition: { staggerChildren: 0.04, delayChildren: 0.02 },
                    },
                  }}
                  initial={shouldReduceMotion ? 'visible' : 'hidden'}
                  whileInView="visible"
                  viewport={SCROLL_VIEWPORT}
                  className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {visibleSocials.map((social) => {
                    const isExternal = social.href.startsWith('http');
                    return (
                      <motion.a
                        key={social.id}
                        variants={scrollStaggerItemVariants}
                        href={social.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noreferrer' : undefined}
                        className="group flex min-h-[72px] items-center justify-between gap-3 rounded-2xl border border-border-subtle bg-canvas/85 p-4 transition-colors hover:border-tier-flagship-bg/60 hover:bg-subtle/50"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-text-primary transition-colors group-hover:border-tier-flagship-border group-hover:text-tier-flagship-text">
                            <SocialIcon id={social.id} className="h-[18px] w-[18px]" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-text-primary">
                              {social.label}
                            </p>
                            <p className="truncate font-mono text-[12px] text-text-muted">
                              {social.handle}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-text-muted motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-reduce:transition-none"
                          aria-hidden="true"
                        />
                      </motion.a>
                    );
                  })}
                </motion.div>
              )}
            </div>
          </div>
        </ScrollBand>
      </div>
    </section>
  );
}
