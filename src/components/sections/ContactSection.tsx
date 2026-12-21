import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO, type ContactTopic } from '../../data/portfolio';
import {
  DURATIONS,
  EASE_CRISP,
  SCROLL_VIEWPORT,
  scrollSlideLeftVariants,
  scrollSlideRightVariants,
} from '../../lib/motion';
import { PlaceholderHint } from '../ui/PlaceholderHint';
import { ScrollBand, ScrollDepthColumn } from '../ui/ScrollMotion';
import { SocialIcon } from '../ui/SocialIcon';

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
  const [topic, setTopic] = useState<ContactTopic>(PORTFOLIO.contactTopics[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [lastDraftText, setLastDraftText] = useState('');
  const [lastGmailUrl, setLastGmailUrl] = useState('');
  const [draftCopied, setDraftCopied] = useState<'idle' | 'copied' | 'error'>(
    'idle',
  );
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
      nextErrors.message =
        'Please include a short message (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const summaryText = `Topic: ${topic}\nFrom: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`;
    setLastDraftText(summaryText);
    setDraftCopied('idle');
    setSubmitted(true);

    if (hidePlaceholderEmail) {
      if (navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(summaryText).catch(() => {});
      }
      return;
    }

    const subject = encodeURIComponent(
      `[${topic}] Portfolio Inquiry from ${name.trim()}`,
    );
    const body = encodeURIComponent(summaryText);
    const mailtoHref = `mailto:${PORTFOLIO.profile.email}?subject=${subject}&body=${body}`;
    setLastGmailUrl(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PORTFOLIO.profile.email)}&su=${subject}&body=${body}`,
    );

    const link = document.createElement('a');
    link.href = mailtoHref;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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

  const handleCopyDraft = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(lastDraftText);
      setDraftCopied('copied');
    } catch {
      setDraftCopied('error');
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
    setLastDraftText('');
    setLastGmailUrl('');
    setDraftCopied('idle');
  };

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-heading"
      className="scroll-mt-20 overflow-x-clip py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <ScrollBand travel={26}>
          <div className="mb-10 lg:mb-12">
            <p className="font-mono text-[13px] font-medium uppercase tracking-[0.10em] text-tier-flagship-text">
              Get in Touch
            </p>
            <h2
              id="contacts-heading"
              className="mt-2 text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.025em] text-text-primary lg:text-[2.125rem]"
            >
              Let&apos;s build something practical.
            </h2>
            <p className="mt-2.5 max-w-[60ch] text-base text-text-secondary">
              Reach out for full-stack web apps, React projects, or campus and
              community software work.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 rounded-3xl border border-border-subtle bg-surface p-6 shadow-card sm:p-8 lg:grid-cols-12 lg:p-10">
            {/* Left Column: Live PH Clock, Direct Email, Social Channels */}
            <motion.div
              variants={scrollSlideLeftVariants}
              initial={shouldReduceMotion ? 'visible' : 'hidden'}
              whileInView="visible"
              viewport={SCROLL_VIEWPORT}
              className="space-y-4 lg:col-span-5"
            >
              <div className="rounded-2xl border border-border-subtle bg-canvas p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary">
                    <Clock className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
                    <span>{PORTFOLIO.profile.location} (UTC+8)</span>
                  </span>
                  <span className="font-mono text-sm font-semibold tabular-nums text-text-primary">
                    {manilaTime}
                  </span>
                </div>
                {PORTFOLIO.profile.availability.active && (
                  <div className="mt-3 flex items-center gap-2 text-sm font-medium text-tier-live-tint-ink">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full bg-tier-live-dot"
                      aria-hidden="true"
                    />
                    <span>{PORTFOLIO.profile.availability.label}</span>
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-border-subtle bg-canvas p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-medium uppercase tracking-[0.04em] text-text-muted">
                    Direct Email
                  </span>
                  {PORTFOLIO.profile.emailIsPlaceholder && (
                    <PlaceholderHint
                      text="Replace in portfolio.ts"
                      previewMode={previewMode}
                    />
                  )}
                </div>

                {hidePlaceholderEmail ? (
                  <p className="mt-2 text-sm leading-[1.6] text-text-secondary">
                    Direct email will be published once contact details are
                    finalized. Use the inquiry form to draft a message.
                  </p>
                ) : (
                  <>
                    <p className="mt-2 break-all font-mono text-sm font-medium text-text-primary">
                      {PORTFOLIO.profile.email}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={onCopyEmail}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-tier-flagship-bg px-4 py-2 text-sm font-semibold text-tier-flagship-ink transition-colors hover:bg-tier-flagship-hover"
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
                        href={`mailto:${PORTFOLIO.profile.email}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-border-hover"
                      >
                        <span>Open Mail</span>
                        <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
                      </a>
                    </div>

                    {copyStatus === 'error' && (
                      <p className="mt-3 rounded-lg border border-tier-error-border/40 bg-tier-error-tint px-3 py-1.5 font-mono text-[12px] text-tier-error-ink">
                        Clipboard blocked — copy the email address above manually.
                      </p>
                    )}
                  </>
                )}
              </div>

              <div className="rounded-2xl border border-border-subtle bg-canvas p-5">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.04em] text-text-muted">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Mobile Number</span>
                  </span>
                  <p className="mt-1.5 font-mono text-sm font-medium text-text-primary">
                    {PORTFOLIO.profile.phone}
                  </p>
                </div>
                <div className="mt-3.5 flex flex-wrap items-center gap-2">
                  <a
                    href={PORTFOLIO.profile.smsHref}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-sm font-medium text-text-primary transition-colors hover:border-tier-flagship-bg hover:text-tier-flagship-text"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Text</span>
                  </a>
                  <a
                    href={PORTFOLIO.profile.phoneHref}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-sm font-medium text-text-primary transition-colors hover:border-border-hover"
                  >
                    <Phone className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
                    <span>Call</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-sm font-medium text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
                  >
                    {phoneCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-tier-live-dot" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-medium uppercase tracking-[0.04em] text-text-muted">
                    Channels
                  </span>
                  {PORTFOLIO.profile.socials.some(
                    (item) => item.isPlaceholder,
                  ) && (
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
                  <div className="grid grid-cols-2 gap-3">
                    {visibleSocials.map((social) => {
                      const isExternal = social.href.startsWith('http');
                      return (
                        <a
                          key={social.id}
                          href={social.href}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noreferrer' : undefined}
                          className="group flex min-h-[56px] items-center justify-between gap-2 rounded-xl border border-border-subtle bg-canvas/70 p-4 transition-colors hover:border-border-hover hover:bg-surface"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface text-text-primary">
                              <SocialIcon id={social.id} />
                            </span>
                            <span className="truncate text-sm font-medium text-text-primary">
                              {social.label}
                            </span>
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
            </motion.div>

            {/* Right Column: Validated Topic-Pill Contact Form */}
            <ScrollDepthColumn offset={18} className="lg:col-span-7">
              <motion.div
                variants={scrollSlideRightVariants}
                initial={shouldReduceMotion ? 'visible' : 'hidden'}
                whileInView="visible"
                viewport={SCROLL_VIEWPORT}
              >
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-4 rounded-2xl border border-tier-live-border bg-tier-live-tint p-6 text-tier-live-tint-ink"
                >
                  {hidePlaceholderEmail ? (
                    <>
                      <div className="flex items-center gap-2 font-display text-lg font-semibold">
                        <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span>
                          Inquiry draft ready ({topic}) — direct email will be
                          connected once published.
                        </span>
                      </div>
                      <p className="text-sm leading-[1.6]">
                        Your inquiry draft is ready. Use the button below to
                        copy the message text anytime.
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 font-display text-lg font-semibold">
                        <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span>Mail draft prepared ({topic})</span>
                      </div>
                      <p className="text-sm leading-[1.6]">
                        Your default mail client was opened with your message to{' '}
                        <span className="font-mono font-medium">
                          {PORTFOLIO.profile.email}
                        </span>
                        . No desktop mail app configured? Copy the message text
                        below instead.
                      </p>
                    </>
                  )}
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {!hidePlaceholderEmail && lastGmailUrl && (
                      <a
                        href={lastGmailUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-tier-flagship-bg px-4 py-2 text-sm font-semibold text-tier-flagship-ink transition-colors hover:bg-tier-flagship-hover"
                      >
                        <span>Open in Gmail</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                        !hidePlaceholderEmail && lastGmailUrl
                          ? 'border border-border-subtle bg-surface text-text-primary hover:border-border-hover'
                          : 'bg-tier-flagship-bg text-tier-flagship-ink hover:bg-tier-flagship-hover'
                      }`}
                    >
                      {draftCopied === 'copied' ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Message Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Message Text</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-border-hover"
                    >
                      Send Another
                    </button>
                  </div>
                  {draftCopied === 'error' && (
                    <p className="rounded-lg border border-tier-error-border/40 bg-tier-error-tint px-3 py-1.5 font-mono text-xs text-tier-error-ink">
                      Clipboard blocked — select and copy your message from your
                      mail client.
                    </p>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="space-y-2.5">
                    <span
                      id="contact-topic-label"
                      className="block text-sm font-medium text-text-primary"
                    >
                      Inquiry Topic
                    </span>
                    <div
                      role="radiogroup"
                      aria-labelledby="contact-topic-label"
                      className="flex flex-wrap gap-2"
                    >
                      {PORTFOLIO.contactTopics.map((item) => {
                        const isSelected = topic === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => setTopic(item)}
                            className={`inline-flex min-h-[40px] items-center rounded-full border px-3.5 text-sm font-medium transition-colors ${
                              isSelected
                                ? 'border-border-strong bg-border-strong text-text-inverse'
                                : 'border-border-subtle bg-canvas text-text-secondary hover:border-border-hover hover:text-text-primary'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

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
                        required
                        minLength={2}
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
                        className={`min-h-[44px] w-full rounded-lg border bg-canvas px-3.5 py-2 text-base text-text-primary transition-colors focus:border-tier-flagship-text ${
                          errors.name
                            ? 'border-tier-error-border'
                            : 'border-border-subtle hover:border-border-hover'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="rounded-lg bg-tier-error-tint px-2.5 py-1 text-[13px] font-medium text-tier-error-ink"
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
                        required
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
                        className={`min-h-[44px] w-full rounded-lg border bg-canvas px-3.5 py-2 text-base text-text-primary transition-colors focus:border-tier-flagship-text ${
                          errors.email
                            ? 'border-tier-error-border'
                            : 'border-border-subtle hover:border-border-hover'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="rounded-lg bg-tier-error-tint px-2.5 py-1 text-[13px] font-medium text-tier-error-ink"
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
                      rows={4}
                      required
                      minLength={10}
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
                      className={`w-full rounded-lg border bg-canvas px-3.5 py-2.5 text-base text-text-primary transition-colors focus:border-tier-flagship-text ${
                        errors.message
                          ? 'border-tier-error-border'
                          : 'border-border-subtle hover:border-border-hover'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="rounded-lg bg-tier-error-tint px-2.5 py-1 text-[13px] font-medium text-tier-error-ink"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="font-mono text-[12px] text-text-muted">
                      {hidePlaceholderEmail
                        ? 'Prepares inquiry draft with Copy Message backup'
                        : 'Prepares Gmail / mailto draft with Copy Message backup'}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-tier-flagship-bg px-5 py-2.5 text-sm font-semibold text-tier-flagship-ink transition-colors hover:bg-tier-flagship-hover"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
              </motion.div>
            </ScrollDepthColumn>
          </div>
        </ScrollBand>
      </div>
    </section>
  );
}
