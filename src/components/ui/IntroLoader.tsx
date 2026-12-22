import { useEffect, useState, type ReactNode } from 'react';
import { preload } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO } from '../../data/portfolio';
import { DURATIONS, EASE_CRISP } from '../../lib/motion';

const INTRO_SECONDS = 1.3;

export function IntroLoader({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();
  const [finished, setFinished] = useState(false);
  const dismiss = () => setFinished(true);

  useEffect(() => {
    if (finished || shouldReduceMotion) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setFinished(true);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [finished, shouldReduceMotion]);

  if (finished || shouldReduceMotion) return children;

  if (PORTFOLIO.profile.avatarUrl) {
    preload(PORTFOLIO.profile.avatarUrl, { as: 'image' });
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: INTRO_SECONDS, duration: DURATIONS.micro }}
      onAnimationComplete={dismiss}
      className="fixed inset-0 grid place-items-center bg-canvas px-6 text-text-primary"
    >
      <motion.div
        role="status"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATIONS.reveal, ease: EASE_CRISP }}
        className="text-center"
      >
        <p className="font-display text-[clamp(2.75rem,13vw,5rem)] leading-none font-bold tracking-[-0.055em]">
          Welcome<span className="text-tier-flagship-text">.</span>
        </p>
        <p className="mt-3 text-base font-medium tracking-wide text-text-secondary sm:text-lg">
          {PORTFOLIO.profile.name} Portfolio
        </p>
        <div
          aria-hidden="true"
          className="mx-auto mt-8 h-0.5 w-44 overflow-hidden rounded-full bg-border-subtle sm:w-52"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: INTRO_SECONDS, ease: 'easeInOut' }}
            className="h-full origin-left rounded-full bg-tier-flagship-bg"
          />
        </div>
        <p className="mt-3 font-mono text-xs tracking-widest text-text-muted">
          Loading
        </p>
      </motion.div>
      <button
        type="button"
        onClick={dismiss}
        className="absolute right-5 bottom-5 cursor-pointer rounded-full px-4 py-3 text-xs font-medium text-text-muted transition-colors hover:text-text-primary sm:right-8"
      >
        Skip Intro
      </button>
    </motion.div>
  );
}
