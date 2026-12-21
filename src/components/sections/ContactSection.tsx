import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import { DURATIONS, EASE_CRISP } from '../../lib/motion';
import { TierBadge } from '../ui/TierBadge';
import { PlaceholderHint } from '../ui/PlaceholderHint';

interface ContactSectionProps {
  previewMode: boolean;
  copyStatus: 'idle' | 'copied' | 'error';
  onCopyEmail: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({
  previewMode,
  copyStatus,
  onCopyEmail,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);

    const summaryText = `From: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(summaryText).catch(() => {});
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim()}`,
    );
    const body = encodeURIComponent(summaryText);
    const mailtoHref = `mailto:${PORTFOLIO.profile.email}?subject=${subject}&body=${body}`;

    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      const link = document.createElement('a');
      link.href = mailtoHref;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 150);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              {PORTFOLIO.profile.availability.active && (
                <TierBadge
                  tier="live"
                  label={PORTFOLIO.profile.availability.label}
                />
              )}
              <h2
                id="contact-heading"
                className="text-[1.5rem] font-semibold leading-[1.2] tracking-[-0.02em] text-text-primary md:text-[1.875rem]"
              >
                Let&apos;s build something practical.
              </h2>
              <p className="max-w-[52ch] text-base text-text-secondary">
                Reach out for student internships, web or 3D engineering
                collaborations, or campus and community software projects.
              </p>
            </div>

            <div className="space-y-3 rounded-lg border border-border-subtle bg-surface p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[12px] uppercase tracking-[0.04em] text-text-muted">
                  Direct Email
                </span>
                {PORTFOLIO.profile.emailIsPlaceholder && (
                  <PlaceholderHint
                    text="Replace email in portfolio.ts"
                    previewMode={previewMode}
                  />
                )}
              </div>

              <p className="break-all font-mono text-sm font-medium text-text-primary">
                {PORTFOLIO.profile.email}
              </p>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-border-subtle bg-canvas px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-border-strong sm:w-auto"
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

              {copyStatus === 'error' && (
                <p className="font-mono text-[12px] text-tier-error-ink">
                  Clipboard blocked — copy manually above.
                </p>
              )}
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px] uppercase tracking-[0.04em] text-text-muted">
                  Links
                </span>
                {PORTFOLIO.profile.socials.some((item) => item.isPlaceholder) && (
                  <PlaceholderHint
                    text="Update URLs in portfolio.ts"
                    previewMode={previewMode}
                  />
                )}
              </div>
              <ul className="flex flex-wrap gap-2.5">
                {PORTFOLIO.profile.socials.map((social) => {
                  const isExternal = social.href.startsWith('http');
                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noreferrer' : undefined}
                        className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-3.5 py-2 text-sm font-medium text-text-primary transition-colors hover:border-border-strong"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-border-subtle bg-surface p-6 sm:p-8">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-4 rounded-md border border-border-subtle bg-tier-live-tint p-5 text-tier-live-tint-ink"
                >
                  <div className="flex items-center gap-2 font-semibold">
                    <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>Draft ready — opened mail client &amp; copied summary</span>
                  </div>
                  <p className="text-sm leading-[1.6]">
                    Your inquiry was formatted into a mail draft for{' '}
                    <span className="font-mono">{PORTFOLIO.profile.email}</span>{' '}
                    and copied to your clipboard as a fallback.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex min-h-[44px] items-center rounded-md border border-border-strong/25 bg-surface px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-border-strong"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-text-primary"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(event) => {
                          setName(event.target.value);
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        className="min-h-[44px] w-full rounded-md border border-border-subtle bg-canvas px-3.5 py-2 text-base text-text-primary transition-colors focus:border-border-strong"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="rounded bg-tier-error-tint px-2.5 py-1 text-[13px] font-medium text-tier-error-ink"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-text-primary"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({
                              ...prev,
                              email: undefined,
                            }));
                          }
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        className="min-h-[44px] w-full rounded-md border border-border-subtle bg-canvas px-3.5 py-2 text-base text-text-primary transition-colors focus:border-border-strong"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="rounded bg-tier-error-tint px-2.5 py-1 text-[13px] font-medium text-tier-error-ink"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-text-primary"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={message}
                      onChange={(event) => {
                        setMessage(event.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({
                            ...prev,
                            message: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      className="w-full rounded-md border border-border-subtle bg-canvas px-3.5 py-2.5 text-base text-text-primary transition-colors focus:border-border-strong"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="rounded bg-tier-error-tint px-2.5 py-1 text-[13px] font-medium text-tier-error-ink"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="font-mono text-[12px] text-text-muted">
                      Static draft — opens mailto &amp; copies text
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-tier-flagship-bg px-5 py-2.5 text-sm font-semibold text-tier-flagship-ink transition-opacity hover:opacity-90 disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{submitting ? 'Preparing draft...' : 'Prepare Message'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
