import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Globe,
  GraduationCap,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { PORTFOLIO, computeAge } from '../../data/portfolio';
import { DURATIONS, EASE_CRISP } from '../../lib/motion';
import { PlaceholderHint } from './PlaceholderHint';
import { SocialIcon } from './SocialIcon';

interface PersonalInfoModalProps {
  open: boolean;
  previewMode: boolean;
  copyStatus: 'idle' | 'copied' | 'error';
  onCopyEmail: () => void;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function PersonalInfoModal({
  open,
  previewMode,
  copyStatus,
  onCopyEmail,
  onClose,
}: PersonalInfoModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [phoneCopied, setPhoneCopied] = useState(false);

  const hidePlaceholderEmail =
    previewMode && PORTFOLIO.profile.emailIsPlaceholder;

  const visibleSocials = previewMode
    ? PORTFOLIO.profile.socials.filter((item) => !item.isPlaceholder)
    : PORTFOLIO.profile.socials;

  const currentAge = computeAge(
    PORTFOLIO.profile.birthdate.year,
    PORTFOLIO.profile.birthdate.month,
    PORTFOLIO.profile.birthdate.day,
  );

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

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="presentation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.1 : 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="personal-info-modal-title"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 14, scale: 0.97 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.98 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.1 : DURATIONS.ui,
              ease: EASE_CRISP,
            }}
            style={{ boxShadow: 'var(--shadow-modal)' }}
            className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-border-subtle bg-surface p-6 sm:p-7"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-5">
              <div className="flex items-center gap-3.5">
                {PORTFOLIO.profile.avatarUrl && (
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-border-subtle bg-canvas">
                    <img
                      src={PORTFOLIO.profile.avatarUrl}
                      alt={PORTFOLIO.profile.avatarAlt}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                )}
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-tier-flagship-text">
                    Personal Information
                  </p>
                  <h2
                    id="personal-info-modal-title"
                    className="mt-0.5 text-xl font-semibold tracking-[-0.02em] text-text-primary"
                  >
                    {PORTFOLIO.profile.fullName}
                  </h2>
                  <p className="text-xs font-medium text-text-secondary">
                    Full-Stack Developer · {PORTFOLIO.profile.yearLevel}
                  </p>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close personal information modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-canvas text-text-primary transition-colors hover:border-border-hover"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {/* Quick Personal Details */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-border-subtle bg-canvas p-3.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-text-muted">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Age &amp; Birthday</span>
                  </span>
                  <p className="mt-1 text-sm font-semibold text-text-primary">
                    {currentAge} yrs old
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-text-muted">
                    {PORTFOLIO.profile.birthdate.label}
                  </p>
                </div>

                <div className="rounded-xl border border-border-subtle bg-canvas p-3.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-text-muted">
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Country</span>
                  </span>
                  <p className="mt-1 text-sm font-semibold text-text-primary">
                    {PORTFOLIO.profile.country}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-text-muted">
                    UTC+8 · Asia/Manila
                  </p>
                </div>

                <div className="rounded-xl border border-border-subtle bg-canvas p-3.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-text-muted">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Hometown</span>
                  </span>
                  <p className="mt-1 text-sm font-semibold text-text-primary">
                    {PORTFOLIO.profile.city}
                  </p>
                </div>

                <div className="rounded-xl border border-border-subtle bg-canvas p-3.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-text-muted">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Education</span>
                  </span>
                  <p className="mt-1 text-sm font-semibold text-text-primary">
                    {PORTFOLIO.profile.yearLevel}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-text-muted">
                    SHS: {PORTFOLIO.profile.highSchool}
                  </p>
                </div>
              </div>

              {/* Direct Contacts: Gmail & Phone */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border-subtle bg-canvas p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-text-muted">
                      Gmail
                    </span>
                    {PORTFOLIO.profile.emailIsPlaceholder && (
                      <PlaceholderHint
                        text="Editable"
                        previewMode={previewMode}
                      />
                    )}
                  </div>

                  {hidePlaceholderEmail ? (
                    <p className="mt-1.5 text-xs text-text-secondary">
                      Use the contact form below.
                    </p>
                  ) : (
                    <>
                      <p className="mt-1 truncate font-mono text-xs font-semibold text-text-primary">
                        {PORTFOLIO.profile.email}
                      </p>
                      <button
                        type="button"
                        onClick={onCopyEmail}
                        className="mt-2.5 inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-2.5 py-1 text-xs font-semibold text-text-primary transition-colors hover:border-tier-flagship-bg hover:text-tier-flagship-text"
                      >
                        {copyStatus === 'copied' ? (
                          <>
                            <Check className="h-3 w-3 text-tier-live-dot" aria-hidden="true" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Copy Gmail</span>
                          </>
                        )}
                      </button>
                    </>
                  )}
                </div>

                <div className="rounded-xl border border-border-subtle bg-canvas p-3.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-text-muted">
                    <Phone className="h-3 w-3" aria-hidden="true" />
                    <span>Mobile Number</span>
                  </span>
                  <p className="mt-1 font-mono text-xs font-semibold text-text-primary">
                    {PORTFOLIO.profile.phone}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <a
                      href={PORTFOLIO.profile.smsHref}
                      className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-border-subtle bg-surface px-2.5 py-1 text-xs font-semibold text-text-primary transition-colors hover:border-tier-flagship-bg hover:text-tier-flagship-text"
                    >
                      <MessageSquare className="h-3 w-3" aria-hidden="true" />
                      <span>Text</span>
                    </a>
                    <a
                      href={PORTFOLIO.profile.phoneHref}
                      className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-border-subtle bg-surface px-2.5 py-1 text-xs font-medium text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
                    >
                      <span>Call</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-border-subtle bg-surface px-2.5 py-1 text-xs font-medium text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
                    >
                      {phoneCopied ? (
                        <>
                          <Check className="h-3 w-3 text-tier-live-dot" aria-hidden="true" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Socials & Contacts Directory */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-text-muted">
                    Find Me On
                  </h3>
                  {PORTFOLIO.profile.socials.some((s) => s.isPlaceholder) && (
                    <PlaceholderHint
                      text="Replace handles in portfolio.ts"
                      previewMode={previewMode}
                    />
                  )}
                </div>

                {visibleSocials.length === 0 ? (
                  <p className="rounded-xl border border-border-subtle bg-canvas p-4 text-sm text-text-secondary">
                    Public social links are being finalized. Send a message
                    using the Contacts section below.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {visibleSocials.map((social) => {
                      const isExternal = social.href.startsWith('http');
                      return (
                        <a
                          key={social.id}
                          href={social.href}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noreferrer' : undefined}
                          className="group flex min-h-[56px] items-center justify-between gap-3 rounded-xl border border-border-subtle bg-canvas px-3.5 py-2.5 transition-colors hover:border-tier-flagship-bg/60 hover:bg-subtle/50"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface text-text-primary transition-colors group-hover:border-tier-flagship-border group-hover:text-tier-flagship-text">
                              <SocialIcon id={social.id} className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-text-primary">
                                {social.label}
                              </p>
                              <p className="truncate font-mono text-[11px] text-text-muted">
                                {social.handle}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-text-muted motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-reduce:transition-none"
                            aria-hidden="true"
                          />
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Footer Jump to Contact Form */}
              <div className="flex items-center justify-end border-t border-border-subtle pt-4">
                <a
                  href="#contacts"
                  onClick={onClose}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-tier-flagship-bg px-4 py-2 text-sm font-semibold text-tier-flagship-ink transition-colors hover:bg-tier-flagship-hover"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Go to Contact Form</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
