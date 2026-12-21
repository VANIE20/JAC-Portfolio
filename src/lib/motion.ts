import type { Transition, Variants } from 'framer-motion';

export const EASE_CRISP: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_TIGHT: Transition = {
  type: 'spring',
  stiffness: 480,
  damping: 36,
  mass: 0.8,
};

export const DURATIONS = {
  micro: 0.16,
  ui: 0.22,
  reveal: 0.34,
} as const;

export const heroContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

export const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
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
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.28,
      ease: EASE_CRISP,
    },
  },
};

export const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: DURATIONS.ui,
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
