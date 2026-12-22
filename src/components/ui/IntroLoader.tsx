import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO } from '../../data/portfolio';
import { EASE_CRISP, SPRING_TIGHT } from '../../lib/motion';

const BRAND_LETTERS = PORTFOLIO.profile.name.toUpperCase().split('');
const LOADER_DURATION_MS = 1350;
const HOLD_AT_COMPLETE_MS = 180;

const STATUS_STEPS = [
  { threshold: 0, label: 'Initializing studio...' },
  { threshold: 42, label: 'Preparing projects & showcase...' },
  { threshold: 82, label: 'Ready.' },
] as const;

function getStatusLabel(progress: number): string {
  let current: string = STATUS_STEPS[0].label;
  for (const step of STATUS_STEPS) {
    if (progress >= step.threshold) {
      current = step.label;
    }
  }
  return current;
}

export function IntroLoader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !shouldReduceMotion);
  const [progress, setProgress] = useState(0);

  const dismiss = useCallback(() => {
    setVisible(false);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
    }
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!visible || shouldReduceMotion) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let rafId = 0;
    let holdTimer: number | null = null;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const raw = Math.min(1, elapsed / LOADER_DURATION_MS);
      // Smooth ease-out cubic with a slight mid-pause feel
      const eased = 1 - Math.pow(1 - raw, 3);
      const nextValue = Math.round(eased * 100);
      setProgress(nextValue);

      if (raw < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setProgress(100);
        holdTimer = window.setTimeout(() => {
          setVisible(false);
        }, HOLD_AT_COMPLETE_MS);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        dismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (holdTimer !== null) {
        window.clearTimeout(holdTimer);
      }
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [visible, shouldReduceMotion, dismiss]);

  if (shouldReduceMotion) {
    return null;
  }

  const statusLabel = getStatusLabel(progress);
  const formattedProgress = String(progress).padStart(2, '0');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading Jhuvanie portfolio"
          initial={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: {
              duration: 0.56,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden bg-canvas px-6 will-change-transform"
        >
          {/* Subtle architectural dot grid matching Hero */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.22]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, var(--border-hover) 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />

          {/* Soft centered Cobalt/Sky ambient studio spotlight */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 0.16, scale: [0.94, 1.06, 0.98] }}
            transition={{
              opacity: { duration: 0.5, ease: EASE_CRISP },
              scale: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
            }}
            style={{
              background:
                'radial-gradient(closest-side, var(--tier-flagship-bg) 0%, transparent 100%)',
            }}
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full blur-2xl"
          />

          {/* Top studio metadata bar */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14, transition: { duration: 0.2 } }}
            transition={{ duration: 0.36, ease: EASE_CRISP }}
            className="absolute inset-x-0 top-0 mx-auto flex h-16 max-w-[1160px] items-center justify-between px-5 sm:px-8 lg:px-10"
          >
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-text-muted">
              Portfolio · 2026
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${
                  progress >= 100
                    ? 'bg-tier-live-dot'
                    : 'animate-pulse bg-tier-flagship-text'
                }`}
              />
              <span>{progress >= 100 ? 'Ready' : 'Loading'}</span>
            </span>
          </motion.div>

          {/* Centerpiece animated emblem, wordmark, and precision progress bar */}
          <motion.div
            exit={{
              opacity: 0,
              y: -26,
              transition: { duration: 0.26, ease: EASE_CRISP },
            }}
            className="relative z-10 flex w-full max-w-[360px] flex-col items-center text-center"
          >
            {/* Precision orbiting ring mark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.42, ease: EASE_CRISP }}
              className="relative mb-6 flex h-14 w-14 items-center justify-center"
            >
              <motion.span
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute inset-0 rounded-full border border-border-subtle border-t-tier-flagship-text border-r-tier-flagship-bg/60"
              />
              <motion.span
                aria-hidden="true"
                animate={{ rotate: -360 }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute inset-1.5 rounded-full border border-transparent border-b-tier-live-dot/80"
              />
              <span className="font-display text-base font-extrabold tracking-tight text-text-primary">
                J<span className="text-tier-flagship-text">.</span>
              </span>
            </motion.div>

            {/* Masked letter-by-letter brand reveal */}
            <div
              aria-hidden="true"
              className="flex items-baseline justify-center overflow-hidden py-1"
            >
              {BRAND_LETTERS.map((letter, idx) => (
                <motion.span
                  key={`${letter}-${idx}`}
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.48,
                    delay: 0.045 * idx,
                    ease: EASE_CRISP,
                  }}
                  className="inline-block font-display text-4xl font-extrabold tracking-[0.1em] text-text-primary sm:text-5xl"
                >
                  {letter}
                </motion.span>
              ))}
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ ...SPRING_TIGHT, delay: 0.42 }}
                className="inline-block font-display text-4xl font-extrabold text-tier-flagship-text sm:text-5xl"
              >
                .
              </motion.span>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.28, ease: EASE_CRISP }}
              className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-text-muted"
            >
              Full-Stack Developer
            </motion.p>

            {/* Precision GPU scaleX progress bar & tabular counter */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.2, ease: EASE_CRISP }}
              className="mt-8 w-full space-y-2.5"
            >
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-border-subtle">
                <div
                  style={{
                    transform: `scaleX(${progress / 100})`,
                    transformOrigin: 'left center',
                  }}
                  className="h-full w-full rounded-full bg-gradient-to-r from-tier-flagship-bg via-tier-flagship-text to-tier-live-dot will-change-transform"
                />
              </div>

              <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={statusLabel}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: EASE_CRISP }}
                    className="text-text-muted"
                  >
                    {statusLabel}
                  </motion.span>
                </AnimatePresence>
                <span className="font-semibold tabular-nums text-text-primary">
                  {formattedProgress}%
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Subtle Skip Intro button */}
          <motion.button
            type="button"
            onClick={dismiss}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.35, delay: 0.35 }}
            className="absolute right-5 bottom-6 z-10 cursor-pointer rounded-full border border-border-subtle bg-surface/80 px-3.5 py-1.5 font-mono text-[11px] font-medium text-text-muted backdrop-blur-sm transition-colors hover:border-border-hover hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tier-flagship-bg sm:right-8"
          >
            Skip Intro
          </motion.button>

          {/* Subtle bottom hairline accent edge on rising curtain */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-tier-flagship-bg/60 to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
