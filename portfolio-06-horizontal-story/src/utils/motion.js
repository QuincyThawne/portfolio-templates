/**
 * MOTION UTILITIES
 * =================
 * Reusable animation presets and motion configuration.
 * These create consistent, performant animations across the portfolio.
 */

// ============================================
// EASING CURVES
// ============================================
export const easings = {
  // Smooth, luxurious feel
  smooth: [0.25, 0.1, 0.25, 1],
  // Energetic snap
  snap: [0.68, -0.55, 0.265, 1.55],
  // Elegant ease-out
  elegant: [0.23, 1, 0.32, 1],
  // Bounce effect
  bounce: [0.68, -0.6, 0.32, 1.6],
  // Cinematic slow-in
  cinematic: [0.77, 0, 0.175, 1],
  // GSAP-compatible
  power2Out: 'power2.out',
  power3Out: 'power3.out',
  power4Out: 'power4.out',
  expo: 'expo.out',
}

// ============================================
// DURATION TOKENS
// ============================================
export const durations = {
  instant: 0.1,
  fast: 0.2,
  normal: 0.4,
  slow: 0.6,
  dramatic: 1,
  epic: 1.5,
}

// ============================================
// STAGGER PRESETS
// ============================================
export const staggerPresets = {
  fast: 0.05,
  normal: 0.1,
  slow: 0.15,
  dramatic: 0.2,
}

// ============================================
// FRAMER MOTION VARIANTS
// ============================================

// Fade in from direction
export const fadeSlide = {
  up: {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
  },
  down: {
    initial: { opacity: 0, y: -50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 30 },
  },
  left: {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -30 },
  },
  right: {
    initial: { opacity: 0, x: -50 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 30 },
  },
}

// Scale reveal
export const scaleReveal = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
}

// Text reveal (for headlines)
export const textReveal = {
  container: {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
  },
  letter: {
    initial: { opacity: 0, y: 50, rotateX: -90 },
    animate: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6,
        ease: easings.elegant,
      },
    },
  },
}

// Stagger children container
export const staggerContainer = (staggerDelay = 0.1) => ({
  initial: {},
  animate: {
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.1,
    },
  },
})

// Magnetic effect for buttons/links
export const magneticVariants = {
  initial: { x: 0, y: 0 },
  hover: (offset) => ({
    x: offset.x * 0.3,
    y: offset.y * 0.3,
  }),
}

// Card hover effects
export const cardHover = {
  rest: {
    scale: 1,
    y: 0,
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  },
  hover: {
    scale: 1.02,
    y: -8,
    boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
    transition: { duration: 0.3, ease: easings.smooth },
  },
}

// Parallax layers
export const parallaxLayer = (depth = 1) => ({
  y: [`${-50 * depth}px`, `${50 * depth}px`],
})

// ============================================
// GSAP ANIMATION HELPERS
// ============================================

export const gsapDefaults = {
  duration: 1,
  ease: 'power3.out',
}

// Create scroll-triggered animation config
export const createScrollTrigger = (trigger, options = {}) => ({
  trigger,
  start: 'top 80%',
  end: 'bottom 20%',
  toggleActions: 'play none none reverse',
  ...options,
})

// ============================================
// CURSOR EFFECT UTILITIES
// ============================================

export const cursorVariants = {
  default: {
    scale: 1,
    backgroundColor: 'rgba(255, 107, 53, 0.3)',
  },
  hover: {
    scale: 2,
    backgroundColor: 'rgba(255, 107, 53, 0.6)',
  },
  click: {
    scale: 0.8,
    backgroundColor: 'rgba(255, 107, 53, 1)',
  },
  text: {
    scale: 3,
    backgroundColor: 'transparent',
    border: '1px solid rgba(255, 107, 53, 0.5)',
  },
}

// ============================================
// TRANSITION PRESETS
// ============================================

export const transitions = {
  spring: {
    type: 'spring',
    stiffness: 100,
    damping: 15,
  },
  smooth: {
    duration: 0.6,
    ease: easings.smooth,
  },
  snap: {
    duration: 0.4,
    ease: easings.snap,
  },
  elegant: {
    duration: 0.8,
    ease: easings.elegant,
  },
}

// ============================================
// PAGE TRANSITION VARIANTS
// ============================================

export const pageTransition = {
  initial: {
    opacity: 0,
    clipPath: 'circle(0% at 50% 50%)',
  },
  animate: {
    opacity: 1,
    clipPath: 'circle(150% at 50% 50%)',
    transition: {
      duration: 1,
      ease: easings.cinematic,
    },
  },
  exit: {
    opacity: 0,
    clipPath: 'circle(0% at 50% 50%)',
    transition: {
      duration: 0.5,
      ease: easings.smooth,
    },
  },
}

export default {
  easings,
  durations,
  staggerPresets,
  fadeSlide,
  scaleReveal,
  textReveal,
  staggerContainer,
  magneticVariants,
  cardHover,
  parallaxLayer,
  cursorVariants,
  transitions,
  pageTransition,
}
