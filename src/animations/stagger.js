export const staggerContainer = (staggerChildren = 0.06, delayChildren = 0) => ({
  initial: {},
  animate: {
    transition: {
      staggerChildren,
      delayChildren
    }
  }
});

export const staggerInView = (staggerChildren = 0.05, delayChildren = 0) => ({
  initial: {},
  whileInView: {
    transition: {
      staggerChildren,
      delayChildren
    }
  }
});
