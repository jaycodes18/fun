import type { Variants, Transition } from "framer-motion";

/** Signature premium easing — buttery, weighted, never linear. */
export const easePremium: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const easePremiumIn: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const baseTransition: Transition = {
  duration: 0.9,
  ease: easePremium,
};

/** Rise + fade for a single element entering the viewport. */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: baseTransition,
  },
};

/** Parent container that staggers its children on reveal. */
export const stagger = (staggerChildren = 0.12, delayChildren = 0.05): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren, delayChildren },
  },
});

/** Child intended to be used inside a `stagger` container. */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: baseTransition,
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: baseTransition,
  },
};
