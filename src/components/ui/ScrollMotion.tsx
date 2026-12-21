import { useRef, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

interface ScrollBandProps {
  children: ReactNode;
  className?: string;
  /** Peak vertical travel in pixels when entering from bottom / exiting to top */
  travel?: number;
}

/**
 * Continuous bi-directional scroll stage: glides smoothly into sharp focus
 * both when scrolling DOWN from above and when scrolling UP from below.
 * Keeps opacity at 1 across the entire middle reading zone [0.14..0.86] so
 * content is never stuck invisible on tall sections.
 */
export function ScrollBand({
  children,
  className = '',
  travel = 32,
}: ScrollBandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    mass: 0.45,
  });

  const y = useTransform(
    smoothProgress,
    [0, 0.18, 0.82, 1],
    [travel, 0, 0, -Math.round(travel * 0.65)],
  );
  const scale = useTransform(
    smoothProgress,
    [0, 0.16, 0.84, 1],
    [0.975, 1, 1, 0.985],
  );
  const opacity = useTransform(
    smoothProgress,
    [0, 0.12, 0.88, 1],
    [0.25, 1, 1, 0.35],
  );

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ y, scale, opacity }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface ScrollDepthColumnProps {
  children: ReactNode;
  className?: string;
  /** Signed vertical parallax offset in pixels across the scroll traversal */
  offset?: number;
}

/**
 * Adds subtle counter-balanced scroll depth between side-by-side columns
 * (e.g., About bio vs Education card, Contact channels vs Inquiry form)
 * that smoothly reverses direction when scrolling up vs down.
 */
export function ScrollDepthColumn({
  children,
  className = '',
  offset = 24,
}: ScrollDepthColumnProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  });

  const y = useTransform(smoothProgress, [0, 1], [offset, -offset]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface ScrollCardRevealProps {
  children: ReactNode;
  className?: string;
  index?: number;
}

/**
 * Bi-directional card entrance: gently elevates and focuses as each individual
 * card enters from either the bottom (scrolling down) or top (scrolling up).
 */
export function ScrollCardReveal({
  children,
  className = '',
  index = 0,
}: ScrollCardRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'start 58%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    mass: 0.4,
  });

  // Subtle horizontal phase offset per card for organic studio cadence
  const startY = 24 + (index % 3) * 8;
  const y = useTransform(smooth, [0, 1], [startY, 0]);
  const scale = useTransform(smooth, [0, 1], [0.97, 1]);
  const opacity = useTransform(smooth, [0, 0.35, 1], [0.22, 0.85, 1]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ y, scale, opacity }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
