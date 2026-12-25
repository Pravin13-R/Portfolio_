import { useMemo } from "react";

export const revealSectionVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.06,
      delayChildren: 0.02,
    },
  },
};

export const revealItemsVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.99 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
};

export const revealFadeVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
};

export const staggerItemsVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.02,
    },
  },
};

const DEFAULT_VIEWPORT = {
  once: true,
  amount: 0.08,
  margin: "0px 0px 12% 0px",
};

export function useScrollReveal(variants = revealSectionVariants) {
  return useMemo(
    () => ({
      variants,
      initial: "hidden",
      whileInView: "visible",
      viewport: DEFAULT_VIEWPORT,
    }),
    [variants],
  );
}
