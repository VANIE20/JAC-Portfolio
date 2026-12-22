import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { PORTFOLIO } from '../../data/portfolio';
import {
  DURATIONS,
  EASE_CRISP,
  SPRING_TIGHT,
  heroContainerVariants,
  heroItemVariants,
} from '../../lib/motion';
import { ProfilePortrait } from '../ui/ProfilePortrait';
import { SocialIcon } from '../ui/SocialIcon';

interface HeroSectionProps {
  previewMode: boolean;
  copyStatus: 'idle' | 'copied' | 'error';
  onCopyEmail: () => void;
  onOpenPersonalInfo: (trigger: HTMLElement | null) => void;
}

const SPECIALTY_ROTATION = [
  { label: 'React & TypeScript', dotClass: 'bg-tier-flagship-bg' },
  { label: 'Full-Stack Web Systems', dotClass: 'bg-tier-flagship-text' },
  { label: 'SIGLA · Live Deployed', dotClass: 'bg-tier-live-dot' },
  { label: 'IT Olympiad 2026 Champion', dotClass: 'bg-tier-featured-tint-ink' },
] as const;

const FACT_TARGETS = ['#about', '#about', '#contacts'] as const;

export function HeroSection({
  previewMode,
  copyStatus,
  onCopyEmail,
  onOpenPersonalInfo,
}: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  const [specialtyIdx, setSpecialtyIdx] = useState(0);
  const [specialtyPaused, setSpecialtyPaused] = useState(false);

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const copyParallaxY = useTransform(scrollYProgress, [0, 1], [0, 16]);
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);

  // Interactive cursor-tracking studio spotlight & depth parallax (zero re-renders)
  const pointerPxX = useMotionValue(-600);
  const pointerPxY = useMotionValue(-600);
  const glowX = useSpring(pointerPxX, { stiffness: 180, damping: 28 });
  const glowY = useSpring(pointerPxY, { stiffness: 180, damping: 28 });
  const gridSpotlightMask = useMotionTemplate`radial-gradient(280px circle at ${glowX}px ${glowY}px, black 0%, transparent 100%)`;

  const normCursorX = useMotionValue(0);
  const normCursorY = useMotionValue(0);

  // Magnetic CTA pull
  const ctaXRaw = useMotionValue(0);
  const ctaYRaw = useMotionValue(0);
  const ctaX = useSpring(ctaXRaw, { stiffness: 320, damping: 22 });
  const ctaY = useSpring(ctaYRaw, { stiffness: 320, damping: 22 });

  useEffect(() => {
    if (shouldReduceMotion || specialtyPaused) return;
    const id = window.setInterval(() => {
      setSpecialtyIdx((prev) => (prev + 1) % SPECIALTY_ROTATION.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [shouldReduceMotion, specialtyPaused]);

  const handleHeroMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    pointerPxX.set(x);
    pointerPxY.set(y);
    normCursorX.set((x / rect.width) * 2 - 1);
    normCursorY.set((y / rect.height) * 2 - 1);
  };

  const handleHeroMouseLeave = () => {
    normCursorX.set(0);
    normCursorY.set(0);
    pointerPxX.set(-600);
    pointerPxY.set(-600);
  };

  const handleCtaMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (shouldReduceMotion || !ctaRef.current) return;
    const rect = ctaRef.current.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    ctaXRaw.set(Math.max(-6, Math.min(6, relX * 0.14)));
    ctaYRaw.set(Math.max(-4, Math.min(4, relY * 0.18)));
  };

  const handleCtaMouseLeave = () => {
    ctaXRaw.set(0);
    ctaYRaw.set(0);
  };

  const hidePlaceholderEmail =
    previewMode && PORTFOLIO.profile.emailIsPlaceholder;
  const visibleSocials = previewMode
    ? PORTFOLIO.profile.socials.filter((social) => !social.isPlaceholder)
    : PORTFOLIO.profile.socials;

  const currentSpecialty =
    SPECIALTY_ROTATION[specialtyIdx] ?? SPECIALTY_ROTATION[0];
  const heroDelay = shouldReduceMotion ? 0 : DURATIONS.heroDelay;

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative scroll-mt-16 overflow-x-clip border-b border-border-subtle pt-8 pb-0 md:pt-10 lg:flex lg:min-h-[clamp(520px,calc(100svh-4rem),640px)] lg:items-stretch lg:pt-6"
    >
      {/* Subtle architectural dot grid + interactive cursor-illuminated glow grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, var(--border-hover) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-75"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1.25px 1.25px, var(--tier-flagship-text) 1.25px, transparent 0)',
            backgroundSize: '28px 28px',
            WebkitMaskImage: gridSpotlightMask,
            maskImage: gridSpotlightMask,
          }}
        />
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <motion.div
          variants={heroContainerVariants}
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          animate="visible"
          className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12"
        >
          <motion.div
            style={shouldReduceMotion ? undefined : { y: copyParallaxY }}
            className="space-y-5 pb-2 md:col-span-7 md:py-7 lg:py-9"
          >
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

            <motion.div variants={heroItemVariants} className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.22em] text-text-muted sm:text-[13px]">
                  {PORTFOLIO.profile.heroEyebrow}{' '}
                  <span id="hero-name">{PORTFOLIO.profile.name}</span>
                </p>
                <span
                  aria-hidden="true"
                  className="hidden h-3 w-px bg-border-subtle sm:inline-block"
                />
                <button
                  type="button"
                  onClick={() =>
                    setSpecialtyIdx(
                      (prev) => (prev + 1) % SPECIALTY_ROTATION.length,
                    )
                  }
                  onMouseEnter={() => setSpecialtyPaused(true)}
                  onMouseLeave={() => setSpecialtyPaused(false)}
                  aria-label="Cycle featured specialty highlight"
                  className="group/pill inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface/80 px-3 py-1 font-mono text-[11px] font-medium text-text-secondary backdrop-blur-sm transition-colors hover:border-tier-flagship-bg/60 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tier-flagship-bg"
                >
                  <Sparkles
                    className="h-3 w-3 shrink-0 text-tier-flagship-text transition-transform duration-300 motion-safe:group-hover/pill:rotate-12"
                    aria-hidden="true"
                  />
                  <span className="relative inline-flex h-4 min-w-[155px] items-center overflow-hidden text-left">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={currentSpecialty.label}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 10 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: -10 }
                        }
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.24,
                          ease: EASE_CRISP,
                        }}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${currentSpecialty.dotClass}`}
                        />
                        <span>{currentSpecialty.label}</span>
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </button>
              </div>

              <h1
                id="hero-heading"
                className="font-sans text-[2.125rem] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-text-primary sm:text-[3.125rem] md:text-[2.75rem] lg:text-[3.875rem]"
              >
                <span className="block overflow-hidden pb-0.5">
                  <motion.span
                    initial={
                      shouldReduceMotion ? { y: 0 } : { y: '105%', opacity: 0 }
                    }
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.56,
                      delay: heroDelay,
                      ease: EASE_CRISP,
                    }}
                    className="inline-block whitespace-nowrap"
                  >
                    {PORTFOLIO.profile.heroLine1}
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={
                      shouldReduceMotion ? { y: 0 } : { y: '105%', opacity: 0 }
                    }
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.56,
                      delay: shouldReduceMotion ? 0 : heroDelay + 0.09,
                      ease: EASE_CRISP,
                    }}
                    className="inline-block"
                  >
                    {PORTFOLIO.profile.heroLine2}
                    <motion.span
                      initial={
                        shouldReduceMotion ? { scale: 1 } : { scale: 0 }
                      }
                      animate={{ scale: 1 }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { ...SPRING_TIGHT, delay: heroDelay + 0.36 }
                      }
                      className="inline-block text-tier-flagship-text"
                    >
                      .
                    </motion.span>
                  </motion.span>
                </span>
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
              <motion.a
                ref={ctaRef}
                href="#projects"
                onMouseMove={handleCtaMouseMove}
                onMouseLeave={handleCtaMouseLeave}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                style={shouldReduceMotion ? undefined : { x: ctaX, y: ctaY }}
                className="group/cta relative inline-flex min-h-[46px] items-center justify-center gap-2.5 overflow-hidden rounded-lg border-[1.5px] border-border-strong/85 px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-text-primary transition-colors hover:border-border-strong hover:bg-border-strong hover:text-text-inverse"
              >
                <span className="relative z-10">VIEW MY PROJECTS</span>
                <ArrowRight
                  className="relative z-10 h-3.5 w-3.5 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover/cta:translate-x-1 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </motion.a>

              <button
                type="button"
                onClick={(event) => onOpenPersonalInfo(event.currentTarget)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border-subtle bg-surface/80 px-3.5 py-2 text-sm font-medium text-text-primary transition-colors hover:border-tier-flagship-bg/70 hover:text-tier-flagship-text lg:hidden"
              >
                <UserRound className="h-4 w-4 text-tier-flagship-text" aria-hidden="true" />
                <span>Personal Info</span>
              </button>

              <a
                href="#contacts"
                className="group/link inline-flex min-h-[44px] items-center gap-1 px-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
              >
                <span>Get in Touch</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-60 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-hover/link:-translate-y-0.5 group-hover/link:opacity-100 motion-reduce:transition-none"
                  aria-hidden="true"
                />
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
              className="mt-7 grid grid-cols-3 gap-3 border-t border-border-subtle pt-4 sm:gap-4"
            >
              {PORTFOLIO.profile.factStrip.map((fact, idx) => (
                <div
                  key={fact.label}
                  className="group/fact relative -mx-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-surface/70"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-2 left-2 h-[1.5px] origin-left scale-x-0 bg-tier-flagship-bg transition-transform duration-200 group-hover/fact:scale-x-100 motion-reduce:transition-none"
                  />
                  <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-text-primary transition-colors group-hover/fact:text-tier-flagship-text">
                    <a
                      href={FACT_TARGETS[idx] ?? '#about'}
                      className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-tier-flagship-bg"
                    >
                      {fact.value}
                    </a>
                  </dd>
                </div>
              ))}
            </motion.dl>

            {visibleSocials.length > 0 && (
              <motion.div
                variants={heroItemVariants}
                className="space-y-2.5 pt-1"
              >
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-text-muted">
                  Social &amp; Channels
                </p>
                <div className="grid max-w-[460px] grid-cols-2 gap-2 sm:grid-cols-3">
                  {visibleSocials.map((social) => {
                    const isExternal = social.href.startsWith('http');
                    return (
                      <a
                        key={social.id}
                        href={social.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noreferrer' : undefined}
                        aria-label={`${social.label}: ${social.handle}`}
                        title={`${social.label} — ${social.handle}`}
                        className="group/soc inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-border-subtle bg-surface/90 px-3 py-1.5 text-xs font-medium text-text-primary shadow-card backdrop-blur-sm transition-colors hover:border-tier-flagship-border hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tier-flagship-bg"
                      >
                        <SocialIcon id={social.id} className="h-[18px] w-[18px]" />
                        <span className="truncate">{social.label}</span>
                      </a>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </motion.div>

          <motion.div
            variants={heroItemVariants}
            style={shouldReduceMotion ? undefined : { y: portraitParallaxY }}
            className="self-end md:col-span-5"
          >
            <ProfilePortrait
              previewMode={previewMode}
              cursorX={normCursorX}
              cursorY={normCursorY}
              onOpenPersonalInfo={onOpenPersonalInfo}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle scroll-down hint that fades out immediately as you scroll */}
      {!shouldReduceMotion && (
        <motion.a
          href="#about"
          aria-label="Scroll to About section"
          style={{ opacity: scrollCueOpacity }}
          className="pointer-events-auto absolute bottom-3 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-1.5 rounded-full border border-border-subtle/80 bg-surface/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted backdrop-blur-md transition-colors hover:border-border-hover hover:text-text-primary lg:inline-flex"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 2.5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <ArrowDown className="h-3 w-3" aria-hidden="true" />
          </motion.span>
        </motion.a>
      )}
    </section>
  );
}
