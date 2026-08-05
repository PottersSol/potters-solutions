export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0) => ({
  initial: {},
  animate: {
    transition: {
      staggerChildren,
      delayChildren
    }
  }
});

export const staggerInView = (staggerChildren = 0.04, delayChildren = 0) => ({
  initial: {},
  whileInView: {
    transition: {
      staggerChildren,
      delayChildren
    }
  }
});
