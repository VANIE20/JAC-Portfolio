import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { NAV_SECTIONS } from '../../data/portfolio';
import { DURATIONS, EASE_CRISP } from '../../lib/motion';

interface ScrollCompassProps {
  activeSection: string;
}

/**
 * Unique studio-minimalist vertical scroll compass pinned cleanly on the
 * desktop right gutter (xl+ only, never colliding with the 1160px stage).
 * Reacts live to scroll direction (down vs up), displays tabular scroll %,
 * offers instant section tick navigation, and reveals a quick back-to-top action.
 */
export function ScrollCompass({ activeSection }: ScrollCompassProps) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const [direction, setDirection] = useState<'down' | 'up'>('down');
  const [percent, setPercent] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (Math.abs(latest - prev) > 2) {
      setDirection(latest > prev ? 'down' : 'up');
    }
    setShowTop(latest > 420);
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextPct = Math.max(0, Math.min(100, Math.round(latest * 100)));
    setPercent((prev) => (prev === nextPct ? prev : nextPct));
  });

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <aside
      aria-label="Scroll progress and section compass"
      className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 2xl:right-8 xl:flex"
    >
      <div className="pointer-events-auto flex flex-col items-center gap-2.5 rounded-full border border-border-subtle bg-surface/85 px-2 py-3 shadow-card backdrop-blur-md">
        {/* Live direction badge */}
        <span
          aria-hidden="true"
          title={direction === 'down' ? 'Scrolling down' : 'Scrolling up'}
          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-subtle text-tier-flagship-text"
        >
          <motion.span
            animate={
              shouldReduceMotion
                ? undefined
                : { rotate: direction === 'up' ? 180 : 0 }
            }
            transition={{ duration: DURATIONS.ui, ease: EASE_CRISP }}
            className="inline-flex"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </span>

        {/* Section tick marks with vertical fill track */}
        <div className="relative flex flex-col items-center gap-2 py-1">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 bottom-1 left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-border-subtle"
          />
          <motion.span
            aria-hidden="true"
            style={
              shouldReduceMotion
                ? { scaleY: scrollYProgress, originY: 0 }
                : { scaleY: smoothProgress, originY: 0 }
            }
            className="pointer-events-none absolute top-1 bottom-1 left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-tier-flagship-bg"
          />

          {NAV_SECTIONS.map((section, idx) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-label={`Jump to ${section.label}`}
                title={`${String(idx + 1).padStart(2, '0')} · ${section.label}`}
                className="group relative z-10 flex h-4 w-4 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tier-flagship-bg"
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    isActive
                      ? 'h-2.5 w-2.5 bg-tier-flagship-bg ring-2 ring-surface'
                      : 'h-1.5 w-1.5 bg-border-hover group-hover:scale-125 group-hover:bg-text-primary'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 whitespace-nowrap rounded-md border border-border-subtle bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-text-primary opacity-0 shadow-card transition-opacity duration-150 group-hover:opacity-100"
                >
                  {section.label}
                </span>
              </a>
            );
          })}
        </div>

        {/* Tabular depth percentage */}
        <span className="font-mono text-[10px] font-medium tabular-nums text-text-muted">
          {String(percent).padStart(2, '0')}%
        </span>
      </div>

      {/* Quick Back-to-Top pill appearing after passing Hero */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={handleBackToTop}
            aria-label="Scroll back to top"
            title="Back to top"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.9 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.9 }}
            transition={{ duration: DURATIONS.ui, ease: EASE_CRISP }}
            className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-surface/90 text-text-primary shadow-card backdrop-blur-md transition-colors hover:border-tier-flagship-bg hover:text-tier-flagship-text"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </aside>
  );
}
