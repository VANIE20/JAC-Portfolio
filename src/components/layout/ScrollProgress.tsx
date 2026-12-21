import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-transparent"
    >
      <motion.div
        style={{
          scaleX: shouldReduceMotion ? scrollYProgress : smoothScaleX,
          transformOrigin: '0% 50%',
        }}
        className="h-full w-full bg-gradient-to-r from-tier-flagship-text via-tier-flagship-bg to-tier-live-dot"
      />
    </div>
  );
}
