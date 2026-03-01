/**
 * Portfolio 12 - Knowledge Graph Motion Utilities
 * 
 * Animation presets and variants for the knowledge graph UI.
 */

// ============================================
// EASINGS
// ============================================
export const easings = {
  smooth: [0.4, 0, 0.2, 1],
  bounce: [0.68, -0.55, 0.265, 1.55],
  spring: { type: 'spring', damping: 25, stiffness: 200 },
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
// HEADER ANIMATION
// ============================================
export const headerReveal = {
  initial: { y: -20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: durations.normal, ease: easings.smooth },
}

// ============================================
// LEGEND PANEL
// ============================================
export const legendReveal = (delay = 0.5) => ({
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { delay, duration: durations.normal, ease: easings.smooth },
})

// ============================================
// INFO PANEL (Slide from right)
// ============================================
export const infoPanelVariants = {
  initial: { x: 100, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: 100, opacity: 0 },
  transition: { type: 'spring', damping: 25, stiffness: 150 },
}

// ============================================
// NODE REVEAL
// ============================================
export const nodeReveal = (index, baseDelay = 0.2) => ({
  initial: { scale: 0, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { 
    delay: baseDelay + index * 0.05, 
    type: 'spring',
    damping: 15,
    stiffness: 200,
  },
})

// ============================================
// CONNECTION LINE DRAW
// ============================================
export const connectionDraw = (index, baseDelay = 0) => ({
  initial: { pathLength: 0 },
  animate: { pathLength: 1 },
  transition: { 
    duration: durations.slow, 
    delay: baseDelay + index * 0.05,
    ease: easings.smooth,
  },
})

// ============================================
// NODE HOVER
// ============================================
export const nodeHover = {
  whileHover: { scale: 1.15 },
  whileTap: { scale: 0.95 },
}

// ============================================
// TOOLTIP
// ============================================
export const tooltipReveal = {
  initial: { opacity: 0, y: 5 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: durations.fast },
}

// ============================================
// PROPERTY ROW
// ============================================
export const propertyReveal = (index, baseDelay = 0) => ({
  initial: { x: -10, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { delay: baseDelay + index * 0.05, duration: durations.fast },
})

// ============================================
// CONNECTION TAG HOVER
// ============================================
export const tagHover = {
  whileHover: { scale: 1.05, y: -2 },
  whileTap: { scale: 0.95 },
}

// ============================================
// SUCCESS ANIMATION
// ============================================
export const successPop = {
  initial: { scale: 0 },
  animate: { scale: 1 },
  transition: { type: 'spring', damping: 12, stiffness: 200 },
}

// ============================================
// BUTTON HOVER
// ============================================
export const buttonHover = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 },
}

// ============================================
// STAGGER CHILDREN
// ============================================
export const staggerContainer = (staggerDelay = 0.05) => ({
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
  legendReveal,
  infoPanelVariants,
  nodeReveal,
  connectionDraw,
  nodeHover,
  tooltipReveal,
  propertyReveal,
  tagHover,
  successPop,
  buttonHover,
  staggerContainer,
  staggerItem,
}
