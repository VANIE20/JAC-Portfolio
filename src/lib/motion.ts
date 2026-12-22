import type { Transition, Variants } from 'framer-motion';

export const EASE_CRISP: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_TIGHT: Transition = {
  type: 'spring',
  stiffness: 460,
  damping: 36,
  mass: 0.8,
};

export const DURATIONS = {
  micro: 0.16,
  ui: 0.24,
  reveal: 0.44,
  heroDelay: 0.32,
  scroll: 0.52,
} as const;

export const SCROLL_VIEWPORT = {
  once: true,
  amount: 0.1,
} as const;

export const heroContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: DURATIONS.heroDelay,
    },
  },
};

export const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.reveal,
      ease: EASE_CRISP,
    },
  },
};

export const sectionRevealVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.scroll,
      ease: EASE_CRISP,
    },
  },
};

export const scrollStaggerContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.05,
    },
  },
};

export const scrollStaggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.46,
      ease: EASE_CRISP,
    },
  },
};

export const scrollSlideLeftVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.48,
      ease: EASE_CRISP,
    },
  },
};

export const scrollSlideRightVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.48,
      ease: EASE_CRISP,
    },
  },
};

export const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.34,
      ease: EASE_CRISP,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    transition: {
      duration: DURATIONS.micro,
      ease: EASE_CRISP,
    },
  },
};
