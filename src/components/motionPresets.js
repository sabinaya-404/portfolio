// Shared Motion presets. Animate transform/opacity only: width, height and
// top/left animations force layout on every frame and cause jank.
export const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

export const fadeUpItem = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

// Run scroll-triggered animations once, a little before the element is
// fully on screen, so content is never left invisible while reading.
export const inViewOnce = { once: true, margin: '-80px' };
