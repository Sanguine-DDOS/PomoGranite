import { Variants, Transition } from 'framer-motion';

export const springBouncy: Transition = {
  type: 'spring',
  stiffness: 450,
  damping: 18,
  mass: 0.8,
};

export const springSnappy: Transition = {
  type: 'spring',
  stiffness: 550,
  damping: 24,
  mass: 0.6,
};

export const springSmooth: Transition = {
  type: 'spring',
  stiffness: 280,
  damping: 28,
};

export const springElastic: Transition = {
  type: 'spring',
  stiffness: 600,
  damping: 13,
  mass: 0.7,
};

// Stagger container for hero sections and lists
export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

// Stagger item reveal
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: springSmooth,
  },
};

// Modal spring popup
export const modalScaleVariant: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.86,
    y: 25,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 420,
      damping: 24,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.88,
    y: 15,
    transition: {
      duration: 0.2,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

// Backdrop fade
export const backdropVariant: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

