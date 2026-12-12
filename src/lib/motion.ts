import type { Transition, Variants } from "framer-motion";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const LUXURY_SPRING: Transition = {
  type: "spring",
  stiffness: 340,
  damping: 30,
  mass: 0.7,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
} as const;

export const CARD_HOVER = {
  y: -4,
  scale: 1.008,
} as const;

export const CARD_TRANSITION: Transition = {
  duration: 0.28,
  ease: EDITORIAL_EASE,
};

export const BUTTON_HOVER = {
  y: -1.5,
  scale: 1.015,
} as const;

export const BUTTON_TAP = {
  scale: 0.975,
} as const;

export function createStaggerContainer(
  staggerChildren = 0.07,
  delayChildren = 0
): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}

export function createFadeUpVariant(y = 18, duration = 0.58): Variants {
  return {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        ease: EDITORIAL_EASE,
      },
    },
  };
}
