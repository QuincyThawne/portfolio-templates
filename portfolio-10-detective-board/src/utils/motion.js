/**
 * MOTION UTILITIES - DETECTIVE BOARD THEME
 * =========================================
 * Investigation-style animations for corkboard elements.
 */

// ============================================
// EASING CURVES
// ============================================
export const easings = {
  // Spring-like pin effect
  spring: { type: 'spring', stiffness: 300, damping: 20 },
  // Smooth paper reveal
  paper: [0.4, 0, 0.2, 1],
  // Quick stamp
  stamp: [0.34, 1.56, 0.64, 1],
}

// ============================================
// DURATION TOKENS
// ============================================
export const durations = {
  instant: 0.1,
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
}

// ============================================
// EVIDENCE PIN REVEAL
// ============================================
export const pinReveal = (rotation = 0, delay = 0) => ({
  initial: { rotate: rotation, scale: 0 },
  animate: { 
    rotate: rotation, 
    scale: 1,
  },
  transition: { 
    delay, 
    type: 'spring',
    stiffness: 300,
    damping: 20,
  },
})

// ============================================
// CARD MAGNIFY ON HOVER
// ============================================
export const magnifyHover = {
  whileHover: { 
    scale: 1.05, 
    zIndex: 50,
    transition: { duration: durations.fast },
  },
}

// ============================================
// STAMP ANIMATION
// ============================================
export const stampReveal = (rotation = -15, delay = 0.5) => ({
  initial: { rotate: 0, scale: 0 },
  animate: { rotate: rotation, scale: 1 },
  transition: { 
    delay, 
    type: 'spring',
    stiffness: 400,
    damping: 15,
  },
})

// ============================================
// TAB REVEAL
// ============================================
export const tabReveal = (index = 0) => ({
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { delay: 0.2 + index * 0.1 },
})

// ============================================
// HEADER SLIDE DOWN
// ============================================
export const headerReveal = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0 },
}

// ============================================
// STRING ANIMATION
// ============================================
export const stringDraw = (delay = 0) => ({
  initial: { scaleX: 0 },
  animate: { scaleX: 1 },
  transition: {
    delay,
    duration: durations.slow,
    ease: easings.paper,
  },
})

// ============================================
// STAGGER PRESETS
// ============================================
export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
export const createStaggerDelay = (index, baseDelay = 0.2) => 
  baseDelay + index * 0.1

export const generateEvidenceId = () => 
  `EV-${Math.floor(Math.random() * 9000) + 1000}`
