/**
 * Minimal, subtle animation variants
 */

export const fadeIn = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
};

export const transitions = {
  subtle: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
  gentle: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
};

export const viewport = {
  once: true,
  margin: '-50px',
  amount: 0.2,
};
