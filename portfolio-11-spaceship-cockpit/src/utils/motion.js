/**
 * MOTION UTILITIES - SPACESHIP COCKPIT THEME
 * ==========================================
 * Sci-fi inspired animations for command center interface.
 */

// ============================================
// EASING CURVES
// ============================================
export const easings = {
  // Smooth ship movement
  smooth: [0.4, 0, 0.2, 1],
  // Snap for buttons
  snap: [0.34, 1.56, 0.64, 1],
  // Spring for panels
  spring: { type: 'spring', stiffness: 300, damping: 20 },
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
// PANEL REVEALS
// ============================================
export const panelRevealLeft = (delay = 0) => ({
  initial: { x: -50, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { delay },
})

export const panelRevealRight = (delay = 0) => ({
  initial: { x: 50, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { delay },
})

export const panelRevealTop = (delay = 0) => ({
  initial: { y: -20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { delay },
})

export const panelRevealBottom = (delay = 0) => ({
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { delay },
})

export const panelRevealScale = (delay = 0) => ({
  initial: { scale: 0.95, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { delay },
})

// ============================================
// ITEM REVEALS
// ============================================
export const itemReveal = (index = 0, baseDelay = 0) => ({
  initial: { x: -20, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { delay: baseDelay + index * 0.1 },
})

export const itemRevealY = (index = 0, baseDelay = 0) => ({
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { delay: baseDelay + index * 0.1 },
})

// ============================================
// HEXAGON HERO
// ============================================
export const hexagonReveal = (delay = 0.2) => ({
  initial: { scale: 0 },
  animate: { scale: 1 },
  transition: { type: 'spring', delay },
})

// ============================================
// PROGRESS BAR FILL
// ============================================
export const progressFill = (level, delay = 0) => ({
  initial: { width: 0 },
  animate: { width: `${level}%` },
  transition: { duration: 0.8, delay },
})

// ============================================
// HOVER EFFECTS
// ============================================
export const hoverSlide = {
  whileHover: { x: 4 },
}

export const hoverScale = {
  whileHover: { scale: 1.05 },
}

// ============================================
// VIEW TRANSITIONS
// ============================================
export const viewTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: durations.normal },
}

// ============================================
// SCALE REVEAL (for tools, buttons)
// ============================================
export const scaleReveal = (index = 0, baseDelay = 0.4) => ({
  initial: { scale: 0 },
  animate: { scale: 1 },
  transition: { delay: baseDelay + index * 0.05, type: 'spring' },
})

// ============================================
// UTILITY FUNCTIONS
// ============================================
export const createStaggerDelay = (index, baseDelay = 0, increment = 0.1) =>
  baseDelay + index * increment
