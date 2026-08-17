// Centralized Motion Design System
// Consistent easings, durations, and reusable Framer Motion variants

export const TRANSITION_EASE = [0.16, 1, 0.3, 1] // Custom smooth ease-out
export const TRANSITION_EASE_IN_OUT = [0.65, 0, 0.35, 1]

export const DURATION = {
  micro: 0.18,
  ui: 0.3,
  card: 0.4,
  section: 0.55,
  hero: 0.7,
}

export const SPRING = {
  gentle: { type: 'spring', stiffness: 280, damping: 24 },
  snappy: { type: 'spring', stiffness: 420, damping: 28 },
  bouncy: { type: 'spring', stiffness: 500, damping: 20 },
  subtle: { type: 'spring', stiffness: 200, damping: 20 },
}

// Fade in up animation for single elements
export const fadeInUp = (delay = 0, distance = 24) => ({
  initial: { opacity: 0, y: distance },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -distance },
  transition: { duration: DURATION.section, delay, ease: TRANSITION_EASE },
})

// Scroll in view variant
export const scrollFadeInUp = (delay = 0, distance = 24) => ({
  initial: { opacity: 0, y: distance },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: DURATION.section, delay, ease: TRANSITION_EASE },
})

// Stagger container
export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0) => ({
  initial: {},
  animate: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
  whileInView: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
  viewport: { once: true, margin: '-60px' },
})

// Child item for stagger container
export const staggerChild = (distance = 20) => ({
  initial: { opacity: 0, y: distance },
  animate: { opacity: 1, y: 0, transition: { duration: DURATION.section, ease: TRANSITION_EASE } },
  whileInView: { opacity: 1, y: 0, transition: { duration: DURATION.section, ease: TRANSITION_EASE } },
  viewport: { once: true },
})

// Scale in variant
export const scaleIn = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.95 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: DURATION.card, delay, ease: TRANSITION_EASE },
})

// Floating micro-animation (used for hero visual elements)
export const floatingMotion = {
  animate: {
    y: [-3, 3, -3],
  },
  transition: {
    duration: 6,
    repeat: Infinity,
    ease: 'easeInOut',
  },
}
