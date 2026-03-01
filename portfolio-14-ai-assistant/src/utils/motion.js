/**
 * Portfolio 14 - AI Assistant Motion Utilities
 * 
 * Animation presets and variants for the chat UI.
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
  fast: 0.15,
  normal: 0.25,
  slow: 0.4,
}

// ============================================
// SIDEBAR REVEAL
// ============================================
export const sidebarReveal = {
  initial: { x: -20, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { duration: durations.normal, ease: easings.smooth },
}

// ============================================
// INPUT AREA REVEAL
// ============================================
export const inputReveal = {
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: durations.normal, ease: easings.smooth },
}

// ============================================
// WELCOME SCREEN
// ============================================
export const welcomeReveal = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: durations.normal, ease: easings.smooth },
}

export const avatarPop = (delay = 0.2) => ({
  initial: { scale: 0 },
  animate: { scale: 1 },
  transition: { delay, type: 'spring', damping: 15, stiffness: 200 },
})

// ============================================
// SUGGESTION CARDS
// ============================================
export const suggestionReveal = (index, baseDelay = 0.3) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: baseDelay + index * 0.1, duration: durations.normal },
})

export const suggestionHover = {
  whileHover: { scale: 1.02, y: -2 },
  whileTap: { scale: 0.98 },
}

// ============================================
// MESSAGE ANIMATIONS
// ============================================
export const messageReveal = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: durations.fast, ease: easings.smooth },
}

// ============================================
// TYPING INDICATOR
// ============================================
export const typingReveal = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: durations.fast },
}

// ============================================
// BUTTON HOVER
// ============================================
export const buttonHover = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 },
}

// ============================================
// SEND BUTTON
// ============================================
export const sendButtonHover = {
  whileHover: { scale: 1.1 },
  whileTap: { scale: 0.9 },
}

// ============================================
// CHIP HOVER
// ============================================
export const chipHover = {
  whileHover: { scale: 1.05, y: -2 },
  whileTap: { scale: 0.95 },
}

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
  sidebarReveal,
  inputReveal,
  welcomeReveal,
  avatarPop,
  suggestionReveal,
  suggestionHover,
  messageReveal,
  typingReveal,
  buttonHover,
  sendButtonHover,
  chipHover,
  staggerContainer,
  staggerItem,
}
