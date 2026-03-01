/**
 * Portfolio 13 - Isometric Room Motion Utilities
 * 
 * Animation presets and variants for the isometric room UI.
 */

// ============================================
// EASINGS
// ============================================
export const easings = {
  smooth: [0.4, 0, 0.2, 1],
  bounce: [0.68, -0.55, 0.265, 1.55],
  spring: { type: 'spring', damping: 20, stiffness: 200 },
}

// ============================================
// DURATIONS
// ============================================
export const durations = {
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
  reveal: 0.6,
}

// ============================================
// HEADER REVEAL
// ============================================
export const headerReveal = {
  initial: { y: -20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: durations.normal, ease: easings.smooth },
}

// ============================================
// ROOM CONTAINER
// ============================================
export const roomReveal = (delay = 0.2) => ({
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: durations.reveal, ease: easings.smooth },
})

// ============================================
// OBJECT SPRING (Pop in)
// ============================================
export const objectSpring = (delay = 0) => ({
  initial: { scale: 0 },
  animate: { scale: 1 },
  transition: { delay, type: 'spring', damping: 15, stiffness: 200 },
})

// ============================================
// OBJECT SLIDE (From direction)
// ============================================
export const objectSlideY = (delay = 0, fromY = 50) => ({
  initial: { y: fromY, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { delay, duration: durations.slow, ease: easings.smooth },
})

export const objectSlideX = (delay = 0, fromX = 50) => ({
  initial: { x: fromX, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { delay, duration: durations.slow, ease: easings.smooth },
})

// ============================================
// MODAL ANIMATIONS
// ============================================
export const modalBackdrop = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: durations.fast },
}

export const modalContent = {
  initial: { scale: 0.9, opacity: 0, y: 20 },
  animate: { scale: 1, opacity: 1, y: 0 },
  exit: { scale: 0.9, opacity: 0, y: 20 },
  transition: { duration: durations.normal, ease: easings.smooth },
}

// ============================================
// OBJECT HOVER
// ============================================
export const objectHover = {
  whileHover: { scale: 1.05, y: -5 },
  whileTap: { scale: 0.95 },
}

// ============================================
// BUTTON HOVER
// ============================================
export const buttonHover = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 },
}

// ============================================
// TAG HOVER
// ============================================
export const tagHover = {
  whileHover: { scale: 1.05, y: -2 },
}

// ============================================
// FLOAT ANIMATION (For ambient elements)
// ============================================
export const floatAnimation = (delay = 0) => ({
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      delay,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
})

// ============================================
// GLOW PULSE (For ambient lights)
// ============================================
export const glowPulse = (delay = 0) => ({
  animate: {
    opacity: [0.3, 0.5, 0.3],
    scale: [1, 1.1, 1],
    transition: {
      duration: 5,
      delay,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
})

// ============================================
// STAGGER CHILDREN
// ============================================
export const staggerContainer = (staggerDelay = 0.1) => ({
  animate: {
    transition: {
      staggerChildren: staggerDelay,
    },
  },
})

export const staggerItem = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
}

export default {
  easings,
  durations,
  headerReveal,
  roomReveal,
  objectSpring,
  objectSlideY,
  objectSlideX,
  modalBackdrop,
  modalContent,
  objectHover,
  buttonHover,
  tagHover,
  floatAnimation,
  glowPulse,
  staggerContainer,
  staggerItem,
}
